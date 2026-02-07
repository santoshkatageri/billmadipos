
import Dexie from 'dexie'

export type Product = {
  id: string
  shopId: string
  name: string
  sku: string
  price: number
  currentStock: number
}

class BillMadiDB extends Dexie {
  products!: Dexie.Table<Product, string>
  bills!: Dexie.Table<any, string>

  constructor() {
    super('BillMadiPOS')
    this.version(1).stores({
      products: 'id',
      bills: 'localId,status'
    })
  }
}

export const db = new BillMadiDB()
