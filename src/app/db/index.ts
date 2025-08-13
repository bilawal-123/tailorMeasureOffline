// src/db/index.ts
"use client";
import Dexie, { Table } from "dexie";

export type Daman = "Gol" | "Chakor";
export type CollarType = "Gol" | "Chakor";
export type CollarChorai = "1:1/2" | "1:3/4" | "2" | "2:1/4" | "2:1/2" | "2:3/4";
export type CollarStyle = "Simple" | "French";
export type KafStyle = "Gol" | "Chakor";
export type SidePocket = "Double" | "Single" | "None";
export type FrontPocket =
  | "None"
  | "Single"
  | "Double"
  | "single Flop"
  | "Double Flop"
  | "Pocket Design";
export type PanchaStyle =
  | "Simple"
  | "Karachi Hath"
  | "Karahi Machine"
  | "Jali Single"
  | "Jali Double"
  | "Kanta";
export type ShalwarStyle = "Simple" | "Trouser" | "Wal";
export type ShalwarPocket = "No" | "Zip" | "Single" | "Double";

export interface Customer {
  id?: number;
  name: string;
  phone: string;
  cast?: string;
  address?: string;
  notes?: string;
  createdAt: string;
}

export interface Measurement {
  id?: number;
  customerId: number;
  date: string;

  lambai: string;
  bazu: string;
  tera: string;
  kandha: string;
  chati: string;
  kamar: string;
  ghera: string;

  daman: Daman;

  collarType: CollarType;
  collarSize: string;
  collarChorai: "" | CollarChorai;
  collarStyle: "" | CollarStyle;

  kafSize: string;
  kafStyle: "" | KafStyle;
  kafDetail: string;

  sidePocket: SidePocket;
  frontPocket: FrontPocket;
  qameezNotes: string;

  shalwarSize: string;
  pancha: string;
  gheerShalwar: string;
  panchaStyle: PanchaStyle;
  shalwarStyle: ShalwarStyle;
  shalwarPocket: ShalwarPocket;
  shalwarNotes: string;
}

class TailorDB extends Dexie {
  customers!: Table<Customer, number>;
  measurements!: Table<Measurement, number>;

  constructor() {
    super("tailorDB");
    this.version(1).stores({
      customers: "++id, name, phone, createdAt",
      measurements:
        "++id, customerId, date, daman, sidePocket, frontPocket, panchaStyle, shalwarStyle, shalwarPocket",
    });
  }
}

export const db = new TailorDB();

export function addCustomer(c: Omit<Customer, "id" | "createdAt">) {
  return db.customers.add({ ...c, createdAt: new Date().toISOString() });
}
export function listCustomers() {
  return db.customers.toArray();
}
export function updateCustomer(id: number, patch: Partial<Customer>) {
  return db.customers.update(id, patch);
}
export function deleteCustomer(id: number) {
  return db.customers.delete(id);
}
export function addMeasurement(m: Omit<Measurement, "id">) {
  return db.measurements.add(m);
}
export function listMeasurementsByCustomer(customerId: number) {
  return db.measurements.where({ customerId }).toArray();
}
export function deleteMeasurement(id: number) {
  return db.measurements.delete(id);
}
export function getCustomer(id: number) {
  return db.customers.get(id);
}