module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/apps/web/lib/db.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "BillMadiDB",
    ()=>BillMadiDB,
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$dexie__$5b$external$5d$__$28$dexie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$dexie$29$__ = __turbopack_context__.i("[externals]/dexie [external] (dexie, esm_import, [project]/node_modules/dexie)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$dexie__$5b$external$5d$__$28$dexie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$dexie$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$dexie__$5b$external$5d$__$28$dexie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$dexie$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
class BillMadiDB extends __TURBOPACK__imported__module__$5b$externals$5d2f$dexie__$5b$external$5d$__$28$dexie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$dexie$29$__["default"] {
    products;
    bills;
    purchases;
    purchaseItems;
    syncMeta;
    constructor(){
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
const db = new BillMadiDB();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/apps/web/pages/billing.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>BillingPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/db.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function BillingPage() {
    const SHOP_ID = "SHOP1";
    const DEVICE_ID = "TAB1";
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    // 🔴 STEP 2.1 — ADD THIS STATE (RIGHT HERE)
    const [pendingCount, setPendingCount] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [isOnline, setIsOnline] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [pendingBills, setPendingBills] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [syncedBills, setSyncedBills] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [showSynced, setShowSynced] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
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
        return ()=>{
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);
    async function seed() {
        if (await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.count() === 0) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.bulkAdd([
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
        setProducts(await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.toArray());
    }
    // 🔴 STEP 2.2 — ADD THIS FUNCTION (AFTER load())
    async function loadPendingCount() {
        const count = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("status").equals("PENDING").count();
        setPendingCount(count);
    }
    async function loadPendingBills() {
        const bills = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("status").equals("PENDING").reverse() // latest first
        .toArray();
        setPendingBills(bills);
    }
    async function loadSyncedBills() {
        const bills = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("status").equals("SYNCED").reverse().toArray();
        setSyncedBills(bills);
    }
    function add(id) {
        setCart((p)=>({
                ...p,
                [id]: (p[id] || 0) + 1
            }));
    }
    async function saveBill() {
        const items = Object.entries(cart).map(([id, qty])=>{
            const product = products.find((p)=>p.id === id);
            return {
                productId: id,
                sku: product?.sku,
                qty
            };
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.add({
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
        const bills = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("status").equals("PENDING").toArray();
        if (bills.length === 0) {
            alert("No pending bills to sync");
            return;
        }
        // 2️⃣ Build payload for backend
        const payload = {
            shopId: SHOP_ID,
            deviceId: DEVICE_ID,
            bills: bills.map((bill)=>({
                    localId: bill.localId,
                    shopId: bill.shopId,
                    deviceId: bill.deviceId,
                    createdAt: bill.createdAt,
                    items: bill.items.map((i)=>{
                        // 🔥 ALWAYS resolve product from IndexedDB, not in-memory state
                        return {
                            sku: i.sku ?? products.find((p)=>p.id === i.productId)?.sku,
                            qty: i.qty
                        };
                    }),
                    totalAmount: bill.items.reduce((sum, i)=>{
                        const p = products.find((p)=>p.id === i.productId);
                        return p ? sum + p.price * i.qty : sum;
                    }, 0)
                }))
        };
        try {
            // 3️⃣ Call backend sync API
            const res = await fetch("http://localhost:4000/api/sync-bills", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                throw new Error("Sync failed");
            }
            const data = await res.json();
            // 4️⃣ Mark local bills as SYNCED (idempotent-safe)
            for (const result of data.results){
                if (result.status === "SYNCED" || result.status === "ALREADY_SYNCED") {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("localId").equals(result.localId).modify({
                        status: "SYNCED"
                    });
                }
            }
            // 🔥 5️⃣ UPDATE LOCAL STOCK FROM BACKEND TRUTH (THIS WAS MISSING)
            if (Array.isArray(data.products)) {
                for (const p of data.products){
                    // 🔥 Find local product by SKU
                    const localProduct = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.where("sku").equals(p.sku).first();
                    if (localProduct) {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.update(localProduct.id, {
                            currentStock: p.current_stock
                        });
                    }
                }
            }
            // 6️⃣ Refresh UI state
            await load(); // reload products
            await loadPendingCount(); // update badge
            await loadPendingBills(); // refresh pending list
            await loadSyncedBills(); // refresh synced list
            alert("Sync completed successfully");
        } catch (err) {
            console.error(err);
            alert("Sync failed. You can retry later.");
        }
    }
    function generateCSV(bills) {
        const headers = [
            "LocalBillId",
            "DateTime",
            "Items",
            "ItemsCount",
            "TotalAmount",
            "Status"
        ];
        const rows = bills.filter((bill)=>bill.items && bill.items.length > 0).map((bill)=>{
            // Build item map: "Product xQty | Product xQty"
            const itemsDescription = bill.items.map((i)=>{
                const product = products.find((p)=>p.id === i.productId);
                return product ? `${product.name} x${i.qty}` : null;
            }).filter(Boolean).join(" | ");
            const itemsCount = bill.items.reduce((sum, i)=>sum + i.qty, 0);
            const totalAmount = bill.items.reduce((sum, i)=>{
                const product = products.find((p)=>p.id === i.productId);
                return product ? sum + product.price * i.qty : sum;
            }, 0);
            const dateTime = new Date(bill.createdAt).toLocaleDateString() + " " + new Date(bill.createdAt).toLocaleTimeString();
            return [
                `"${bill.localId}"`,
                `"${dateTime}"`,
                `"${itemsDescription}"`,
                `"${itemsCount}"`,
                `"${totalAmount}"`,
                `"${bill.status}"`
            ];
        });
        return [
            headers,
            ...rows
        ].map((row)=>row.join(",")).join("\n");
    }
    async function exportBillsCSV() {
        const bills = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.toArray();
        if (bills.length === 0) {
            alert("No bills to export");
            return;
        }
        const csvContent = generateCSV(bills);
        const blob = new Blob([
            csvContent
        ], {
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
    const totalItems = Object.values(cart).reduce((sum, qty)=>sum + qty, 0);
    const totalAmount = Object.entries(cart).reduce((sum, [id, qty])=>{
        const product = products.find((p)=>p.id === id);
        return product ? sum + product.price * qty : sum;
    }, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        style: {
            padding: 20
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                children: "Billing"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 322,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: "← Back to Home"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 324,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: 10
                },
                children: [
                    "Network:",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                        style: {
                            color: isOnline ? "green" : "red"
                        },
                        children: isOnline ? " Online" : " Offline"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 328,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: 10
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                        children: "Pending bills:"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 335,
                        columnNumber: 9
                    }, this),
                    " ",
                    pendingCount
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 334,
                columnNumber: 7
            }, this),
            products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    children: [
                        p.name,
                        " ₹",
                        p.price,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            onClick: ()=>add(p.id),
                            children: "+"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 341,
                            columnNumber: 11
                        }, this)
                    ]
                }, p.id, true, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 339,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 345,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                children: "Cart Summary"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 348,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    "Items: ",
                    totalItems
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 349,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    "Total: ₹",
                    totalAmount
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 350,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 352,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                onClick: saveBill,
                disabled: totalItems === 0,
                children: "Save Bill Offline"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 354,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this),
            isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: 10
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                    onClick: syncNow,
                    disabled: pendingCount === 0,
                    children: "Sync Now"
                }, void 0, false, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 362,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 361,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                onClick: exportBillsCSV,
                style: {
                    marginLeft: 0
                },
                children: "Export Bills (CSV)"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 368,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: 10
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                    onClick: ()=>setShowSynced((p)=>!p),
                    children: showSynced ? "Hide Synced Bills" : "Show Synced Bills"
                }, void 0, false, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 373,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 372,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                children: "Pending Bills (Read-Only)"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 379,
                columnNumber: 7
            }, this),
            pendingBills.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: "No pending bills"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 381,
                columnNumber: 37
            }, this),
            pendingBills.map((bill, index)=>{
                const itemCount = bill.items.reduce((sum, i)=>sum + i.qty, 0);
                const total = bill.items.reduce((sum, i)=>{
                    const product = products.find((p)=>p.id === i.productId);
                    return product ? sum + product.price * i.qty : sum;
                }, 0);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    style: {
                        border: "1px solid #ccc",
                        padding: 8,
                        marginBottom: 6
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                children: [
                                    "#",
                                    index + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/pages/billing.tsx",
                                lineNumber: 404,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 403,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Time: ",
                                new Date(bill.createdAt).toLocaleString()
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 406,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Items: ",
                                itemCount
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 407,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Total: ₹",
                                total
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 408,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Status: ",
                                bill.status
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 409,
                            columnNumber: 13
                        }, this)
                    ]
                }, bill.localId, true, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 395,
                    columnNumber: 11
                }, this);
            }),
            showSynced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                        children: "Synced Bills (Read-Only)"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 416,
                        columnNumber: 5
                    }, this),
                    syncedBills.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        children: "No synced bills"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 419,
                        columnNumber: 7
                    }, this),
                    syncedBills.map((bill, index)=>{
                        const itemCount = bill.items.reduce((sum, i)=>sum + i.qty, 0);
                        const total = bill.items.reduce((sum, i)=>{
                            const product = products.find((p)=>p.id === i.productId);
                            return product ? sum + product.price * i.qty : sum;
                        }, 0);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            style: {
                                border: "1px solid #ddd",
                                padding: 8,
                                marginBottom: 6,
                                background: "#f7f7f7"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                        children: bill.localId
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/pages/billing.tsx",
                                        lineNumber: 443,
                                        columnNumber: 16
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 443,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Time: ",
                                        new Date(bill.createdAt).toLocaleString()
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 444,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Items: ",
                                        itemCount
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 445,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Total: ₹",
                                        total
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 446,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Status: ",
                                        bill.status
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 447,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, bill.localId, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 434,
                            columnNumber: 9
                        }, this);
                    })
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/pages/billing.tsx",
        lineNumber: 321,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f393ebc3._.js.map