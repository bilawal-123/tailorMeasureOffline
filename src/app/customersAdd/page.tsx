"use client";

// import CustomerWithMeasurementForm from "../components/CustomerWithMeasurementForm";
import { exportAllToJSON, importFromJSONFile } from "../db/backup";
import Link from "next/link";
import CustomerWithMeasurementForm from "../components/customerForm";
import { FiEye } from "react-icons/fi";

export default function CustomersPage() {
    return (
        <main className="p-6 space-y-6">
            <div className="flex  justify-between gap-2">
                <h1 className="text-2xl font-bold">Add Customer</h1>
                <Link href="/customers" className="btn btn-view"> <FiEye /> View All Customers</Link>
            </div>
            <div className="border rounded p-4">
                <CustomerWithMeasurementForm onCreated={() => window.location.reload()} />
            </div>
        </main>
    );
}
