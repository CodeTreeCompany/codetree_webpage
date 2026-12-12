# Updating the live site (rebuild only)

This guide puts new website changes live **without touching the server setup**.
`docker-compose.yml` and the Cloudflare tunnel stay exactly as they are. You only rebuild the
website container.

## How the site runs

```
Visitor ──► Cloudflare tunnel (codetree-tunnel) ──► codetree-web container (nginx) ──► static Astro build
```

| Piece | What it is | Touched by an update? |
|-------|-----------|------------------------|
| `codetree-web` | Container built from `Dockerfile`. Step 1 runs `npm run build`, step 2 serves `dist/` with nginx. Published on host port **8080** (`docker-compose.yml`). | **Yes, rebuilt** |
| `codetree-tunnel` | Cloudflare tunnel (`docker-compose.tunnel.yml` or `start-codetree-tunnel.bat`). | No, leave it running |
| `nginx.conf` | nginx routing and cache rules, copied into the image. | No |

The site is fully static, so there is no database or migration step. The container
builds everything it needs. Node and npm don't have to be installed on the server.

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

# 2. Rebuild and restart ONLY the website container
docker compose up -d --build codetree-web

# 3. Delete the old, now unused image layers (optional, frees disk space)
docker image prune -f
```

- `--build` makes Docker run `npm run build` again from the new code. Without it, the
  old site keeps running.
- Naming `codetree-web` and not passing `-f docker-compose.tunnel.yml` keeps the **tunnel
  running** during the update. Never run `docker compose down` on the tunnel file for a
  website update.
- The site is offline for only a few seconds while the new container replaces the old one.
  The build itself (1–3 minutes) happens while the old container keeps serving.

> On older Docker installations the command is `docker-compose` (with a hyphen):
> `docker-compose up -d --build codetree-web`.

### If the server has no Git checkout

Copy the project folder to the server (without `node_modules` and `dist`), then run
step 2 of the commands above (`docker compose up -d --build codetree-web`) from that folder.

## 3. Check that it worked

```bash
docker ps --filter name=codetree-web          # STATUS should say "Up ... seconds"
curl -I http://localhost:8080                  # should answer HTTP/1.1 200 OK
docker logs --tail 20 codetree-web             # no errors
```

Then open https://codetreecompany.com in a **private window** (or reload with Ctrl+F5) and
check a page that changed.

## 4. Roll back if something is wrong

```bash
git log --oneline -5                 # find the last good commit
git checkout <good-commit> -- .      # put the files back to that version
docker compose up -d --build codetree-web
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

## Quick reference

```bash
git pull origin main
docker compose up -d --build codetree-web
docker image prune -f
curl -I http://localhost:8080
```
