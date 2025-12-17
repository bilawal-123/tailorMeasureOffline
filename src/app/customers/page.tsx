"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { listCustomers, deleteCustomer } from "../db/api";
import type { Customer } from "../db/types";
import { FaPen, FaTrash } from "react-icons/fa";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    SortingState,
    useReactTable,
    Column,
} from "@tanstack/react-table";
import { MdOutlineGroupAdd, MdOutlinePersonSearch } from "react-icons/md";
import { FiEye } from "react-icons/fi";

export default function Customers() {
    const [raw, setRaw] = useState<Customer[]>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [sorting, setSorting] = useState<SortingState>([]);
    const [loading, setLoading] = useState(true);

    // load data
    const refresh = async () => {
        setLoading(true);
        const data = await listCustomers();
        setRaw(data);
        setLoading(false);
    };
    useEffect(() => {
        void refresh();
    }, []);

    // columns
    const columns = useMemo<ColumnDef<Customer>[]>(() => [
        {
            id: "#",
            header: "#",
            cell: ({ row, table }) => {
                const pageIndex = table.getState().pagination.pageIndex;
                const pageSize = table.getState().pagination.pageSize;
                return (pageIndex * pageSize) + row.index + 1;
            },
            size: 40,
        },
        {
            accessorKey: "name",
            header: ({ column }) => (
                <HeaderSort label="NAME" column={column} />
            ),
            cell: info => info.getValue() as string,
            size: 250,
        },
        {
            accessorKey: "phone",
            header: ({ column }) => (
                <HeaderSort label="PHONE" column={column} />
            ),
            cell: info => info.getValue() as string,
            size: 200,
        },
        {
            accessorKey: "createdAt",
            header: ({ column }) => (
                <HeaderSort label="DATE" column={column} />
            ),
            cell: info => new Date(info.getValue() as string).toLocaleDateString(),
            size: 150,
        },
        {
            id: "actions",
            header: "",
            minSize: 60,
            maxSize: 100,
            cell: ({ row }) => {
                const c = row.original;
                return (
                    <div className="flex justify-end gap-2">
                        <Link
                            href={`/customers/${c.id}`}
                            className="btn btn-view"
                        >
                            <FiEye /> View
                        </Link>
                        <Link
                            href={`/customers/${c.id}/edit`} // implement later
                            className="btn btn-edit"
                        >
                            <FaPen />  Edit
                        </Link>
                        <button
                            className=" btn btn-delete"
                            onClick={async () => {
                                if (!c.id) return;
                                const ok = confirm(`Delete ${c.name}? This cannot be undone.`);
                                if (!ok) return;
                                await deleteCustomer(c.id);
                                await refresh();
                            }}
                        >
                            <FaTrash />  Delete
                        </button>
                    </div>
                );
            },
            enableSorting: false,

        },
    ], []);

    // table instance
    const table = useReactTable({
        data: raw,
        columns,
        defaultColumn: {
            minSize: 0,
            maxSize: 200,
        },
        enableColumnResizing: true,
        state: { sorting, globalFilter },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageIndex: 0, pageSize: 20 } },
        // simple global filter across name/phone (and cast/address if present)
        globalFilterFn: (row, _columnId, filterValue) => {
            const v = String(filterValue ?? "").toLowerCase();
            if (!v) return true;
            const c = row.original as Customer & { cast?: string; address?: string };
            return (
                (c.name ?? "").toLowerCase().includes(v) ||
                (c.phone ?? "").toLowerCase().includes(v) ||
                (c.cast ?? "").toLowerCase().includes(v) ||
                (c.address ?? "").toLowerCase().includes(v)
            );
        },
    });

    return (
        <main className="p-6 space-y-6">
            <div className="flex items-center justify-between gap-3 flex-wrap">
                <h1 className="text-2xl font-bold">All Customers</h1>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-teal-700">
                            <MdOutlinePersonSearch />
                        </span>
                        <input
                            className="input border rounded px-3 h-8 text-sm pl-7 placeholder:text-gray-400 text-teal-700"
                            placeholder="Search name phone cast..."
                            value={globalFilter ?? ""}
                            onChange={(e) => table.setGlobalFilter(e.target.value)}
                        />
                    </div>

                    <Link href="/customersAdd" className="btn btn-add">
                        <MdOutlineGroupAdd /> Add New
                    </Link>
                </div>
            </div>

            <div className="overflow-x-auto border rounded">
                <table className="min-w-full text-left text-sm">
                    <thead className="bg-gray-100">
                        {table.getHeaderGroups().map(hg => (
                            <tr key={hg.id}>
                                {hg.headers.map(h => (
                                    <th key={h.id} className="px-4 py-2 select-none uppercase">
                                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={table.getAllLeafColumns().length} className="px-4 py-6 text-center text-gray-500">Loading…</td></tr>
                        ) : table.getRowModel().rows.length === 0 ? (
                            <tr><td colSpan={table.getAllLeafColumns().length} className="px-4 py-6 text-center text-gray-500">No customers found</td></tr>
                        ) : (
                            table.getRowModel().rows.map(row => (
                                <tr key={row.id} className="border-t">
                                    {row.getVisibleCells().map(cell => (
                                        <td key={cell.id} className="px-4 py-2">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between gap-3">
                <div className="text-sm text-gray-600">
                    Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{" "}
                    <strong>{table.getPageCount()}</strong> •{" "}
                    <span>{raw.length} total</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        className="px-3 py-1 rounded-md bg-[#333] text-white disabled:opacity-50 hover:bg-teal-500 transition-colors"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Prev
                    </button>
                    <button
                        className="px-3 py-1 rounded-md bg-[#333] text-white disabled:opacity-50 hover:bg-teal-500 transition-colors"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </button>
                </div>
            </div>
        </main>
    );
}

/** clickable header that toggles sorting */
function HeaderSort({ label, column }: { label: string; column: Column<Customer, unknown> }) {
    const dir = column.getIsSorted() as false | "asc" | "desc";
    return (
        <button
            className="flex items-center gap-1"
            onClick={column.getToggleSortingHandler()}
            title="Sort"
        >
            <span>{label}</span>
            <span className="text-xs text-gray-500">
                {dir === "asc" ? "▲" : dir === "desc" ? "▼" : "↕"}
            </span>
        </button>
    );
}
