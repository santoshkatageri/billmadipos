module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/apps/web/components/NavBar.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NavBar
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
;
;
function NavBar() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        style: {
            padding: "10px 20px",
            borderBottom: "1px solid #ddd",
            marginBottom: 20,
            display: "flex",
            gap: 20
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: "Home"
            }, void 0, false, {
                fileName: "[project]/apps/web/components/NavBar.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/billing",
                children: "Billing"
            }, void 0, false, {
                fileName: "[project]/apps/web/components/NavBar.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/stock",
                children: "Stock"
            }, void 0, false, {
                fileName: "[project]/apps/web/components/NavBar.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/components/NavBar.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/lib/db.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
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
    constructor(){
        super("BillMadiPOS");
        this.version(1).stores({
            products: "id,shopId",
            bills: "localId,status"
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$components$2f$NavBar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/components/NavBar.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/db.ts [ssr] (ecmascript)");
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
        const items = Object.entries(cart).map(([id, qty])=>({
                productId: id,
                qty
            }));
        await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.add({
            localId: "L-" + Date.now(),
            shopId: SHOP_ID,
            deviceId: DEVICE_ID,
            items,
            status: "PENDING",
            createdAt: new Date().toISOString()
        });
        // 🔴 STEP 2.4 — REFRESH COUNT AFTER SAVE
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
        const bills = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("status").equals("PENDING").toArray();
        if (bills.length === 0) {
            alert("No pending bills to sync");
            return;
        }
        // Build payload for backend
        const payload = {
            shopId: SHOP_ID,
            deviceId: DEVICE_ID,
            bills: bills.map((bill)=>({
                    localId: bill.localId,
                    createdAt: bill.createdAt,
                    items: bill.items.map((i)=>{
                        const product = products.find((p)=>p.id === i.productId);
                        return {
                            productId: i.productId,
                            qty: i.qty,
                            price: product?.price || 0
                        };
                    }),
                    totalAmount: bill.items.reduce((sum, i)=>{
                        const p = products.find((p)=>p.id === i.productId);
                        return p ? sum + p.price * i.qty : sum;
                    }, 0)
                }))
        };
        try {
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
            // Update local bill status safely
            for (const result of data.results){
                if (result.status === "SYNCED" || result.status === "ALREADY_SYNCED") {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].bills.where("localId").equals(result.localId).modify({
                        status: "SYNCED"
                    });
                }
            }
            await loadPendingCount();
            await loadPendingBills();
            await loadSyncedBills();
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$components$2f$NavBar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 291,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                children: "Billing"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 292,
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
                        lineNumber: 295,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 293,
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
                        lineNumber: 302,
                        columnNumber: 9
                    }, this),
                    " ",
                    pendingCount
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 301,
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
                            lineNumber: 308,
                            columnNumber: 11
                        }, this)
                    ]
                }, p.id, true, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 306,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                children: "Cart Summary"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 315,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    "Items: ",
                    totalItems
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 316,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    "Total: ₹",
                    totalAmount
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 319,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                onClick: saveBill,
                disabled: totalItems === 0,
                children: "Save Bill Offline"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 321,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 325,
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
                    lineNumber: 329,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 328,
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
                lineNumber: 335,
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
                    lineNumber: 340,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 339,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                children: "Pending Bills (Read-Only)"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 346,
                columnNumber: 7
            }, this),
            pendingBills.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: "No pending bills"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/billing.tsx",
                lineNumber: 348,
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
                                lineNumber: 371,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 370,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Time: ",
                                new Date(bill.createdAt).toLocaleString()
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 373,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Items: ",
                                itemCount
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 374,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Total: ₹",
                                total
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 375,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                "Status: ",
                                bill.status
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 376,
                            columnNumber: 13
                        }, this)
                    ]
                }, bill.localId, true, {
                    fileName: "[project]/apps/web/pages/billing.tsx",
                    lineNumber: 362,
                    columnNumber: 11
                }, this);
            }),
            showSynced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                        children: "Synced Bills (Read-Only)"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 383,
                        columnNumber: 5
                    }, this),
                    syncedBills.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        children: "No synced bills"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/billing.tsx",
                        lineNumber: 386,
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
                                        lineNumber: 410,
                                        columnNumber: 16
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 410,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Time: ",
                                        new Date(bill.createdAt).toLocaleString()
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 411,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Items: ",
                                        itemCount
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 412,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Total: ₹",
                                        total
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 413,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        "Status: ",
                                        bill.status
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/pages/billing.tsx",
                                    lineNumber: 414,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, bill.localId, true, {
                            fileName: "[project]/apps/web/pages/billing.tsx",
                            lineNumber: 401,
                            columnNumber: 9
                        }, this);
                    })
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/pages/billing.tsx",
        lineNumber: 290,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__c96a9c64._.js.map