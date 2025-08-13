"use client";
import { useEffect, useMemo, useState } from "react";
import { createColumnHelper, getCoreRowModel, useReactTable, flexRender } from "@tanstack/react-table";
import { listCustomers, deleteCustomer } from "../db/api";
import type { Customer } from "../db";

const columnHelper = createColumnHelper<Customer>();

export default function CustomersTable() {
    const [data, setData] = useState<Customer[]>([]);
    const [search, setSearch] = useState("");

    const columns = useMemo(() => [
        columnHelper.accessor("name", { header: "Name", cell: info => info.getValue() }),
        columnHelper.accessor("phone", { header: "Phone" }),
        // columnHelper.accessor("address", { header: "Address" }),
        columnHelper.accessor("createdAt", { header: "Added", cell: info => new Date(info.getValue()).toLocaleDateString() }),
        columnHelper.display({
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <button className="text-red-600" onClick={async () => {
                    await deleteCustomer(row.original.id!);
                    refresh();
                }}>Delete</button>
            )
        })
    ], []);

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        return data.filter(d =>
            d.name.toLowerCase().includes(q) ||
            (d.phone ?? "").toLowerCase().includes(q)
            // (d.address ?? "").toLowerCase().includes(q)
        );
    }, [search, data]);

    const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });

    const refresh = async () => setData(await listCustomers());
    useEffect(() => { refresh(); }, []);

    return (
        <div className="space-y-2">
            <input
                className="input"
                placeholder="Search name/phone/address"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <table className="w-full border">
                <thead>
                    {table.getHeaderGroups().map(hg => (
                        <tr key={hg.id}>
                            {hg.headers.map(h => (
                                <th key={h.id} className="border p-2 text-left">
                                    {flexRender(h.column.columnDef.header, h.getContext())}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map(r => (
                        <tr key={r.id}>
                            {r.getVisibleCells().map(c => (
                                <td key={c.id} className="border p-2">
                                    {flexRender(c.column.columnDef.cell, c.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
