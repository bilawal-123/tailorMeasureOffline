"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { listCustomers } from "../db";
import type { Customer } from "../db";

export default function CustomersList() {
    const [data, setData] = useState<Customer[]>([]);
    const [q, setQ] = useState("");

    const refresh = async () => setData(await listCustomers());
    useEffect(() => { void refresh(); }, []);

    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return data;
        return data.filter(c =>
            c.name.toLowerCase().includes(s) ||
            (c.phone ?? "").toLowerCase().includes(s) ||
            (c.address ?? "").toLowerCase().includes(s) ||
            (c.cast ?? "").toLowerCase().includes(s)
        );
    }, [q, data]);

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-2xl font-bold">All Customers</h1>
                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search name/phone/cast/address"
                    className="input w-full sm:w-80"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="p-2 border text-left">Name</th>
                            <th className="p-2 border text-left">Phone</th>
                            <th className="p-2 border text-left">Cast</th>
                            <th className="p-2 border text-left">Added</th>
                            <th className="p-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(c => (
                            <tr key={c.id}>
                                <td className="p-2 border">{c.name}</td>
                                <td className="p-2 border">{c.phone}</td>
                                <td className="p-2 border">{c.cast ?? "—"}</td>
                                <td className="p-2 border">{new Date(c.createdAt).toLocaleDateString()}</td>
                                <td className="p-2 border text-center">
                                    <Link
                                        href={`/customers/${c.id}`}
                                        className="inline-block px-3 py-1 border rounded hover:bg-gray-100"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr>
                                <td className="p-4 text-center text-gray-500" colSpan={5}>
                                    No customers found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
