CREATE TABLE IF NOT EXISTS leads (
  email TEXT PRIMARY KEY NOT NULL,
  requested_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);
