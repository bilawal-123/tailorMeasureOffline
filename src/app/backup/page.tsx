// src/app/backup/page.tsx
"use client";

import { useRef, useState } from "react";
import { FaDownload, FaUpload } from "react-icons/fa";
import { exportAllToJSON, importFromJSONFile } from "../db/backup";

export default function BackupPage() {
    const fileRef = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState<"export" | "import" | null>(null);
    const [message, setMessage] = useState("");

    const handleExport = async () => {
        try {
            setBusy("export");
            setMessage("");
            const blob = await exportAllToJSON();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `tailor-backup-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            setMessage("Backup exported successfully.");
        } catch (e) {
            console.error(e);
            setMessage("Export failed. Please try again.");
        } finally {
            setBusy(null);
        }
    };

    const handleImportClick = () => fileRef.current?.click();

    const handleImportFile: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            setBusy("import");
            setMessage("");
            await importFromJSONFile(file);
            setMessage("Backup imported successfully. Reloading…");
            setTimeout(() => window.location.reload(), 600);
        } catch (err) {
            console.error(err);
            setMessage("Import failed. Make sure the file is a valid backup JSON.");
            setBusy(null);
        }
    };

    return (
        <main className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Backup</h1>

            <section className="grid md:grid-cols-2 gap-6">
                <button
                    type="button"
                    onClick={handleExport}
                    disabled={busy === "export"}
                    className="group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition
                     bg-gradient-to-br from-green-500 to-green-600 text-white focus:outline-none
                     focus:ring-4 focus:ring-green-300"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-white/20 p-4">
                            <FaDownload className="h-8 w-8" />
                        </div>
                        <div>
                            <div className="text-xl font-semibold">Export backup</div>
                            <div className="text-white/90 text-sm">
                                Download all customers & measurements as JSON.
                            </div>
                        </div>
                    </div>
                    <div className="absolute right-6 bottom-6 text-sm opacity-90">
                        {busy === "export" ? "Preparing…" : "Click to download"}
                    </div>
                </button>

                <button
                    type="button"
                    onClick={handleImportClick}
                    disabled={busy === "import"}
                    className="group relative w-full rounded-xl p-6 text-left shadow hover:shadow-lg transition
                     bg-gradient-to-br from-blue-500 to-blue-600 text-white focus:outline-none
                     focus:ring-4 focus:ring-blue-300"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-white/20 p-4">
                            <FaUpload className="h-8 w-8" />
                        </div>
                        <div>
                            <div className="text-xl font-semibold">Import backup</div>
                            <div className="text-white/90 text-sm">
                                Restore from a previously exported JSON backup.
                            </div>
                        </div>
                    </div>
                    <div className="absolute right-6 bottom-6 text-sm opacity-90">
                        {busy === "import" ? "Importing…" : "Choose a file"}
                    </div>
                </button>
            </section>

            <input
                ref={fileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportFile}
            />

            {message && (
                <div className="rounded-md border px-4 py-3 text-sm">{message}</div>
            )}
        </main>
    );
}
