"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaUsers, FaPlusCircle, FaDatabase } from "react-icons/fa";

type NavItem = {
    href: string;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
    { href: "/", label: "All Customers", icon: FaHome },
    { href: "/customers", label: "Add Customer", icon: FaPlusCircle },
    { href: "/customersView", label: "Customers view", icon: FaUsers },
    { href: "/backup", label: "Backup", icon: FaDatabase },
    // More links:
    // { href: "/reports", label: "Reports", icon: FaClipboardList },
    // { href: "/backup", label: "Backup", icon: FaDatabase },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="h-screen sticky top-0 border-r bg-white">

            <nav className="p-2 space-y-1">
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
