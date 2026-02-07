import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import { syncBills } from "./routes/syncBills.js";
import { syncPurchases } from "./routes/syncPurchases.js";

const app = express();
app.use(cors());
app.use(express.json());

// DB
const db = new Database("billmadipos.db");
db.pragma("journal_mode = WAL");

// TABLES
db.exec(`
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  shop_id TEXT,
  sku TEXT UNIQUE,
  name TEXT,
  current_stock INTEGER,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS bills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  local_id TEXT UNIQUE,
  shop_id TEXT,
  created_at TEXT
);

CREATE TABLE IF NOT EXISTS bill_items (
  bill_id INTEGER,
  product_id TEXT,
  qty INTEGER
);

CREATE TABLE IF NOT EXISTS purchases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  local_id TEXT UNIQUE,
  shop_id TEXT,
  supplier_name TEXT,
  invoice_no TEXT,
  created_at TEXT
);

CREATE TABLE IF NOT EXISTS purchase_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  purchase_id INTEGER,
  product_id TEXT,
  qty INTEGER,
  cost_price INTEGER
);
`);

// SEED PRODUCTS (ONE TIME)
const count = db.prepare("SELECT COUNT(*) AS c FROM products").get().c;
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO products (id, shop_id, sku, name, current_stock, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  insert.run(
    "P1",
    "SHOP1",
    "D861",
    "Asian Paints Royale",
    20,
    new Date().toISOString()
  );
  insert.run(
    "P2",
    "SHOP1",
    "BG123",
    "Berger WeatherCoat",
    15,
    new Date().toISOString()
  );

  console.log("✅ Products seeded");
}

// ROUTES
app.post("/api/sync-bills", (req, res) => syncBills(req, res, db));
app.post("/api/sync-purchases", (req, res) => syncPurchases(req, res, db));

// BOOTSTRAP (REHYDRATE)
app.get("/api/bootstrap", (req, res) => {
  const products = db
    .prepare(
      `
    SELECT id, shop_id, sku, name, current_stock
    FROM products
  `
    )
    .all();

  const bills = db
    .prepare(
      `
    SELECT local_id AS localId, shop_id, created_at, 'SYNCED' AS status
    FROM bills
  `
    )
    .all();

  const billItems = db
    .prepare(
      `
    SELECT b.local_id AS localId, bi.product_id, bi.qty
    FROM bill_items bi
    JOIN bills b ON b.id = bi.bill_id
  `
    )
    .all();

  const purchases = db
    .prepare(
      `
    SELECT local_id AS localId, shop_id, supplier_name, invoice_no, created_at, 'SYNCED' AS status
    FROM purchases
  `
    )
    .all();

  const purchaseItems = db
    .prepare(
      `
    SELECT p.local_id AS purchaseLocalId, pi.product_id, pi.qty, pi.cost_price
    FROM purchase_items pi
    JOIN purchases p ON p.id = pi.purchase_id
  `
    )
    .all();

  res.json({ products, bills, billItems, purchases, purchaseItems });
});

app.listen(4000, () => {
  console.log("🚀 API running on http://localhost:4000");
});
