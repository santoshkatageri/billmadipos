import { useEffect, useState } from "react";
import { db, Product } from "../lib/db";
import Link from "next/link";

export default function StockPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadStock() {
    setLoading(true);
    const data = await db.products.toArray();
    setProducts(data);
    setLoading(false);
  }

  useEffect(() => {
    loadStock();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Stock Dashboard</h1>

      <Link href="/">← Back to Home</Link>

      <button onClick={loadStock} style={{ marginLeft: 10 }}>
        Refresh
      </button>

      {loading ? (
        <p>Loading stock…</p>
      ) : (
        <table border={1} cellPadding={8} style={{ marginTop: 15 }}>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Current Stock</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const isLow = p.currentStock <= 5;
              return (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.sku}</td>
                  <td>{p.currentStock}</td>
                  <td style={{ color: isLow ? "red" : "green" }}>
                    {isLow ? "LOW" : "OK"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
