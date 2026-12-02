-- 来源：tag v1.1.0 的 app/db.py（冻结，不许改）
CREATE TABLE IF NOT EXISTS subscriptions (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    name              TEXT    NOT NULL,
    amount            REAL    NOT NULL DEFAULT 0,
    currency          TEXT    NOT NULL DEFAULT 'CNY',
    cycle             TEXT    NOT NULL DEFAULT 'monthly',
    next_billing_date TEXT    NOT NULL,
    payment_method    TEXT    NOT NULL DEFAULT 'auto',
    category          TEXT    NOT NULL DEFAULT '',
    notes             TEXT    NOT NULL DEFAULT '',
    logo_file         TEXT    NOT NULL DEFAULT '',
    color             TEXT    NOT NULL DEFAULT '',
    url               TEXT    NOT NULL DEFAULT '',
    active            INTEGER NOT NULL DEFAULT 1,
    created_at        TEXT    NOT NULL,
    updated_at        TEXT    NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_subs_next_date
    ON subscriptions(next_billing_date);
