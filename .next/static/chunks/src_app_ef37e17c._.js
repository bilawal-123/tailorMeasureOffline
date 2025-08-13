(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/app/db/index.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dexie$2f$import$2d$wrapper$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dexie/import-wrapper.mjs [app-client] (ecmascript)");
"use client";
;
;
class TailorDB extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dexie$2f$import$2d$wrapper$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] {
    constructor(){
        super("tailorDB"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "customers", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "measurements", void 0);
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/db/backup.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
// src/db/backup.ts
__turbopack_context__.s({
    "exportAllToJSON": ()=>exportAllToJSON,
    "importFromJSONFile": ()=>importFromJSONFile
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/index.ts [app-client] (ecmascript)");
"use client";
;
function assertClient() {
    if ("object" === "undefined" || typeof indexedDB === "undefined") {
        throw new Error("Backup can only run in the browser (IndexedDB unavailable).");
    }
}
async function ensureDbReady() {
    assertClient();
    // Open if not open
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].isOpen()) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].open();
    }
    // Sanity-check tables exist
    const hasCustomers = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].tables.some((t)=>t.name === "customers");
    const hasMeasurements = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].tables.some((t)=>t.name === "measurements");
    if (!hasCustomers || !hasMeasurements) {
        // If version() didn’t register stores, this will catch it
        throw new Error("Dexie tables not initialized. Check db.version(...).stores(...) for 'customers' and 'measurements'.");
    }
}
async function exportAllToJSON() {
    await ensureDbReady();
    var _db_customers;
    // Get the actual tables in a safe way
    const customersTable = (_db_customers = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].customers) !== null && _db_customers !== void 0 ? _db_customers : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].table("customers");
    var _db_measurements;
    const measurementsTable = (_db_measurements = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].measurements) !== null && _db_measurements !== void 0 ? _db_measurements : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].table("measurements");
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
    const normalizedCustomers = raw.customers.map((c)=>{
        var _c_name, _c_phone, _c_cast, _c_address, _c_notes, _c_createdAt;
        return {
            name: (_c_name = c.name) !== null && _c_name !== void 0 ? _c_name : "",
            phone: (_c_phone = c.phone) !== null && _c_phone !== void 0 ? _c_phone : "",
            cast: (_c_cast = c.cast) !== null && _c_cast !== void 0 ? _c_cast : "",
            address: (_c_address = c.address) !== null && _c_address !== void 0 ? _c_address : "",
            notes: (_c_notes = c.notes) !== null && _c_notes !== void 0 ? _c_notes : "",
            createdAt: (_c_createdAt = c.createdAt) !== null && _c_createdAt !== void 0 ? _c_createdAt : new Date().toISOString()
        };
    });
    const normalizedMeasurements = raw.measurements.map((m)=>{
        var _m_customerId, _m_date, _m_lambai, _m_bazu, _m_tera, _m_kandha, _m_chati, _m_kamar, _m_ghera, _m_daman, _m_collarType, _m_collarSize, _m_collarChorai, _m_collarStyle, _m_kafSize, _m_kafStyle, _m_kafDetail, _m_sidePocket, _m_frontPocket, _m_qameezNotes, _m_shalwarSize, _m_pancha, _m_gheerShalwar, _m_panchaStyle, _m_shalwarStyle, _m_shalwarPocket, _m_shalwarNotes;
        return {
            customerId: Number((_m_customerId = m.customerId) !== null && _m_customerId !== void 0 ? _m_customerId : 0),
            date: (_m_date = m.date) !== null && _m_date !== void 0 ? _m_date : new Date().toISOString(),
            lambai: (_m_lambai = m.lambai) !== null && _m_lambai !== void 0 ? _m_lambai : "",
            bazu: (_m_bazu = m.bazu) !== null && _m_bazu !== void 0 ? _m_bazu : "",
            tera: (_m_tera = m.tera) !== null && _m_tera !== void 0 ? _m_tera : "",
            kandha: (_m_kandha = m.kandha) !== null && _m_kandha !== void 0 ? _m_kandha : "",
            chati: (_m_chati = m.chati) !== null && _m_chati !== void 0 ? _m_chati : "",
            kamar: (_m_kamar = m.kamar) !== null && _m_kamar !== void 0 ? _m_kamar : "",
            ghera: (_m_ghera = m.ghera) !== null && _m_ghera !== void 0 ? _m_ghera : "",
            daman: (_m_daman = m.daman) !== null && _m_daman !== void 0 ? _m_daman : "Gol",
            collarType: (_m_collarType = m.collarType) !== null && _m_collarType !== void 0 ? _m_collarType : "Gol",
            collarSize: (_m_collarSize = m.collarSize) !== null && _m_collarSize !== void 0 ? _m_collarSize : "",
            collarChorai: (_m_collarChorai = m.collarChorai) !== null && _m_collarChorai !== void 0 ? _m_collarChorai : "",
            collarStyle: (_m_collarStyle = m.collarStyle) !== null && _m_collarStyle !== void 0 ? _m_collarStyle : "",
            kafSize: (_m_kafSize = m.kafSize) !== null && _m_kafSize !== void 0 ? _m_kafSize : "",
            kafStyle: (_m_kafStyle = m.kafStyle) !== null && _m_kafStyle !== void 0 ? _m_kafStyle : "",
            kafDetail: (_m_kafDetail = m.kafDetail) !== null && _m_kafDetail !== void 0 ? _m_kafDetail : "",
            sidePocket: (_m_sidePocket = m.sidePocket) !== null && _m_sidePocket !== void 0 ? _m_sidePocket : "Double",
            frontPocket: (_m_frontPocket = m.frontPocket) !== null && _m_frontPocket !== void 0 ? _m_frontPocket : "None",
            qameezNotes: (_m_qameezNotes = m.qameezNotes) !== null && _m_qameezNotes !== void 0 ? _m_qameezNotes : "",
            shalwarSize: (_m_shalwarSize = m.shalwarSize) !== null && _m_shalwarSize !== void 0 ? _m_shalwarSize : "",
            pancha: (_m_pancha = m.pancha) !== null && _m_pancha !== void 0 ? _m_pancha : "",
            gheerShalwar: (_m_gheerShalwar = m.gheerShalwar) !== null && _m_gheerShalwar !== void 0 ? _m_gheerShalwar : "",
            panchaStyle: (_m_panchaStyle = m.panchaStyle) !== null && _m_panchaStyle !== void 0 ? _m_panchaStyle : "Simple",
            shalwarStyle: (_m_shalwarStyle = m.shalwarStyle) !== null && _m_shalwarStyle !== void 0 ? _m_shalwarStyle : "Simple",
            shalwarPocket: (_m_shalwarPocket = m.shalwarPocket) !== null && _m_shalwarPocket !== void 0 ? _m_shalwarPocket : "No",
            shalwarNotes: (_m_shalwarNotes = m.shalwarNotes) !== null && _m_shalwarNotes !== void 0 ? _m_shalwarNotes : ""
        };
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].transaction("rw", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].customers, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].measurements, async ()=>{
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].customers.clear();
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].measurements.clear();
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].customers.bulkAdd(normalizedCustomers);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].measurements.bulkAdd(normalizedMeasurements);
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/backup/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
// src/app/backup/page.tsx
__turbopack_context__.s({
    "default": ()=>BackupPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/backup.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function BackupPage() {
    _s();
    const fileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const handleExport = async ()=>{
        try {
            setBusy("export");
            setMessage("");
            const blob = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportAllToJSON"])();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "tailor-backup-".concat(new Date().toISOString().slice(0, 10), ".json");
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
    const handleImportClick = ()=>{
        var _fileRef_current;
        return (_fileRef_current = fileRef.current) === null || _fileRef_current === void 0 ? void 0 : _fileRef_current.click();
    };
    const handleImportFile = async (e)=>{
        var _e_target_files;
        const file = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
        if (!file) return;
        try {
            setBusy("import");
            setMessage("");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["importFromJSONFile"])(file);
            setMessage("Backup imported successfully. Reloading…");
            setTimeout(()=>window.location.reload(), 600);
        } catch (err) {
            console.error(err);
            setMessage("Import failed. Make sure the file is a valid backup JSON.");
            setBusy(null);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "p-6 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold",
                children: "Backup"
            }, void 0, false, {
                fileName: "[project]/src/app/backup/page.tsx",
                lineNumber: 53,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "grid md:grid-cols-2 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleExport,
                        disabled: busy === "export",
                        className: "group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition   bg-gradient-to-br from-green-500 to-green-600 text-white focus:outline-none   focus:ring-4 focus:ring-green-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg bg-white/20 p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaDownload"], {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xl font-semibold",
                                                children: "Export backup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 69,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleImportClick,
                        disabled: busy === "import",
                        className: "group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition   bg-gradient-to-br from-blue-500 to-blue-600 text-white focus:outline-none   focus:ring-4 focus:ring-blue-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg bg-white/20 p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaUpload"], {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xl font-semibold",
                                                children: "Import backup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/backup/page.tsx",
                                                lineNumber: 93,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
            message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
_s(BackupPage, "lIK8kWcgUaLIxIA0mkpEhL/dsoA=");
_c = BackupPage;
var _c;
__turbopack_context__.k.register(_c, "BackupPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_app_ef37e17c._.js.map