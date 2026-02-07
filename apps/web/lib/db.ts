import Dexie, { Table } from "dexie";

export type Product = {
  id: string;
  shopId: string;
  name: string;
  sku: string;
  currentStock: number;
};

export type LocalBill = {
  localId: string;
  shopId: string;
  items: { productId: string; qty: number }[];
  status: "PENDING" | "SYNCED";
  createdAt: string;
};

export type SyncMeta = {
  key: string;
  lastSyncAt?: string;
  lastSyncStatus?: "SUCCESS" | "FAILED";
};

export class BillMadiDB extends Dexie {
  products!: Table<Product, string>;
  bills!: Table<LocalBill, string>;
  purchases!: Table<any, string>;
  purchaseItems!: Table<any, number>;
  syncMeta!: Table<SyncMeta, string>;

  constructor() {
    super("BillMadiPOS");

    this.version(4).stores({
      products: "id, sku, shopId",
      bills: "localId, status, createdAt",
      purchases: "localId, shopId, status, createdAt",
      purchaseItems: "++id, purchaseLocalId, productId",
      syncMeta: "key"
    });
  }
}

export const db = new BillMadiDB();
