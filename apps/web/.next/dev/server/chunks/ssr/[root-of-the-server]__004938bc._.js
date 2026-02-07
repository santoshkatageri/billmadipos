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
"[project]/apps/web/pages/purchase.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>PurchasePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/db.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function PurchasePage() {
    const SHOP_ID = "SHOP1";
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [supplierName, setSupplierName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [invoiceNo, setInvoiceNo] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [isOnline, setIsOnline] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [pendingCount, setPendingCount] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    // productId -> { qty, cost }
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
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
        return ()=>{
            window.removeEventListener("online", online);
            window.removeEventListener("offline", offline);
        };
    }, []);
    async function loadProducts() {
        const data = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.toArray();
        setProducts(data);
    }
    async function loadPendingCount() {
        const count = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchases.where("status").equals("PENDING").count();
        setPendingCount(count);
    }
    function updateItem(productId, field, value) {
        setItems((prev)=>({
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
        const purchaseItems = Object.entries(items).filter(([_, v])=>v.qty > 0).map(([productId, v])=>({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchases.add({
            localId: purchaseLocalId,
            shopId: SHOP_ID,
            supplierName,
            invoiceNo,
            status: "PENDING",
            createdAt: new Date().toISOString()
        });
        // 2️⃣ Save purchase items
        for (const item of purchaseItems){
            await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchaseItems.add({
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
        const count = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchases.where("status").equals("PENDING").count();
        setPendingCount(count);
    }
    async function syncPurchases() {
        if (!isOnline) {
            alert("You are offline");
            return;
        }
        const purchases = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchases.where("status").equals("PENDING").toArray();
        if (purchases.length === 0) {
            alert("No pending purchases to sync");
            return;
        }
        const payload = {
            purchases: await Promise.all(purchases.map(async (p)=>{
                const items = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchaseItems.where("purchaseLocalId").equals(p.localId).toArray();
                return {
                    localId: p.localId,
                    shopId: p.shopId,
                    supplierName: p.supplierName,
                    invoiceNo: p.invoiceNo,
                    createdAt: p.createdAt,
                    items: await Promise.all(items.map(async (i)=>{
                        const product = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.get(i.productId);
                        return {
                            sku: product?.sku,
                            qty: i.qty,
                            costPrice: i.costPrice
                        };
                    }))
                };
            }))
        };
        const res = await fetch("http://localhost:4000/api/sync-purchases", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        if (!res.ok) {
            alert("Purchase sync failed");
            return;
        }
        const data = await res.json();
        // 🔥 UPDATE LOCAL STOCK FROM BACKEND
        if (Array.isArray(data.products)) {
            for (const p of data.products){
                await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].products.update(p.id, {
                    currentStock: p.current_stock
                });
            }
        }
        for (const r of data.results){
            if (r.status === "SYNCED" || r.status === "ALREADY_SYNCED") {
                await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$db$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["db"].purchases.where("localId").equals(r.localId).modify({
                    status: "SYNCED"
                });
            }
        }
        await loadPendingCount();
        await loadPendingPurchaseCount();
        alert("Purchases synced successfully");
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        style: {
            padding: 20
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                children: "Purchase Entry"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: "← Back to Home"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: 15
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                    children: [
                        "Supplier Name:",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                            style: {
                                marginLeft: 10
                            },
                            value: supplierName,
                            onChange: (e)=>setSupplierName(e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/pages/purchase.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/pages/purchase.tsx",
                    lineNumber: 222,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 221,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: 10
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                    children: [
                        "Invoice No:",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                            style: {
                                marginLeft: 10
                            },
                            value: invoiceNo,
                            onChange: (e)=>setInvoiceNo(e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/pages/purchase.tsx",
                            lineNumber: 235,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/pages/purchase.tsx",
                    lineNumber: 233,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                children: "Products"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            products.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                children: "No products found"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 247,
                columnNumber: 33
            }, this),
            products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: 12
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                            children: [
                                p.name,
                                " (",
                                p.sku,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/purchase.tsx",
                            lineNumber: 251,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            style: {
                                marginTop: 5
                            },
                            children: [
                                "Qty:",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                    type: "number",
                                    min: 0,
                                    value: items[p.id]?.qty || "",
                                    onChange: (e)=>updateItem(p.id, "qty", Number(e.target.value)),
                                    style: {
                                        width: 80,
                                        marginLeft: 5
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/pages/purchase.tsx",
                                    lineNumber: 257,
                                    columnNumber: 13
                                }, this),
                                "Cost:",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                    type: "number",
                                    min: 0,
                                    value: items[p.id]?.cost || "",
                                    onChange: (e)=>updateItem(p.id, "cost", Number(e.target.value)),
                                    style: {
                                        width: 100,
                                        marginLeft: 10
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/pages/purchase.tsx",
                                    lineNumber: 268,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/pages/purchase.tsx",
                            lineNumber: 255,
                            columnNumber: 11
                        }, this)
                    ]
                }, p.id, true, {
                    fileName: "[project]/apps/web/pages/purchase.tsx",
                    lineNumber: 250,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 281,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                onClick: savePurchase,
                children: "Save Purchase Offline"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 283,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 287,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: 10
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                        children: "Pending purchases:"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/pages/purchase.tsx",
                        lineNumber: 290,
                        columnNumber: 3
                    }, this),
                    " ",
                    pendingCount
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 289,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                onClick: syncPurchases,
                disabled: !isOnline || pendingCount === 0,
                style: {
                    marginTop: 8
                },
                children: "Sync Purchases"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 293,
                columnNumber: 1
            }, this),
            !isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                style: {
                    color: "gray"
                },
                children: "You are offline. Sync disabled."
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 302,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                style: {
                    color: "gray",
                    marginTop: 10
                },
                children: "Stock will update only after syncing purchase"
            }, void 0, false, {
                fileName: "[project]/apps/web/pages/purchase.tsx",
                lineNumber: 307,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/pages/purchase.tsx",
        lineNumber: 216,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__004938bc._.js.map