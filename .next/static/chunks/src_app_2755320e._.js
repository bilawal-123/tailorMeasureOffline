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
"[project]/src/app/components/customerForm.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": ()=>CustomerWithMeasurementForm
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@hookform/resolvers/zod/dist/zod.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/* ---------- Select options ---------- */ const DAMAN = [
    "Gol",
    "Chakor"
];
const COLLAR_TYPE = [
    "Gol",
    "Chakor"
];
const COLLAR_CHORAI = [
    "1:1/2",
    "1:3/4",
    "2",
    "2:1/4",
    "2:1/2",
    "2:3/4"
];
const COLLAR_STYLE = [
    "Simple",
    "French"
];
const KAF_STYLE = [
    "Gol",
    "Chakor"
];
const SIDE_POCKET = [
    "Double",
    "Single",
    "None"
];
const FRONT_POCKET = [
    "None",
    "Single",
    "Double",
    "single Flop",
    "Double Flop",
    "Pocket Design"
];
const PANCHA_STYLE = [
    "Simple",
    "Karachi Hath",
    "Karahi Machine",
    "Jali Single",
    "Jali Double",
    "Kanta"
];
const SHALWAR_STYLE = [
    "Simple",
    "Trouser",
    "Wal"
];
const SHALWAR_POCKET = [
    "No",
    "Zip",
    "Single",
    "Double"
];
/* ---------- Defaults ---------- */ const DEFAULTS = {
    daman: "Gol",
    sidePocket: "Double",
    frontPocket: "None",
    panchaStyle: "Simple",
    shalwarStyle: "Simple",
    shalwarPocket: "No"
};
/* ---------- Zod schema ---------- */ const Schema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    // Personal
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2, "Required"),
    cast: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default(()=>new Date().toISOString()),
    // Qameez
    lambai: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    bazu: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    tera: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    kandha: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    chati: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    kamar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    ghera: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    daman: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(DAMAN).default(DEFAULTS.daman),
    collarType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(COLLAR_TYPE),
    collarSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    collarChorai: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(COLLAR_CHORAI).optional(),
    collarStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(COLLAR_STYLE).optional(),
    kafSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    kafStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(KAF_STYLE).optional(),
    kafDetail: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    sidePocket: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(SIDE_POCKET).default(DEFAULTS.sidePocket),
    frontPocket: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(FRONT_POCKET).default(DEFAULTS.frontPocket),
    qameezNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    // Shalwar
    shalwarSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    pancha: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Required"),
    gheerShalwar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    panchaStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(PANCHA_STYLE).default(DEFAULTS.panchaStyle),
    shalwarStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(SHALWAR_STYLE).default(DEFAULTS.shalwarStyle),
    shalwarPocket: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(SHALWAR_POCKET).default(DEFAULTS.shalwarPocket),
    shalwarNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
