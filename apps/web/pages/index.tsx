import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "../lib/db";
import { rehydrateFromServer } from "../lib/rehydrate";

export default function Home() {
  const [isOnline, setIsOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncAt, setLastSyncAt] = useState<string | null>(null);
  const [lastSyncStatus, setLastSyncStatus] = useState<
    "SUCCESS" | "FAILED" | null
  >(null);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    window.addEventListener("online", () => setIsOnline(true));
    window.addEventListener("offline", () => setIsOnline(false));

    loadSyncMeta();
  }, []);

  useEffect(() => {
    if (isOnline) autoSync();
  }, [isOnline]);

  async function autoSync() {
    if (syncing) return;
    setSyncing(true);

    try {
      const bills = await db.bills
        .where("status")
        .equals("PENDING")
        .count();
      const purchases = await db.purchases
        .where("status")
        .equals("PENDING")
        .count();

      if (bills === 0 && purchases === 0) return;

      if (bills > 0) await syncBills();
      if (purchases > 0) await syncPurchases();

      await updateSyncMeta("SUCCESS");
    } catch {
      await updateSyncMeta("FAILED");
    } finally {
      setSyncing(false);
      loadSyncMeta();
    }
  }

  async function syncBills() {
    const bills = await db.bills
      .where("status")
      .equals("PENDING")
      .toArray();
    if (bills.length === 0) return;

    await fetch("http://localhost:4000/api/sync-bills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bills })
    });

    for (const b of bills) {
      await db.bills.update(b.localId, { status: "SYNCED" });
    }
  }

  async function syncPurchases() {
    const purchases = await db.purchases
      .where("status")
      .equals("PENDING")
      .toArray();
    if (purchases.length === 0) return;

    const payload = {
      purchases: await Promise.all(
        purchases.map(async p => ({
          ...p,
          items: await db.purchaseItems
            .where("purchaseLocalId")
            .equals(p.localId)
            .toArray()
        }))
      )
    };

    await fetch("http://localhost:4000/api/sync-purchases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    for (const p of purchases) {
      await db.purchases.update(p.localId, { status: "SYNCED" });
    }
  }

  async function updateSyncMeta(status: "SUCCESS" | "FAILED") {
    await db.syncMeta.put({
      key: "global",
      lastSyncAt: new Date().toISOString(),
      lastSyncStatus: status
    });
  }

  async function loadSyncMeta() {
    const meta = await db.syncMeta.get("global");
    if (meta) {
      setLastSyncAt(meta.lastSyncAt || null);
      setLastSyncStatus(meta.lastSyncStatus || null);
    }
  }

  useEffect(() => {
    (async () => {
      if ((await db.products.count()) === 0 && navigator.onLine) {
        await rehydrateFromServer();
      }
    })();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>BillMadiPOS</h1>

      <p>
        Network:
        <strong style={{ color: isOnline ? "green" : "red" }}>
          {isOnline ? " Online" : " Offline"}
        </strong>
        {syncing && " — Syncing"}
      </p>

      <p>
        <strong>Last Sync:</strong>{" "}
        {lastSyncAt ? new Date(lastSyncAt).toLocaleString() : "Never"}
        {lastSyncStatus && ` (${lastSyncStatus})`}
      </p>

      <hr />

      <Link href="/billing">🧾 Billing</Link>
      <br />
      <Link href="/purchase">📦 Purchase Entry</Link>
      <br />
      <Link href="/stock">📊 Stock Dashboard</Link>
      <br />
      <Link href="/bill-history">📄 Bill Book</Link>
      <br />
      <Link href="/purchase-history">📦 Purchase Log</Link>

      <hr />

      <button onClick={autoSync} disabled={!isOnline || syncing}>
        Sync Now
      </button>
    </div>
  );
}
