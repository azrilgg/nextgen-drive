"use client";

import { LayoutDashboard, Car, Users, Settings, LogOut, FileText, Bell, X, BarChart3, Calendar, Shield, HelpCircle, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { motion } from "framer-motion";

export default function AdminSidebar({ isOpen, onClose }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const mainLinks = [
        { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard", badge: null },
        { name: "Analytics", icon: BarChart3, href: "/admin/analytics", badge: "New" },
        { name: "Bookings", icon: Calendar, href: "/admin/bookings", badge: "12" },
        { name: "Fleet", icon: Car, href: "/admin/fleet", badge: null },
        { name: "Users", icon: Users, href: "/admin/users", badge: null },
    ];

    const systemLinks = [
        { name: "Notifications", icon: Bell, href: "/admin/notifications", badge: "3" },
        { name: "Reports", icon: FileText, href: "/admin/reports", badge: null },
        { name: "Settings", icon: Settings, href: "/admin/settings", badge: null },
    ];

    const NavLink = ({ link }) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
            <Link
                href={link.href}
                onClick={onClose}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative overflow-hidden ${isActive
                        ? "bg-gradient-to-r from-[var(--primary)] to-blue-600 text-white shadow-lg shadow-blue-900/30"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
            >
                {/* Glow effect for active */}
                {isActive && (
                    <motion.div
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                )}

                <Icon size={20} className={`relative z-10 transition-transform ${!isActive && 'group-hover:scale-110'}`} />
                <span className="font-medium relative z-10">{link.name}</span>

                {link.badge && (
                    <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full relative z-10 ${isActive
                            ? 'bg-white/20 text-white'
                            : link.badge === 'New'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-[var(--primary)]/20 text-[var(--primary)]'
                        }`}>
                        {link.badge}
                    </span>
                )}
            </Link>
        );
    };

    return (
        <>
            {/* Overlay for mobile */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            />

            <aside className={`fixed inset-y-0 left-0 w-72 bg-[#0b1121]/95 backdrop-blur-xl border-r border-white/10 z-[100] transition-transform duration-300 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                } flex flex-col h-screen`}>

                {/* Header */}
                <div className="p-6 flex items-center justify-between shrink-0 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <Zap size={20} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold tracking-tight text-white">
                                NextGen<span className="text-[var(--primary)]">Admin</span>
                            </h2>
                            <p className="text-xs text-gray-500">Control Center</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Main Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 mb-3">Main Menu</p>
                    {mainLinks.map((link) => (
                        <NavLink key={link.name} link={link} />
                    ))}

                    <div className="pt-6">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 mb-3">System</p>
                        {systemLinks.map((link) => (
                            <NavLink key={link.name} link={link} />
                        ))}
                    </div>
                </nav>

                {/* Quick Stats */}
                <div className="mx-4 mb-4 p-4 bg-gradient-to-br from-[var(--primary)]/10 to-purple-500/10 border border-white/10 rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp size={16} className="text-green-400" />
                        <span className="text-xs font-semibold text-gray-300">Today's Performance</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <p className="text-lg font-bold text-white">$4,280</p>
                            <p className="text-xs text-gray-500">Revenue</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold text-white">24</p>
                            <p className="text-xs text-gray-500">Bookings</p>
                        </div>
                    </div>
                </div>

                {/* User Section */}
                <div className="p-4 border-t border-white/10 shrink-0">
                    <div className="flex items-center gap-3 px-3 py-3 mb-3 rounded-xl bg-white/5">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-purple-500/20">
                            AD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Admin User</p>
                            <div className="flex items-center gap-1">
                                <Shield size={10} className="text-green-400" />
                                <p className="text-xs text-green-400">Super Admin</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Link
                            href="/admin/settings"
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-gray-400 hover:bg-white/5 rounded-lg transition-colors text-sm font-medium"
                        >
                            <Settings size={16} />
                            Settings
                        </Link>
                        <button
                            onClick={logout}
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm font-medium"
                        >
                            <LogOut size={16} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
