import { useEffect, useState } from "react";
import Link from "next/link";
import { db, Product } from "../lib/db";

export default function PurchaseHistoryPage() {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const [purchaseData, productData] = await Promise.all([
      db.purchases
        .orderBy("createdAt")
        .reverse()
        .toArray(),
      db.products.toArray()
    ]);

    setPurchases(purchaseData);
    setProducts(productData);
  }

  async function loadItems(purchaseLocalId: string) {
    return await db.purchaseItems
      .where("purchaseLocalId")
      .equals(purchaseLocalId)
      .toArray();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Purchase History</h1>
      <Link href="/">← Back to Home</Link>

      <hr />

      {purchases.length === 0 && <p>No purchases found</p>}

      {purchases.map(p => (
        <PurchaseRow
          key={p.localId}
          purchase={p}
          products={products}
          loadItems={loadItems}
        />
      ))}
    </div>
  );
}

function PurchaseRow({
  purchase,
  products,
  loadItems
}: {
  purchase: any;
  products: Product[];
  loadItems: (id: string) => Promise<any[]>;
}) {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    loadItems(purchase.localId).then(setItems);
  }, []);

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const totalCost = items.reduce((s, i) => s + i.qty * i.costPrice, 0);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 10,
        marginBottom: 10
      }}
    >
      <div>
        <strong>{purchase.localId}</strong>
      </div>
      <div>Supplier: {purchase.supplierName}</div>
      <div>Invoice: {purchase.invoiceNo || "-"}</div>
      <div>Date: {new Date(purchase.createdAt).toLocaleString()}</div>
      <div>Total Qty: {totalQty}</div>
      <div>Total Cost: ₹{totalCost}</div>
      <div>Status: {purchase.status}</div>
    </div>
  );
}
