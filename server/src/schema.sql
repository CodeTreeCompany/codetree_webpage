-- Runs on every start, so each statement must be safe to repeat.
CREATE TABLE IF NOT EXISTS admin_users (
  id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash text PRIMARY KEY,
  user_id    integer NOT NULL REFERENCES admin_users ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);

-- visitor is a hash that changes every day, see collect.ts
CREATE TABLE IF NOT EXISTS page_views (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  at       timestamptz NOT NULL DEFAULT now(),
  visitor  text NOT NULL,
  path     text NOT NULL,
  referrer text NOT NULL,
  country  text NOT NULL,
  lang     text NOT NULL,
  device   text NOT NULL
);
CREATE INDEX IF NOT EXISTS page_views_at ON page_views (at);

CREATE TABLE IF NOT EXISTS events (
  id      bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  at      timestamptz NOT NULL DEFAULT now(),
  visitor text NOT NULL,
  name    text NOT NULL,
  label   text NOT NULL,
  path    text NOT NULL
);
CREATE INDEX IF NOT EXISTS events_at ON events (at);

CREATE TABLE IF NOT EXISTS daily_salts (
  day  date PRIMARY KEY,
  salt text NOT NULL
);
