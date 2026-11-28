-- Amelia Harper Kids protected media catalogue
CREATE TABLE IF NOT EXISTS media_items (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL CHECK(kind IN ('audio','video','image')),
  object_key TEXT NOT NULL,
  cover_key TEXT,
  mime_type TEXT NOT NULL,
  duration_label TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_media_items_published_order
  ON media_items(published, sort_order);
