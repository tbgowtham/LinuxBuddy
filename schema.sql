-- Optional Cloudflare D1 schema for persistent Community Knowledge Base posts.
-- Apply with:
--   npx wrangler d1 execute linux-buddy-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS community_posts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    distro TEXT NOT NULL,
    category TEXT NOT NULL,
    votes INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    summary TEXT NOT NULL,
    command TEXT NOT NULL DEFAULT '',
    steps_json TEXT NOT NULL DEFAULT '[]'
);

CREATE INDEX IF NOT EXISTS idx_community_posts_distro ON community_posts(distro);
