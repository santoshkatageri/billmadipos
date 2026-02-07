import { useEffect, useState } from "react";
import Link from "next/link";
import { db, Product } from "../lib/db";

export default function BillHistoryPage() {
  const [bills, setBills] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const [billData, productData] = await Promise.all([
      db.bills
        .orderBy("createdAt")
        .reverse()
        .toArray(),
      db.products.toArray()
    ]);

    setBills(billData);
    setProducts(productData);
  }

  function calculateBill(bill: any) {
    let items = 0;
    let total = 0;

    for (const i of bill.items) {
      items += i.qty;
      const p = products.find(p => p.id === i.productId);
      if (p) total += p.price * i.qty;
    }

    return { items, total };
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Bill History</h1>
      <Link href="/">← Back to Home</Link>

      <hr />

      {bills.length === 0 && <p>No bills found</p>}

      {bills.map(bill => {
        const { items, total } = calculateBill(bill);

        return (
          <div
            key={bill.localId}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginBottom: 10
            }}
          >
            <div>
              <strong>{bill.localId}</strong>
            </div>
            <div>Date: {new Date(bill.createdAt).toLocaleString()}</div>
            <div>Items: {items}</div>
            <div>Total: ₹{total}</div>
            <div>Status: {bill.status}</div>
          </div>
        );
      })}
    </div>
  );
}
