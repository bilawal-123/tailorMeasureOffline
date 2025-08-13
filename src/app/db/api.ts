import { db, Customer, Measurement } from "./index";

export const addCustomer = (c: Omit<Customer, "id" | "createdAt">) =>
    db.customers.add({ ...c, createdAt: new Date().toISOString() });

export const listCustomers = () => db.customers.toArray();

export const getCustomerById = (id: number) =>
    db.customers.get(id);

export const updateCustomer = (id: number, patch: Partial<Customer>) =>
    db.customers.update(id, patch);

export const deleteCustomer = (id: number) => db.customers.delete(id);

// Measurements
export const addMeasurement = (m: Omit<Measurement, "id" | "date">) =>
    db.measurements.add({ ...m, date: new Date().toISOString() });

export const listMeasurementsByCustomer = (customerId: number) =>
    db.measurements.where({ customerId }).toArray();
