"use client";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminProvider } from "../../context/AdminContext";
import "../../app/admin/admin.css";
import { useState, useEffect } from "react";
import { Menu, RefreshCw } from "lucide-react";

export default function AdminLayoutClient({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="admin-layout flex items-center justify-center min-h-screen">
                <div className="flex flex-col items-center gap-4">
                    <RefreshCw className="w-8 h-8 animate-spin text-[var(--admin-accent)]" />
                    <p className="text-gray-400">Loading Admin Dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <AdminProvider>
            <div className="admin-layout">
                <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 bg-[#0b1121]/95 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 text-white hover:bg-white/10 rounded-xl transition-colors"
                    >
                        <Menu size={24} />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            NextGen<span className="text-[var(--primary)]">Admin</span>
                        </span>
                    </div>
                    <div className="w-10" /> {/* Spacer for balance */}
                </div>

                <div className="md:pl-72 transition-all duration-300 admin-content">
                    <AdminHeader />
                    <main className="min-h-screen">
                        {children}
                    </main>
                </div>
            </div>
        </AdminProvider>
    );
}
