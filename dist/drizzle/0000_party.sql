CREATE TABLE party_room (
  code TEXT PRIMARY KEY NOT NULL CHECK (length(code) = 7),
  stage INTEGER NOT NULL CHECK (stage IN (0, 1)),
  seed INTEGER NOT NULL,
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL CHECK (expires <= created + 1200000),
  start_at INTEGER NOT NULL DEFAULT 0,
  owner TEXT NOT NULL,
  salt TEXT NOT NULL,
  request_hash TEXT UNIQUE,
  members TEXT NOT NULL CHECK (json_valid(members))
);
--> statement-breakpoint
CREATE INDEX party_expiry ON party_room (expires);
