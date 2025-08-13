"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listCustomers } from "../db/api";
import { Customer } from "../db/types";

export default function ViewCustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(() => {
        (async () => {
            const data = await listCustomers();
            setCustomers(data);
        })();
    }, []);

    return (
        <main className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">All Customers</h1>
                <Link href="/customers" className="btn">+ Add New</Link>
            </div>

            <div className="overflow-x-auto border rounded">
                <table className="min-w-full text-left text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2">Name</th>
                            <th className="px-4 py-2">Phone</th>
                            <th className="px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((c) => (
                            <tr key={c.id} className="border-t">
                                <td className="px-4 py-2">{c.name}</td>
                                <td className="px-4 py-2">{c.phone}</td>
                                <td className="px-4 py-2">
                                    <Link
                                        href={`/customresView/${c.id}`}
                                        className="text-blue-600 underline"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {customers.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-4 py-4 text-center text-gray-500">
                                    No customers found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
