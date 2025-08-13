module.exports = {

"[project]/src/app/db/index.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// src/db/index.ts
__turbopack_context__.s({
    "addCustomer": ()=>addCustomer,
    "addMeasurement": ()=>addMeasurement,
    "db": ()=>db,
    "deleteCustomer": ()=>deleteCustomer,
    "deleteMeasurement": ()=>deleteMeasurement,
    "getCustomer": ()=>getCustomer,
    "listCustomers": ()=>listCustomers,
    "listMeasurementsByCustomer": ()=>listMeasurementsByCustomer,
    "updateCustomer": ()=>updateCustomer
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dexie$2f$import$2d$wrapper$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dexie/import-wrapper.mjs [app-ssr] (ecmascript)");
"use client";
;
class TailorDB extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dexie$2f$import$2d$wrapper$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"] {
    customers;
    measurements;
    constructor(){
        super("tailorDB");
        this.version(1).stores({
            customers: "++id, name, phone, createdAt",
            measurements: "++id, customerId, date, daman, sidePocket, frontPocket, panchaStyle, shalwarStyle, shalwarPocket"
        });
    }
}
const db = new TailorDB();
function addCustomer(c) {
    return db.customers.add({
        ...c,
        createdAt: new Date().toISOString()
    });
}
function listCustomers() {
    return db.customers.toArray();
}
function updateCustomer(id, patch) {
    return db.customers.update(id, patch);
}
function deleteCustomer(id) {
    return db.customers.delete(id);
}
function addMeasurement(m) {
    return db.measurements.add(m);
}
function listMeasurementsByCustomer(customerId) {
    return db.measurements.where({
        customerId
    }).toArray();
}
function deleteMeasurement(id) {
    return db.measurements.delete(id);
}
function getCustomer(id) {
    return db.customers.get(id);
}
}),
"[project]/src/app/db/backup.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// src/db/backup.ts
__turbopack_context__.s({
    "exportAllToJSON": ()=>exportAllToJSON,
    "importFromJSONFile": ()=>importFromJSONFile
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/index.ts [app-ssr] (ecmascript)");
"use client";
;
function assertClient() {
    if ("TURBOPACK compile-time truthy", 1) {
        throw new Error("Backup can only run in the browser (IndexedDB unavailable).");
    }
}
async function ensureDbReady() {
    assertClient();
    // Open if not open
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].isOpen()) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].open();
    }
    // Sanity-check tables exist
    const hasCustomers = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].tables.some((t)=>t.name === "customers");
    const hasMeasurements = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].tables.some((t)=>t.name === "measurements");
    if (!hasCustomers || !hasMeasurements) {
        // If version() didn’t register stores, this will catch it
        throw new Error("Dexie tables not initialized. Check db.version(...).stores(...) for 'customers' and 'measurements'.");
    }
}
async function exportAllToJSON() {
    await ensureDbReady();
    // Get the actual tables in a safe way
    const customersTable = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].customers ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].table("customers");
    const measurementsTable = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].measurements ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].table("measurements");
    if (!customersTable || !("toArray" in customersTable) || !measurementsTable || !("toArray" in measurementsTable)) {
        throw new Error("Dexie tables are not accessible. Are you importing the client db instance?");
    }
    const [customers, measurements] = await Promise.all([
        customersTable.toArray(),
        measurementsTable.toArray()
    ]);
    const payload = {
        customers,
        measurements,
        exportedAt: new Date().toISOString()
    };
    return new Blob([
        JSON.stringify(payload, null, 2)
    ], {
        type: "application/json;charset=utf-8"
    });
}
async function importFromJSONFile(file) {
    await ensureDbReady();
    const text = await file.text();
    const raw = JSON.parse(text);
    if (!raw || !Array.isArray(raw.customers) || !Array.isArray(raw.measurements)) {
        throw new Error("Invalid backup format");
    }
    // Normalize to satisfy strict Measurement/Customer types (no undefineds)
    const normalizedCustomers = raw.customers.map((c)=>({
            name: c.name ?? "",
            phone: c.phone ?? "",
            cast: c.cast ?? "",
            address: c.address ?? "",
            notes: c.notes ?? "",
            createdAt: c.createdAt ?? new Date().toISOString()
        }));
    const normalizedMeasurements = raw.measurements.map((m)=>({
            customerId: Number(m.customerId ?? 0),
            date: m.date ?? new Date().toISOString(),
            lambai: m.lambai ?? "",
            bazu: m.bazu ?? "",
            tera: m.tera ?? "",
            kandha: m.kandha ?? "",
            chati: m.chati ?? "",
            kamar: m.kamar ?? "",
            ghera: m.ghera ?? "",
            daman: m.daman ?? "Gol",
            collarType: m.collarType ?? "Gol",
            collarSize: m.collarSize ?? "",
            collarChorai: m.collarChorai ?? "",
            collarStyle: m.collarStyle ?? "",
            kafSize: m.kafSize ?? "",
            kafStyle: m.kafStyle ?? "",
            kafDetail: m.kafDetail ?? "",
            sidePocket: m.sidePocket ?? "Double",
            frontPocket: m.frontPocket ?? "None",
            qameezNotes: m.qameezNotes ?? "",
            shalwarSize: m.shalwarSize ?? "",
            pancha: m.pancha ?? "",
            gheerShalwar: m.gheerShalwar ?? "",
            panchaStyle: m.panchaStyle ?? "Simple",
            shalwarStyle: m.shalwarStyle ?? "Simple",
            shalwarPocket: m.shalwarPocket ?? "No",
            shalwarNotes: m.shalwarNotes ?? ""
        }));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].transaction("rw", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].customers, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].measurements, async ()=>{
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].customers.clear();
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].measurements.clear();
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].customers.bulkAdd(normalizedCustomers);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"].measurements.bulkAdd(normalizedMeasurements);
    });
}
}),
"[project]/src/app/backup/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// src/app/backup/page.tsx
__turbopack_context__.s({
    "default": ()=>BackupPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/backup.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function BackupPage() {
    const fileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const handleExport = async ()=>{
        try {
            setBusy("export");
            setMessage("");
            const blob = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exportAllToJSON"])();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `tailor-backup-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            setMessage("Backup exported successfully.");
        } catch (e) {
            console.error(e);
            setMessage("Export failed. Please try again.");
        } finally{
            setBusy(null);
        }
    };
    const handleImportClick = ()=>fileRef.current?.click();
    const handleImportFile = async (e)=>{
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            setBusy("import");
            setMessage("");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["importFromJSONFile"])(file);
            setMessage("Backup imported successfully. Reloading…");
            setTimeout(()=>window.location.reload(), 600);
        } catch (err) {
            console.error(err);
            setMessage("Import failed. Make sure the file is a valid backup JSON.");
            setBusy(null);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "p-6 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold",
                children: "Backup"
            }, void 0, false, {
                fileName: "[project]/src/app/backup/page.tsx",
                lineNumber: 53,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "grid md:grid-cols-2 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleExport,
                        disabled: busy === "export",
                        className: "group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition   bg-gradient-to-br from-green-500 to-green-600 text-white focus:outline-none   focus:ring-4 focus:ring-green-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg bg-white/20 p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaDownload"], {
                                            className: "h-8 w-8"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/backup/page.tsx",
                                            lineNumber: 66,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/backup/page.tsx",
                                        lineNumber: 65,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xl font-semibold",
                                                children: "Export backup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 69,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-white/90 text-sm",
                                                children: "Download all customers & measurements as JSON."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 70,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/backup/page.tsx",
                                        lineNumber: 68,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/backup/page.tsx",
                                lineNumber: 64,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-6 bottom-6 text-sm opacity-90",
                                children: busy === "export" ? "Preparing…" : "Click to download"
                            }, void 0, false, {
                                fileName: "[project]/src/app/backup/page.tsx",
                                lineNumber: 75,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/backup/page.tsx",
                        lineNumber: 56,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleImportClick,
                        disabled: busy === "import",
                        className: "group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition   bg-gradient-to-br from-blue-500 to-blue-600 text-white focus:outline-none   focus:ring-4 focus:ring-blue-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg bg-white/20 p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaUpload"], {
                                            className: "h-8 w-8"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/backup/page.tsx",
                                            lineNumber: 90,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/backup/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xl font-semibold",
                                                children: "Import backup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 93,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-white/90 text-sm",
                                                children: "Restore from a previously exported JSON backup."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 94,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/backup/page.tsx",
                                        lineNumber: 92,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/backup/page.tsx",
                                lineNumber: 88,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-6 bottom-6 text-sm opacity-90",
                                children: busy === "import" ? "Importing…" : "Choose a file"
                            }, void 0, false, {
                                fileName: "[project]/src/app/backup/page.tsx",
                                lineNumber: 99,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/backup/page.tsx",
                        lineNumber: 80,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/backup/page.tsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ref: fileRef,
                type: "file",
                accept: "application/json",
                className: "hidden",
                onChange: handleImportFile
            }, void 0, false, {
                fileName: "[project]/src/app/backup/page.tsx",
                lineNumber: 105,
                columnNumber: 13
            }, this),
            message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-md border px-4 py-3 text-sm",
                children: message
            }, void 0, false, {
                fileName: "[project]/src/app/backup/page.tsx",
                lineNumber: 114,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/backup/page.tsx",
        lineNumber: 52,
        columnNumber: 9
    }, this);
}
}),

};

//# sourceMappingURL=src_app_af60577e._.js.map