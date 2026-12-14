CREATE TABLE IF NOT EXISTS phone_reports (
  id TEXT PRIMARY KEY,
  phone_hash TEXT NOT NULL,
  last4 TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('scam', 'spam', 'robocall', 'other')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'rejected')),
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_phone_reports_hash_status ON phone_reports (phone_hash, status);
-- Store a one-way hash and last four digits only. All community reports start pending.
