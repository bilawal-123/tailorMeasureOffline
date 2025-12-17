"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaPlusCircle, FaDatabase } from "react-icons/fa";
import { GrList } from "react-icons/gr";
type NavItem = {
    href: string;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
    { href: "/", label: "All Customers", icon: FaHome },
    { href: "/customersAdd", label: "Add Customer", icon: FaPlusCircle },
    // { href: "/customers", label: "Customers view", icon: FaUsers },
    { href: "/backup", label: "Backup", icon: FaDatabase },
    // More links:
    // { href: "/reports", label: "Reports", icon: FaClipboardList },
    // { href: "/backup", label: "Backup", icon: FaDatabase },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="h-screen sticky top-0 border-r bg-white p-2">
            <h3 className="mt-3 mb-5 font-black flex items-center gap-2 border-b pb-2 border-gray-400"><GrList /> Menu Items</h3>
            <nav className="space-y-2">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const active =
                        pathname === href ||
                        (href !== "/" && pathname.startsWith(href + "/"));
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={[
                                "flex items-center gap-2 px-3 py-2 rounded-sm text-sm font-medium transition-colors duration-200",
                                active
                                    ? "bg-teal-500 text-white"
                                    : "bg-[#333] text-white hover:bg-teal-500"
                            ].join(" ")}
                        >
                            {Icon ? <Icon className="h-4 w-4" /> : null}
                            <span>{label}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
