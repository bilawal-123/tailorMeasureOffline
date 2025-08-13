"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getCustomerById, listMeasurementsByCustomer } from "../../db/api";
import type { Customer, Measurement } from "../../db"; // make sure your db/index.ts exports these types

export default function CustomerDetailPage() {
    const params = useParams<{ id: string }>();
    const id = Number(params.id);

    const [customer, setCustomer] = useState<Customer | null>(null);
    const [measurements, setMeasurements] = useState<Measurement[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        (async () => {
            const [c, m] = await Promise.all([
                getCustomerById(id),                 // returns Customer | undefined
                listMeasurementsByCustomer(id),      // returns Measurement[]
            ]);
            if (!mounted) return;
            setCustomer(c ?? null);                // ✅ fix undefined → null
            setMeasurements(m);
            setLoading(false);
        })();
        return () => { mounted = false; };
    }, [id]);

    const sorted = useMemo(
        () => [...measurements].sort((a, b) => (b.date || "").localeCompare(a.date || "")),
        [measurements]
    );

    if (loading) {
        return <main className="p-6">Loading…</main>;
    }

    if (!customer) {
        return (
            <main className="p-6 space-y-4">
                <Link href="/viewCustomers" className="underline">← Back to customers</Link>
                <p className="text-red-600">Customer not found.</p>
            </main>
        );
    }

    return (
        <main className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Customer Details</h1>
                <Link href="/viewCustomers" className="btn">← Back</Link>
            </div>

            {/* Personal Details */}
            <section className="border rounded p-4 space-y-2">
                <h2 className="font-semibold">Personal</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                    <Info label="Name" value={customer.name} />
                    <Info label="Phone" value={customer.phone} />
                    <Info label="Cast" value={customer.cast || "—"} />
                    <Info label="Address" value={customer.address || "—"} />
                    <Info label="Added" value={new Date(customer.createdAt).toLocaleString()} />
                    <Info label="Notes" value={customer.notes || "—"} wide />
                </div>
            </section>

            {/* Measurements */}
            <section className="space-y-4">
                <h2 className="font-semibold">Measurements ({sorted.length})</h2>

                {sorted.length === 0 && (
                    <p className="text-gray-500">No measurements recorded yet.</p>
                )}

                {sorted.map((m) => (
                    <article key={m.id} className="border rounded p-4 space-y-4">
                        <header className="flex items-center justify-between">
                            <div className="font-medium">{new Date(m.date).toLocaleString()}</div>
                        </header>

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Qameez */}
                            <div className="space-y-2">
                                <h3 className="font-semibold">Qameez</h3>
                                <Grid>
                                    <Info label="Lambai" value={m.lambai} />
                                    <Info label="Bazu" value={m.bazu} />
                                    <Info label="Tera" value={m.tera} />
                                    <Info label="Kandha" value={m.kandha} />
                                    <Info label="Chati" value={m.chati} />
                                    <Info label="Kamar" value={m.kamar || "—"} />
                                    <Info label="Ghera" value={m.ghera} />
                                    <Info label="Daman" value={m.daman} />
                                    <Info label="Collar Type" value={m.collarType} />
                                    <Info label="Collar Size" value={m.collarSize || "—"} />
                                    <Info label="Collar Chorai" value={m.collarChorai || "—"} />
                                    <Info label="Collar Style" value={m.collarStyle || "—"} />
                                    <Info label="Kaf Size" value={m.kafSize} />
                                    <Info label="Kaf Style" value={m.kafStyle || "—"} />
                                    <Info label="Kaf Detail" value={m.kafDetail || "—"} />
                                    <Info label="Side Pocket" value={m.sidePocket} />
                                    <Info label="Front Pocket" value={m.frontPocket} />
                                </Grid>
                                {m.qameezNotes && (
                                    <div className="text-sm"><span className="font-medium">Notes: </span>{m.qameezNotes}</div>
                                )}
                            </div>

                            {/* Shalwar */}
                            <div className="space-y-2">
                                <h3 className="font-semibold">Shalwar</h3>
                                <Grid>
                                    <Info label="Shalwar Size" value={m.shalwarSize} />
                                    <Info label="Pancha" value={m.pancha} />
                                    <Info label="Gheer" value={m.gheerShalwar || "—"} />
                                    <Info label="Pancha Style" value={m.panchaStyle} />
                                    <Info label="Shalwar Style" value={m.shalwarStyle} />
                                    <Info label="Shalwar Pocket" value={m.shalwarPocket} />
                                </Grid>
                                {m.shalwarNotes && (
                                    <div className="text-sm"><span className="font-medium">Notes: </span>{m.shalwarNotes}</div>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}

function Info({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
    return (
        <div className={wide ? "sm:col-span-2" : undefined}>
            <div className="text-xs text-gray-500">{label}</div>
            <div className="text-sm">{value}</div>
        </div>
    );
}
function Grid({ children }: { children: React.ReactNode }) {
    return <div className="grid grid-cols-2 gap-2">{children}</div>;
}
