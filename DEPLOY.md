# Updating the live site (rebuild only)

This guide puts new website changes live. The Cloudflare tunnel stays exactly as it is. You only
rebuild the website and its metrics API.

> **First deploy with `/admin`?** Do [Set up the metrics once](#set-up-the-metrics-once) first.
> Without the `.env` file, `docker compose` stops with a message and the current site keeps running.

## How the site runs

```
Visitor ──► Cloudflare tunnel (codetree-tunnel) ──► codetree-web container (nginx) ──► static Astro build
                                                              └─ /api/ ──► codetree-api ──► codetree-db
```

| Piece | What it is | Touched by an update? |
|-------|-----------|------------------------|
| `codetree-web` | Container built from `Dockerfile`. Step 1 runs `npm run build`, step 2 serves `dist/` with nginx. Published on host port **8080** (`docker-compose.yml`). | **Yes, rebuilt** |
| `codetree-api` | Counts visits and serves `/admin` (folder `server/`). The site keeps working if it is down. | **Yes, rebuilt** |
| `codetree-db` | PostgreSQL with the visits and the `/admin` accounts. The data lives in the Docker volume `codetree-db`. | No, the data stays |
| `codetree-tunnel` | Cloudflare tunnel (`docker-compose.tunnel.yml` or `start-codetree-tunnel.bat`). | No, leave it running |
| `nginx.conf` | nginx routing and cache rules, copied into the image. | No |

The API creates its tables by itself, so there is no migration step. The containers
build everything they need. Node and npm don't have to be installed on the server.

---

## 1. Before you deploy (on your computer)

1. Check that the site builds without errors:
   ```bash
   npm run build
   ```
   This also checks the TypeScript types. Hints are fine. An error stops the deploy, so fix it first.
2. Optionally preview the build with `npm run preview` (http://localhost:4321). Check **both languages (ES/EN)**
   and **/proyectos**.
3. Commit and push to `main`:
   ```bash
   git add -A
   git commit -m "Describe the change"
   git push origin main
   ```

## 2. Deploy (on the server)

Run these in the folder where the repository is cloned on the server.

```bash
# 1. Get the latest code
git pull origin main

# 2. Rebuild and restart the website and the API
docker compose up -d --build

# 3. Delete the old, now unused image layers (optional, frees disk space)
docker image prune -f
```

- `--build` makes Docker run `npm run build` again from the new code. Without it, the
  old site keeps running.
- Docker may warn about an "orphan" container: that is the tunnel. Ignore it, and never add
  `--remove-orphans`, which would delete the tunnel.
- Never run `docker compose down -v`: `-v` **deletes the database**.
- Not passing `-f docker-compose.tunnel.yml` keeps the **tunnel running** during the update. Never run `docker compose down` on the tunnel file for a
  website update.
- The site is offline for only a few seconds while the new container replaces the old one.
  The build itself (1–3 minutes) happens while the old container keeps serving.

> On older Docker installations the command is `docker-compose` (with a hyphen):
> `docker-compose up -d --build`.

### If the server has no Git checkout

Copy the project folder to the server (without `node_modules` and `dist`), then run
step 2 of the commands above (`docker compose up -d --build`) from that folder.

## 3. Check that it worked

```bash
docker ps --filter name=codetree              # web, api and db should say "Up ..."
curl http://localhost:8080/api/health          # should answer {"ok":true}
curl -I http://localhost:8080                  # should answer HTTP/1.1 200 OK
docker logs --tail 20 codetree-web             # no errors
```

Then open https://codetreecompany.com in a **private window** (or reload with Ctrl+F5) and
check a page that changed.

## 4. Roll back if something is wrong

```bash
git log --oneline -5                 # find the last good commit
git checkout <good-commit> -- .      # put the files back to that version
docker compose up -d --build
```

When the problem is fixed in `main`, run `git checkout main -- .` and deploy again with
section 2.

---

## Things to know

### Changing an image: use a new file name
`nginx.conf` tells browsers to keep `png/jpg/webp/mp4/svg/...` files for **1 year** (`immutable`).
If you replace `public/assets/.../photo.jpg` with a different picture under the **same
name**, returning visitors keep seeing the old one. Save the new picture under a new name
(for example `photo-v2.webp`) and update the path in the code.

JavaScript and CSS don't have this problem: the build gives them new names on every
deploy, and the pages themselves are always checked for updates.

### The build has to pass
If `npm run build` fails, `docker compose up --build` stops and the **old container keeps
running**. The site stays up, but the change is not live. Read the error in the terminal,
fix it, push, and deploy again.

### Dependency versions
`.dockerignore` leaves out `package-lock.json`, so the server runs `npm install` without
it and can get slightly newer package versions than your computer. If a build works locally
but fails on the server, this is the first thing to check.

### Disk space
Each rebuild leaves old image layers behind. `docker image prune -f` (step 2.3) removes
them. To see usage: `docker system df`.

## Set up the metrics once

In the project folder **on the server**, before the first deploy that includes `/admin`:

```bash
git pull origin main
echo "POSTGRES_PASSWORD=$(openssl rand -hex 24)" > .env
chmod 600 .env
docker compose up -d --build

# One command per account. It asks for the password (at least 10 characters).
docker compose exec api node src/set-password.ts someone@example.com
```

`.env` is not in Git on purpose. Keep it: the database password is fixed when the database is
created. To reuse the accounts from your computer instead, copy its `.env` to the server over a
private connection (`scp`), never through Git or chat.

### Forgotten password
Run the same `set-password.ts` command again. It replaces the password and signs out every device.
To remove someone:

```bash
docker compose exec db psql -U codetree -c "DELETE FROM admin_users WHERE email = 'someone@example.com'"
```

### Back up the visits
```bash
docker compose exec -T db pg_dump -U codetree codetree > metrics-backup.sql
```
The backup includes the accounts, so keep it private.

### What is counted
Page views and contact clicks, with no cookies and no IP addresses. Not counted: bots, `npm run dev`,
signed-in admins, and browsers with Global Privacy Control on. Countries come from Cloudflare, so
they show as "Desconocido" when the site is opened without the tunnel.

## Quick reference

```bash
git pull origin main
docker compose up -d --build
docker image prune -f
curl -I http://localhost:8080
```
