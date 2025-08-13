"use client";

// import CustomerWithMeasurementForm from "../components/CustomerWithMeasurementForm";
import { exportAllToJSON, importFromJSONFile } from "../db/backup";
import Link from "next/link";
import CustomerWithMeasurementForm from "../components/customerForm";

export default function CustomersPage() {
    return (
        <main className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Add Customer</h1>

            <div className="flex gap-2">
                <button
                    className="btn"
                    onClick={async () => {
                        const blob = await exportAllToJSON();
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `tailor-backup-${new Date().toISOString().slice(0, 10)}.json`;
                        a.click();
                        URL.revokeObjectURL(url);
                    }}
                >
                    Export backup
                </button>

                <label className="btn cursor-pointer">
                    Import backup
                    <input
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            await importFromJSONFile(file);
                            window.location.reload();
                        }}
                    />
                </label>

                <Link href="/viewCustomers" className="btn">View All Customers</Link>
            </div>

            <div className="border rounded p-4">
                <CustomerWithMeasurementForm onCreated={() => window.location.reload()} />
            </div>
        </main>
    );
}
