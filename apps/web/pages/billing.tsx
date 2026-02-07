import { useEffect, useState } from "react";
import { db, Product } from "../lib/db";
import Link from "next/link";

export default function BillingPage() {
  const SHOP_ID = "SHOP1";
  const DEVICE_ID = "TAB1";

  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});

  // 🔴 STEP 2.1 — ADD THIS STATE (RIGHT HERE)
  const [pendingCount, setPendingCount] = useState(0);
  const [isOnline, setIsOnline] = useState(true);
  const [pendingBills, setPendingBills] = useState<any[]>([]);
  const [syncedBills, setSyncedBills] = useState<any[]>([]);
  const [showSynced, setShowSynced] = useState(false);

  useEffect(() => {
    seed();
    load();
    loadPendingCount();
    loadPendingBills();
    loadSyncedBills();

    // 🔴 STEP 3 — INITIAL NETWORK STATE
    setIsOnline(navigator.onLine);

    function handleOnline() {
      setIsOnline(true);
    }

    function handleOffline() {
      setIsOnline(false);
    }

    // 🔴 STEP 3 — LISTEN TO NETWORK CHANGES
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // 🔴 CLEANUP (IMPORTANT)
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  async function seed() {
    if ((await db.products.count()) === 0) {
      await db.products.bulkAdd([
        {
          id: "P1",
          shopId: SHOP_ID,
          name: "Asian Paints Royale",
          sku: "D861",
          price: 450,
          currentStock: 20
        },
        {
          id: "P2",
          shopId: SHOP_ID,
          name: "Berger WeatherCoat",
          sku: "BG123",
          price: 420,
          currentStock: 15
        }
      ]);
    }
  }

  async function load() {
    setProducts(await db.products.toArray());
  }

  // 🔴 STEP 2.2 — ADD THIS FUNCTION (AFTER load())
  async function loadPendingCount() {
    const count = await db.bills
      .where("status")
      .equals("PENDING")
      .count();

    setPendingCount(count);
  }

  async function loadPendingBills() {
    const bills = await db.bills
      .where("status")
      .equals("PENDING")
      .reverse() // latest first
      .toArray();

    setPendingBills(bills);
  }

  async function loadSyncedBills() {
    const bills = await db.bills
      .where("status")
      .equals("SYNCED")
      .reverse()
      .toArray();

    setSyncedBills(bills);
  }


  function add(id: string) {
    setCart(p => ({ ...p, [id]: (p[id] || 0) + 1 }));
  }

  async function saveBill() {
    const items = Object.entries(cart).map(([id, qty]) => {
      const product = products.find(p => p.id === id);

      return {
        productId: id,
        sku: product?.sku,   // 🔥 STORE SKU ONCE
        qty
      };
    });

    await db.bills.add({
      localId: "L-" + Date.now(),
      shopId: SHOP_ID,
      deviceId: DEVICE_ID,
      items,
      status: "PENDING",
      createdAt: new Date().toISOString()
    });

    await loadPendingCount();
    await loadPendingBills();

    setCart({});
    alert("Bill saved offline");
  }


  async function syncNow() {
    if (!isOnline) {
      alert("You are offline");
      return;
    }

    // 1️⃣ Get pending bills from local DB
    const bills = await db.bills
      .where("status")
      .equals("PENDING")
      .toArray();

    if (bills.length === 0) {
      alert("No pending bills to sync");
      return;
    }

    // 2️⃣ Build payload for backend
    const payload = {
      shopId: SHOP_ID,
      deviceId: DEVICE_ID,
      bills: bills.map(bill => ({
        localId: bill.localId,
        shopId: bill.shopId,
        deviceId: bill.deviceId,
        createdAt: bill.createdAt,
        items: bill.items.map((i: any) => {
          // 🔥 ALWAYS resolve product from IndexedDB, not in-memory state
          return {
            sku: i.sku ?? products.find(p => p.id === i.productId)?.sku,
            qty: i.qty
          };
        }),
        totalAmount: bill.items.reduce((sum: number, i: any) => {
          const p = products.find(p => p.id === i.productId);
          return p ? sum + p.price * i.qty : sum;
        }, 0)
      }))
    };

    try {
      // 3️⃣ Call backend sync API
      const res = await fetch("http://localhost:4000/api/sync-bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Sync failed");
      }

      const data = await res.json();

      // 4️⃣ Mark local bills as SYNCED (idempotent-safe)
      for (const result of data.results) {
        if (
          result.status === "SYNCED" ||
          result.status === "ALREADY_SYNCED"
        ) {
          await db.bills
            .where("localId")
            .equals(result.localId)
            .modify({ status: "SYNCED" });
        }
      }

      // 🔥 5️⃣ UPDATE LOCAL STOCK FROM BACKEND TRUTH (THIS WAS MISSING)
      if (Array.isArray(data.products)) {
        for (const p of data.products) {
          // 🔥 Find local product by SKU
          const localProduct = await db.products
            .where("sku")
            .equals(p.sku)
            .first();

          if (localProduct) {
            await db.products.update(localProduct.id, {
              currentStock: p.current_stock
            });
          }
        }
      }


      // 6️⃣ Refresh UI state
      await load();               // reload products
      await loadPendingCount();   // update badge
      await loadPendingBills();   // refresh pending list
      await loadSyncedBills();    // refresh synced list

      alert("Sync completed successfully");
    } catch (err) {
      console.error(err);
      alert("Sync failed. You can retry later.");
    }
  }



  function generateCSV(bills: any[]) {
    const headers = [
      "LocalBillId",
      "DateTime",
      "Items",
      "ItemsCount",
      "TotalAmount",
      "Status"
    ];

    const rows = bills
      .filter(bill => bill.items && bill.items.length > 0)
      .map(bill => {
        // Build item map: "Product xQty | Product xQty"
        const itemsDescription = bill.items
          .map((i: any) => {
            const product = products.find(p => p.id === i.productId);
            return product ? `${product.name} x${i.qty}` : null;
          })
          .filter(Boolean)
          .join(" | ");

        const itemsCount = bill.items.reduce(
          (sum: number, i: any) => sum + i.qty,
          0
        );

        const totalAmount = bill.items.reduce((sum: number, i: any) => {
          const product = products.find(p => p.id === i.productId);
          return product ? sum + product.price * i.qty : sum;
        }, 0);

        const dateTime =
          new Date(bill.createdAt).toLocaleDateString() +
          " " +
          new Date(bill.createdAt).toLocaleTimeString();

        return [
          `"${bill.localId}"`,
          `"${dateTime}"`,
          `"${itemsDescription}"`,
          `"${itemsCount}"`,
          `"${totalAmount}"`,
          `"${bill.status}"`
        ];
      });

    return [headers, ...rows].map(row => row.join(",")).join("\n");
  }

  async function exportBillsCSV() {
    const bills = await db.bills.toArray();

    if (bills.length === 0) {
      alert("No bills to export");
      return;
    }

    const csvContent = generateCSV(bills);

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `billmadipos_bills_${Date.now()}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  // 🔴 STEP 1 — CART SUMMARY CALCULATIONS (ALREADY DONE BY YOU)
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const totalAmount = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = products.find(p => p.id === id);
    return product ? sum + product.price * qty : sum;
  }, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>Billing</h1>

      <Link href="/">← Back to Home</Link>

      <div style={{ marginBottom: 10 }}>
        Network:
        <strong style={{ color: isOnline ? "green" : "red" }}>
          {isOnline ? " Online" : " Offline"}
        </strong>
      </div>

      {/* 🔴 STEP 2.5 — SHOW PENDING COUNT (RIGHT BELOW HEADING) */}
      <div style={{ marginBottom: 10 }}>
        <strong>Pending bills:</strong> {pendingCount}
      </div>

      {products.map(p => (
        <div key={p.id}>
          {p.name} ₹{p.price}
          <button onClick={() => add(p.id)}>+</button>
        </div>
      ))}

      <hr />

      {/* 🔴 STEP 1 — CART SUMMARY UI */}
      <h3>Cart Summary</h3>
      <div>Items: {totalItems}</div>
      <div>Total: ₹{totalAmount}</div>

      <br />

      <button onClick={saveBill} disabled={totalItems === 0}>
        Save Bill Offline
      </button>

      <hr />

      {isOnline && (
        <div style={{ marginBottom: 10 }}>
          <button onClick={syncNow} disabled={pendingCount === 0}>
            Sync Now
          </button>
        </div>
      )}

      <button onClick={exportBillsCSV} style={{ marginLeft: 0 }}>
        Export Bills (CSV)
      </button>

      <div style={{ marginBottom: 10 }}>
          <button onClick={() => setShowSynced(p => !p)}>
          {showSynced ? "Hide Synced Bills" : "Show Synced Bills"}
          </button>
      </div>


      <h3>Pending Bills (Read-Only)</h3>

      {pendingBills.length === 0 && <div>No pending bills</div>}

      {pendingBills.map((bill, index) => {
        const itemCount = bill.items.reduce(
          (sum: number, i: any) => sum + i.qty,
          0
        );

        const total = bill.items.reduce((sum: number, i: any) => {
          const product = products.find(p => p.id === i.productId);
          return product ? sum + product.price * i.qty : sum;
        }, 0);

        return (
          <div
            key={bill.localId}
            style={{
              border: "1px solid #ccc",
              padding: 8,
              marginBottom: 6
            }}
          >
            <div>
              <strong>#{index + 1}</strong>
            </div>
            <div>Time: {new Date(bill.createdAt).toLocaleString()}</div>
            <div>Items: {itemCount}</div>
            <div>Total: ₹{total}</div>
            <div>Status: {bill.status}</div>
          </div>
        );
      })}

{showSynced && (
  <>
    <h3>Synced Bills (Read-Only)</h3>

    {syncedBills.length === 0 && (
      <div>No synced bills</div>
    )}

    {syncedBills.map((bill, index) => {
      const itemCount = bill.items.reduce(
        (sum: number, i: any) => sum + i.qty,
        0
      );

      const total = bill.items.reduce((sum: number, i: any) => {
        const product = products.find(p => p.id === i.productId);
        return product ? sum + product.price * i.qty : sum;
      }, 0);

      return (
        <div
          key={bill.localId}
          style={{
            border: "1px solid #ddd",
            padding: 8,
            marginBottom: 6,
            background: "#f7f7f7"
          }}
        >
          <div><strong>{bill.localId}</strong></div>
          <div>Time: {new Date(bill.createdAt).toLocaleString()}</div>
          <div>Items: {itemCount}</div>
          <div>Total: ₹{total}</div>
          <div>Status: {bill.status}</div>
        </div>
      );
    })}
  </>
)}

    </div>
  );
}
