// src/db/backup.ts
"use client";

import { db } from "./index";
import type { Customer, Measurement } from "./index";

type Backup = {
    customers: Customer[];
    measurements: Measurement[];
    exportedAt: string;
};

function assertClient() {
    if (typeof window === "undefined" || typeof indexedDB === "undefined") {
        throw new Error("Backup can only run in the browser (IndexedDB unavailable).");
    }
}

async function ensureDbReady() {
    assertClient();
    // Open if not open
    if (!db.isOpen()) {
        await db.open();
    }
    // Sanity-check tables exist
    const hasCustomers = db.tables.some((t) => t.name === "customers");
    const hasMeasurements = db.tables.some((t) => t.name === "measurements");
    if (!hasCustomers || !hasMeasurements) {
        // If version() didn’t register stores, this will catch it
        throw new Error("Dexie tables not initialized. Check db.version(...).stores(...) for 'customers' and 'measurements'.");
    }
}

export async function exportAllToJSON(): Promise<Blob> {
    await ensureDbReady();

    // Get the actual tables in a safe way
    const customersTable = db.customers ?? db.table("customers");
    const measurementsTable = db.measurements ?? db.table("measurements");

    if (!customersTable || !("toArray" in customersTable) || !measurementsTable || !("toArray" in measurementsTable)) {
        throw new Error("Dexie tables are not accessible. Are you importing the client db instance?");
    }

    const [customers, measurements] = await Promise.all([
        customersTable.toArray(),
        measurementsTable.toArray(),
    ]);

    const payload: Backup = {
        customers,
        measurements,
        exportedAt: new Date().toISOString(),
    };

    return new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json;charset=utf-8",
    });
}

export async function importFromJSONFile(file: File): Promise<void> {
    await ensureDbReady();

    const text = await file.text();
    const raw = JSON.parse(text) as Partial<Backup>;

    if (!raw || !Array.isArray(raw.customers) || !Array.isArray(raw.measurements)) {
        throw new Error("Invalid backup format");
    }

    // Normalize to satisfy strict Measurement/Customer types (no undefineds)
    const normalizedCustomers: Omit<Customer, "id">[] = raw.customers.map((c: Partial<Customer>) => ({
        name: c.name ?? "",
        phone: c.phone ?? "",
        cast: c.cast ?? "",
        address: c.address ?? "",
        notes: c.notes ?? "",
        createdAt: c.createdAt ?? new Date().toISOString(),
    }));

    const normalizedMeasurements: Omit<Measurement, "id">[] = raw.measurements.map((m: Partial<Measurement>) => ({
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
        shalwarNotes: m.shalwarNotes ?? "",
    }));

    await db.transaction("rw", db.customers, db.measurements, async () => {
        await db.customers.clear();
        await db.measurements.clear();
        await db.customers.bulkAdd(normalizedCustomers);
        await db.measurements.bulkAdd(normalizedMeasurements);
    });
}
