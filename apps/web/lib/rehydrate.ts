import { db } from "./db";

export async function rehydrateFromServer() {
  const res = await fetch("http://localhost:4000/api/bootstrap");
  const data = await res.json();

  await db.transaction(
    "rw",
    db.products,
    db.bills,
    db.purchases,
    db.purchaseItems,
    async () => {
      await db.products.clear();
      await db.bills.clear();
      await db.purchases.clear();
      await db.purchaseItems.clear();

      await db.products.bulkAdd(
        data.products.map((p: any) => ({
          id: p.id,
          shopId: p.shop_id,
          name: p.name,
          sku: p.sku,
          currentStock: p.current_stock
        }))
      );

      for (const bill of data.bills) {
        const items = data.billItems.filter(
          (i: any) => i.localId === bill.localId
        );

        await db.bills.add({
          localId: bill.localId,
          shopId: bill.shop_id,
          items,
          status: "SYNCED",
          createdAt: bill.created_at
        });
      }

      for (const p of data.purchases) {
        await db.purchases.add({
          ...p,
          status: "SYNCED"
        });
      }

      for (const pi of data.purchaseItems) {
        await db.purchaseItems.add(pi);
      }
    }
  );
}
