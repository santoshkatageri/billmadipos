export function syncBills(req, res, db) {
  const bills = req.body.bills || [];
  const results = [];

  const findBill = db.prepare("SELECT id FROM bills WHERE local_bill_id = ?");

  const findProduct = db.prepare(
    "SELECT id, sku, current_stock FROM products WHERE sku = ?"
  );

  const insertBill = db.prepare(`
    INSERT INTO bills (
      local_bill_id,
      shop_id,
      device_id,
      created_at,
      total_amount,
      status
    ) VALUES (?, ?, ?, ?, ?, ?)
  `);

  const insertItem = db.prepare(
    "INSERT INTO bill_items (bill_id, product_id, qty) VALUES (?, ?, ?)"
  );

  const deductStock = db.prepare(
    "UPDATE products SET current_stock = current_stock - ? WHERE sku = ?"
  );

  const tx = db.transaction(bill => {
    const exists = findBill.get(bill.localId);
    if (exists) {
      return { localId: bill.localId, status: "ALREADY_SYNCED" };
    }

    const info = insertBill.run(
      bill.localId,
      bill.shopId,
      bill.deviceId,
      bill.createdAt,
      bill.totalAmount,
      "SYNCED"
    );

    for (const item of bill.items) {
      const product = findProduct.get(item.sku);
      if (!product) {
        throw new Error(`Product not found: ${item.sku}`);
      }

      insertItem.run(info.lastInsertRowid, product.id, item.qty);

      const updateResult = deductStock.run(item.qty, item.sku);
      if (updateResult.changes !== 1) {
        throw new Error(`Stock deduction failed for ${item.sku}`);
      }
    }

    return { localId: bill.localId, status: "SYNCED" };
  });

  try {
    for (const bill of bills) {
      const txResult = tx(bill); // ✅ DECLARED
      results.push(txResult); // ✅ USED
    }

    res.json({
      results,
      products: db.prepare("SELECT sku, current_stock FROM products").all()
    });
  } catch (err) {
    console.error("❌ Sync error:", err.message);
    res.status(500).json({ error: err.message });
  }
}
