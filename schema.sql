-- ============================================================================
-- Handiva Relational Database Schema (PostgreSQL / SQLite compatible reference)
-- Mirrors the live client-side IndexedDB stores inside db.js:
--   users, handicrafts, favorites
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  email         TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  username      TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TEXT NOT NULL,
  last_login_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS handicrafts (
  id                  TEXT PRIMARY KEY,
  name                TEXT NOT NULL,
  subtitle            TEXT NOT NULL,
  category            TEXT NOT NULL,
  category_label      TEXT NOT NULL,
  region              TEXT NOT NULL,
  region_label        TEXT NOT NULL,
  state               TEXT NOT NULL,
  cluster             TEXT NOT NULL,
  gi_tag              INTEGER NOT NULL DEFAULT 0,
  gi_year             TEXT,
  image_url           TEXT NOT NULL,
  materials           TEXT NOT NULL,
  craft_time          TEXT NOT NULL,
  price_range         TEXT NOT NULL,
  story               TEXT NOT NULL,
  history             TEXT,
  tradition           TEXT,
  cultural_importance TEXT,
  artisan_note        TEXT,
  artisan_community   TEXT,
  artisan_skills_json TEXT
);

CREATE INDEX IF NOT EXISTS idx_handicrafts_region   ON handicrafts (region);
CREATE INDEX IF NOT EXISTS idx_handicrafts_state    ON handicrafts (state);
CREATE INDEX IF NOT EXISTS idx_handicrafts_category ON handicrafts (category);

CREATE TABLE IF NOT EXISTS favorites (
  id         TEXT PRIMARY KEY, -- "<user_email>::<craft_id>"
  user_email TEXT NOT NULL,
  craft_id   TEXT NOT NULL,
  saved_at   TEXT NOT NULL,
  FOREIGN KEY (user_email) REFERENCES users (email) ON DELETE CASCADE,
  FOREIGN KEY (craft_id)   REFERENCES handicrafts (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites (user_email);