/* Provide concrete default values so fields aren't undefined at runtime */ const DEFAULT_FORM_VALUES = {
    name: "",
    cast: "",
    phone: "",
    notes: "",
    date: new Date().toISOString(),
    lambai: "",
    bazu: "",
    tera: "",
    kandha: "",
    chati: "",
    kamar: "",
    ghera: "",
    daman: DEFAULTS.daman,
    collarType: "Gol",
    collarSize: "",
    collarChorai: undefined,
    collarStyle: undefined,
    kafSize: "",
    kafStyle: undefined,
    kafDetail: "",
    sidePocket: DEFAULTS.sidePocket,
    frontPocket: DEFAULTS.frontPocket,
    qameezNotes: "",
    shalwarSize: "",
    pancha: "",
    gheerShalwar: "",
    panchaStyle: DEFAULTS.panchaStyle,
    shalwarStyle: DEFAULTS.shalwarStyle,
    shalwarPocket: DEFAULTS.shalwarPocket,
    shalwarNotes: ""
};
function CustomerWithMeasurementForm(param) {
    let { onCreated } = param;
    var _errors_name, _errors_phone, _errors_lambai, _errors_bazu, _errors_tera, _errors_kandha, _errors_chati, _errors_ghera, _errors_kafSize, _errors_shalwarSize, _errors_pancha;
    _s();
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"])({
        resolver: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zodResolver"])(Schema),
        defaultValues: DEFAULT_FORM_VALUES
    });
    const onSubmit = async (v)=>{
        var _v_cast, _v_notes;
        const customerId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addCustomer"])({
            name: v.name,
            phone: v.phone,
            cast: (_v_cast = v.cast) !== null && _v_cast !== void 0 ? _v_cast : "",
            notes: (_v_notes = v.notes) !== null && _v_notes !== void 0 ? _v_notes : ""
        });
        var _v_date, _v_kamar, _v_daman, _v_collarSize, _v_collarChorai, _v_collarStyle, _v_kafStyle, _v_kafDetail, _v_sidePocket, _v_frontPocket, _v_qameezNotes, _v_gheerShalwar, _v_panchaStyle, _v_shalwarStyle, _v_shalwarPocket, _v_shalwarNotes;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addMeasurement"])({
            customerId: Number(customerId),
            date: (_v_date = v.date) !== null && _v_date !== void 0 ? _v_date : new Date().toISOString(),
            lambai: v.lambai,
            bazu: v.bazu,
            tera: v.tera,
            kandha: v.kandha,
            chati: v.chati,
            kamar: (_v_kamar = v.kamar) !== null && _v_kamar !== void 0 ? _v_kamar : "",
            ghera: v.ghera,
            daman: (_v_daman = v.daman) !== null && _v_daman !== void 0 ? _v_daman : DEFAULTS.daman,
            collarType: v.collarType,
            collarSize: (_v_collarSize = v.collarSize) !== null && _v_collarSize !== void 0 ? _v_collarSize : "",
            collarChorai: (_v_collarChorai = v.collarChorai) !== null && _v_collarChorai !== void 0 ? _v_collarChorai : "",
            collarStyle: (_v_collarStyle = v.collarStyle) !== null && _v_collarStyle !== void 0 ? _v_collarStyle : "",
            kafSize: v.kafSize,
            kafStyle: (_v_kafStyle = v.kafStyle) !== null && _v_kafStyle !== void 0 ? _v_kafStyle : "",
            kafDetail: (_v_kafDetail = v.kafDetail) !== null && _v_kafDetail !== void 0 ? _v_kafDetail : "",
            sidePocket: (_v_sidePocket = v.sidePocket) !== null && _v_sidePocket !== void 0 ? _v_sidePocket : DEFAULTS.sidePocket,
            frontPocket: (_v_frontPocket = v.frontPocket) !== null && _v_frontPocket !== void 0 ? _v_frontPocket : DEFAULTS.frontPocket,
            qameezNotes: (_v_qameezNotes = v.qameezNotes) !== null && _v_qameezNotes !== void 0 ? _v_qameezNotes : "",
            shalwarSize: v.shalwarSize,
            pancha: v.pancha,
            gheerShalwar: (_v_gheerShalwar = v.gheerShalwar) !== null && _v_gheerShalwar !== void 0 ? _v_gheerShalwar : "",
            panchaStyle: (_v_panchaStyle = v.panchaStyle) !== null && _v_panchaStyle !== void 0 ? _v_panchaStyle : DEFAULTS.panchaStyle,
            shalwarStyle: (_v_shalwarStyle = v.shalwarStyle) !== null && _v_shalwarStyle !== void 0 ? _v_shalwarStyle : DEFAULTS.shalwarStyle,
            shalwarPocket: (_v_shalwarPocket = v.shalwarPocket) !== null && _v_shalwarPocket !== void 0 ? _v_shalwarPocket : DEFAULTS.shalwarPocket,
            shalwarNotes: (_v_shalwarNotes = v.shalwarNotes) !== null && _v_shalwarNotes !== void 0 ? _v_shalwarNotes : ""
        });
        reset(DEFAULT_FORM_VALUES);
        onCreated === null || onCreated === void 0 ? void 0 : onCreated();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit(onSubmit),
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border rounded p-4 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-semibold text-lg",
                        children: "Customer Personal Details"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 213,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "name",
                                label: "Customer Name *",
                                register: register,
                                error: (_errors_name = errors.name) === null || _errors_name === void 0 ? void 0 : _errors_name.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 215,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "phone",
                                label: "Customer Phone *",
                                register: register,
                                error: (_errors_phone = errors.phone) === null || _errors_phone === void 0 ? void 0 : _errors_phone.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 216,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "cast",
                                label: "Cast",
                                register: register
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 217,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 214,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        className: "textarea w-full",
                        placeholder: "Notes",
                        ...register("notes")
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 219,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 212,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border rounded p-4 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-semibold text-lg",
                        children: "Qameez Details"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 224,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-3 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "lambai",
                                label: "Lambai *",
                                register: register,
                                error: (_errors_lambai = errors.lambai) === null || _errors_lambai === void 0 ? void 0 : _errors_lambai.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 226,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "bazu",
                                label: "Bazu *",
                                register: register,
                                error: (_errors_bazu = errors.bazu) === null || _errors_bazu === void 0 ? void 0 : _errors_bazu.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 227,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "tera",
                                label: "Tera *",
                                register: register,
                                error: (_errors_tera = errors.tera) === null || _errors_tera === void 0 ? void 0 : _errors_tera.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 228,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "kandha",
                                label: "Kandha *",
                                register: register,
                                error: (_errors_kandha = errors.kandha) === null || _errors_kandha === void 0 ? void 0 : _errors_kandha.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 229,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "chati",
                                label: "Chati *",
                                register: register,
                                error: (_errors_chati = errors.chati) === null || _errors_chati === void 0 ? void 0 : _errors_chati.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 230,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "kamar",
                                label: "Kamar",
                                register: register
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 231,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "ghera",
                                label: "Ghera *",
                                register: register,
                                error: (_errors_ghera = errors.ghera) === null || _errors_ghera === void 0 ? void 0 : _errors_ghera.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 232,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "daman",
                                label: "Daman *",
                                register: register,
                                options: DAMAN
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 234,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "collarType",
                                label: "Collar Type",
                                register: register,
                                options: COLLAR_TYPE
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 235,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "collarSize",
                                label: "Collar Size",
                                register: register
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 236,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "collarChorai",
                                label: "Collar Chorai",
                                register: register,
                                options: [
                                    "",
                                    ...COLLAR_CHORAI
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 237,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "collarStyle",
                                label: "Collar Style",
                                register: register,
                                options: [
                                    "",
                                    ...COLLAR_STYLE
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 238,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "kafSize",
                                label: "Kaf Size *",
                                register: register,
                                error: (_errors_kafSize = errors.kafSize) === null || _errors_kafSize === void 0 ? void 0 : _errors_kafSize.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 240,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "kafStyle",
                                label: "Kaf Style",
                                register: register,
                                options: [
                                    "",
                                    ...KAF_STYLE
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 241,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "kafDetail",
                                label: "Kaf Detail",
                                register: register
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 242,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "sidePocket",
                                label: "Side Pocket *",
                                register: register,
                                options: SIDE_POCKET
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 244,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "frontPocket",
                                label: "Front Pocket *",
                                register: register,
                                options: FRONT_POCKET
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 245,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 225,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        className: "textarea w-full",
                        placeholder: "Qameez Notes",
                        ...register("qameezNotes")
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 247,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 223,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border rounded p-4 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-semibold text-lg",
                        children: "Shalwar Details"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 252,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-3 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "shalwarSize",
                                label: "Shalwar Size *",
                                register: register,
                                error: (_errors_shalwarSize = errors.shalwarSize) === null || _errors_shalwarSize === void 0 ? void 0 : _errors_shalwarSize.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 254,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "pancha",
                                label: "Pancha *",
                                register: register,
                                error: (_errors_pancha = errors.pancha) === null || _errors_pancha === void 0 ? void 0 : _errors_pancha.message
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 255,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                name: "gheerShalwar",
                                label: "Gheer",
                                register: register
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 256,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "panchaStyle",
                                label: "Pancha Style *",
                                register: register,
                                options: PANCHA_STYLE
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 257,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "shalwarStyle",
                                label: "Shalwar Style *",
                                register: register,
                                options: SHALWAR_STYLE
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 258,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                name: "shalwarPocket",
                                label: "Shalwar Pocket *",
                                register: register,
                                options: SHALWAR_POCKET
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/customerForm.tsx",
                                lineNumber: 259,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 253,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        className: "textarea w-full",
                        placeholder: "Shalwar Notes",
                        ...register("shalwarNotes")
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 261,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 251,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "btn",
                disabled: isSubmitting,
                children: isSubmitting ? "Saving..." : "Save Customer + Measurement"
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 264,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/customerForm.tsx",
        lineNumber: 210,
        columnNumber: 9
    }, this);
}
_s(CustomerWithMeasurementForm, "mv4pL0Nq9m6ZHLMLVv+lYrlu4Ns=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"]
    ];
});
_c = CustomerWithMeasurementForm;
/* ---------- Helpers (typed, no any) ---------- */ function Field(param) {
    let { name, label, register, error } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm mb-1",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 285,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                className: "input w-full",
                ...register(name)
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 286,
                columnNumber: 13
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-red-500 text-sm",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 287,
                columnNumber: 23
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/customerForm.tsx",
        lineNumber: 284,
        columnNumber: 9
    }, this);
}
_c1 = Field;
function Select(param) {
    let { name, label, register, options } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm mb-1",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 305,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                className: "input w-full",
                ...register(name),
                children: options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: o,
                        children: o === "" ? "—" : o
                    }, o, false, {
                        fileName: "[project]/src/app/components/customerForm.tsx",
                        lineNumber: 308,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/components/customerForm.tsx",
                lineNumber: 306,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/customerForm.tsx",
        lineNumber: 304,
        columnNumber: 9
    }, this);
}
_c2 = Select;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "CustomerWithMeasurementForm");
__turbopack_context__.k.register(_c1, "Field");
__turbopack_context__.k.register(_c2, "Select");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/customers/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": ()=>CustomersPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// import CustomerWithMeasurementForm from "../components/CustomerWithMeasurementForm";
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/db/backup.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$customerForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/customerForm.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function CustomersPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "p-6 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold",
                children: "Add Customer"
            }, void 0, false, {
                fileName: "[project]/src/app/customers/page.tsx",
                lineNumber: 11,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn",
                        onClick: async ()=>{
                            const blob = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportAllToJSON"])();
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = "tailor-backup-".concat(new Date().toISOString().slice(0, 10), ".json");
                            a.click();
                            URL.revokeObjectURL(url);
                        },
                        children: "Export backup"
                    }, void 0, false, {
                        fileName: "[project]/src/app/customers/page.tsx",
                        lineNumber: 14,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "btn cursor-pointer",
                        children: [
                            "Import backup",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "file",
                                accept: "application/json",
                                className: "hidden",
                                onChange: async (e)=>{
                                    var _e_target_files;
                                    const file = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
                                    if (!file) return;
                                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$db$2f$backup$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["importFromJSONFile"])(file);
                                    window.location.reload();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/customers/page.tsx",
                                lineNumber: 31,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/customers/page.tsx",
                        lineNumber: 29,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/viewCustomers",
                        className: "btn",
                        children: "View All Customers"
                    }, void 0, false, {
                        fileName: "[project]/src/app/customers/page.tsx",
                        lineNumber: 44,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/customers/page.tsx",
                lineNumber: 13,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border rounded p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$customerForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    onCreated: ()=>window.location.reload()
                }, void 0, false, {
                    fileName: "[project]/src/app/customers/page.tsx",
                    lineNumber: 48,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/customers/page.tsx",
                lineNumber: 47,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/customers/page.tsx",
        lineNumber: 10,
        columnNumber: 9
    }, this);
}
_c = CustomersPage;
var _c;
__turbopack_context__.k.register(_c, "CustomersPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_app_2755320e._.js.map