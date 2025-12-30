"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Phone, User } from "lucide-react";

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { name: "Home", href: "/", icon: Home },
        { name: "Catalog", href: "/catalog", icon: Calendar },
        { name: "Support", href: "/about", icon: Phone },
        { name: "Account", href: "/login", icon: User },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--background)] border-t border-white/10 md:hidden pb-safe">
            <div className="flex justify-around items-center h-16">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? "text-[var(--primary)]" : "text-gray-400"}`}
                        >
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
