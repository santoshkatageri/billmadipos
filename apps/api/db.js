import Database from "better-sqlite3";

export const db = new Database("billmadipos.db");

// Bills table
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shop_id TEXT,
    local_bill_id TEXT UNIQUE,
    device_id TEXT,
    created_at TEXT,
    total_amount INTEGER,
    status TEXT
  )
`
).run();

// Bill items
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS bill_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bill_id INTEGER,
    product_id TEXT,
    qty INTEGER,
    price INTEGER
  )
`
).run();

// purchases table
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS purchases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    local_id TEXT UNIQUE,
    shop_id TEXT,
    supplier_name TEXT,
    invoice_no TEXT,
    created_at TEXT,
    status TEXT DEFAULT 'SYNCED'
  )
`
).run();

// purchase_items table
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS purchase_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    purchase_id INTEGER,
    product_id TEXT,
    qty INTEGER,
    cost_price INTEGER,
    FOREIGN KEY (purchase_id) REFERENCES purchases(id)
  )
`
).run();
