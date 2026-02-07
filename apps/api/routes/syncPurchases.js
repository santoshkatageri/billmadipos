export function syncPurchases(req, res, db) {
  const purchases = req.body.purchases || [];
  const results = [];

  const findPurchase = db.prepare(
    "SELECT id FROM purchases WHERE local_id = ?"
  );

  const insertPurchase = db.prepare(`
      INSERT INTO purchases
      (local_id, shop_id, supplier_name, invoice_no, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);

  const findProductBySku = db.prepare(`
      SELECT id FROM products WHERE sku = ?
    `);

  const insertItem = db.prepare(`
      INSERT INTO purchase_items
      (purchase_id, product_id, qty, cost_price)
      VALUES (?, ?, ?, ?)
    `);

  const addStock = db.prepare(`
    UPDATE products
    SET current_stock = current_stock + ?
    WHERE sku = ?
  `);

  const listProducts = db.prepare(`
      SELECT id, current_stock FROM products
    `);

  const tx = db.transaction(p => {
    // 1️⃣ Idempotency check
    const exists = findPurchase.get(p.localId);
    if (exists) {
      return { localId: p.localId, status: "ALREADY_SYNCED" };
    }

    // 2️⃣ Insert purchase header
    const info = insertPurchase.run(
      p.localId,
      p.shopId,
      p.supplierName,
      p.invoiceNo,
      p.createdAt
    );

    // 3️⃣ Insert items + add stock
    for (const item of p.items) {
      const product = findProductBySku.get(item.sku);

      if (!product) {
        throw new Error(`Product not found for SKU: ${item.sku}`);
      }

      insertItem.run(
        info.lastInsertRowid,
        product.id, // ✅ product_id, not SKU
        item.qty,
        item.costPrice
      );

      addStock.run(item.qty, item.sku);
      console.log("PURCHASE ITEM", item);
    }

    return { localId: p.localId, status: "SYNCED" };
  });

  try {
    for (const p of purchases) {
      results.push(tx(p));
    }

    // 🔥 Return updated stock snapshot
    const products = listProducts.all();
    const updatedProducts = db
      .prepare("SELECT id, sku, current_stock FROM products")
      .all();

    res.json({
      results,
      products: updatedProducts
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Purchase sync failed",
      message: err.message
    });
  }
}
