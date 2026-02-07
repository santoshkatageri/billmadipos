import { useEffect, useState } from "react";
import Link from "next/link";
import { db, Product } from "../lib/db";

type PurchaseItemInput = {
  qty: number;
  cost: number;
};

export default function PurchasePage() {
  const SHOP_ID = "SHOP1";

  const [products, setProducts] = useState<Product[]>([]);
  const [supplierName, setSupplierName] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  // productId -> { qty, cost }
  const [items, setItems] = useState<Record<string, PurchaseItemInput>>({});

  useEffect(() => {
    loadProducts();
    loadPendingCount();
    loadPendingPurchaseCount();

    setIsOnline(navigator.onLine);

    function online() {
      setIsOnline(true);
    }
    function offline() {
      setIsOnline(false);
    }

    window.addEventListener("online", online);
    window.addEventListener("offline", offline);

    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", offline);
    };
  }, []);


  async function loadProducts() {
    const data = await db.products.toArray();
    setProducts(data);
  }

  async function loadPendingCount() {
    const count = await db.purchases
      .where("status")
      .equals("PENDING")
      .count();

    setPendingCount(count);
  }

  function updateItem(
    productId: string,
    field: "qty" | "cost",
    value: number
  ) {
    setItems(prev => ({
      ...prev,
      [productId]: {
        qty: prev[productId]?.qty || 0,
        cost: prev[productId]?.cost || 0,
        [field]: value
      }
    }));
  }

  async function savePurchase() {
    // Build items
    const purchaseItems = Object.entries(items)
      .filter(([_, v]) => v.qty > 0)
      .map(([productId, v]) => ({
        productId,
        qty: v.qty,
        costPrice: v.cost
      }));

    if (!supplierName.trim()) {
      alert("Supplier name is required");
      return;
    }

    if (purchaseItems.length === 0) {
      alert("Add at least one product");
      return;
    }

    const purchaseLocalId = "PU-" + Date.now();

    // 1️⃣ Save purchase header
    await db.purchases.add({
      localId: purchaseLocalId,
      shopId: SHOP_ID,
      supplierName,
      invoiceNo,
      status: "PENDING",
      createdAt: new Date().toISOString()
    });

    // 2️⃣ Save purchase items
    for (const item of purchaseItems) {
      await db.purchaseItems.add({
        purchaseLocalId,
        productId: item.productId,
        qty: item.qty,
        costPrice: item.costPrice
      });
    }

    alert("Purchase saved offline");

    // Reset form
    setSupplierName("");
    setInvoiceNo("");
    setItems({});
  }

  async function loadPendingPurchaseCount() {
    const count = await db.purchases
      .where("status")
      .equals("PENDING")
      .count();

    setPendingCount(count);
  }

  async function syncPurchases() {
    if (!isOnline) {
      alert("You are offline");
      return;
    }

    const purchases = await db.purchases
      .where("status")
      .equals("PENDING")
      .toArray();

    if (purchases.length === 0) {
      alert("No pending purchases to sync");
      return;
    }

    const payload = {
      purchases: await Promise.all(
        purchases.map(async p => {
          const items = await db.purchaseItems
            .where("purchaseLocalId")
            .equals(p.localId)
            .toArray();

          return {
            localId: p.localId,
            shopId: p.shopId,
            supplierName: p.supplierName,
            invoiceNo: p.invoiceNo,
            createdAt: p.createdAt,
            items: await Promise.all(
              items.map(async i => {
                const product = await db.products.get(i.productId);
                return {
                  sku: product?.sku,
                  qty: i.qty,
                  costPrice: i.costPrice
                };
              })
            )
          };
        })
      )
    };

    const res = await fetch("http://localhost:4000/api/sync-purchases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      alert("Purchase sync failed");
      return;
    }

    const data = await res.json();
    // 🔥 UPDATE LOCAL STOCK FROM BACKEND
    if (Array.isArray(data.products)) {
        for (const p of data.products) {
            await db.products.update(p.id, {
            currentStock: p.current_stock
            });
        }
    }

    for (const r of data.results) {
      if (r.status === "SYNCED" || r.status === "ALREADY_SYNCED") {
        await db.purchases
          .where("localId")
          .equals(r.localId)
          .modify({ status: "SYNCED" });
      }
    }

    await loadPendingCount();
    await loadPendingPurchaseCount();
    alert("Purchases synced successfully");
  }


  return (
    <div style={{ padding: 20 }}>
      <h1>Purchase Entry</h1>

      <Link href="/">← Back to Home</Link>

      <div style={{ marginTop: 15 }}>
        <label>
          Supplier Name:
          <input
            style={{ marginLeft: 10 }}
            value={supplierName}
            onChange={e => setSupplierName(e.target.value)}
          />
        </label>
      </div>

      <div style={{ marginTop: 10 }}>
        <label>
          Invoice No:
          <input
            style={{ marginLeft: 10 }}
            value={invoiceNo}
            onChange={e => setInvoiceNo(e.target.value)}
          />
        </label>
      </div>

      <hr />

      <h3>Products</h3>

      {products.length === 0 && <p>No products found</p>}

      {products.map(p => (
        <div key={p.id} style={{ marginBottom: 12 }}>
          <strong>
            {p.name} ({p.sku})
          </strong>

          <div style={{ marginTop: 5 }}>
            Qty:
            <input
              type="number"
              min={0}
              value={items[p.id]?.qty || ""}
              onChange={e =>
                updateItem(p.id, "qty", Number(e.target.value))
              }
              style={{ width: 80, marginLeft: 5 }}
            />

            Cost:
            <input
              type="number"
              min={0}
              value={items[p.id]?.cost || ""}
              onChange={e =>
                updateItem(p.id, "cost", Number(e.target.value))
              }
              style={{ width: 100, marginLeft: 10 }}
            />
          </div>
        </div>
      ))}

      <hr />

      <button onClick={savePurchase}>
        Save Purchase Offline
      </button>

      <hr />

<div style={{ marginTop: 10 }}>
  <strong>Pending purchases:</strong> {pendingCount}
</div>

<button
  onClick={syncPurchases}
  disabled={!isOnline || pendingCount === 0}
  style={{ marginTop: 8 }}
>
  Sync Purchases
</button>

{!isOnline && (
  <p style={{ color: "gray" }}>
    You are offline. Sync disabled.
  </p>
)}

      <p style={{ color: "gray", marginTop: 10 }}>
        Stock will update only after syncing purchase
      </p>
    </div>
  );
}
