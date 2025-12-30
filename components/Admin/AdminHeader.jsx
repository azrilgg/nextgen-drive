"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Search, RefreshCw, Settings, ChevronDown, Clock, X, Check, Trash2, Calendar, DollarSign, Users, Car, AlertCircle } from "lucide-react";
import { useAdmin } from "../../context/AdminContext";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function AdminHeader() {
    const { notifications, unreadCount, lastUpdated, refreshData, isLoading, markNotificationRead, markAllNotificationsRead, clearNotification } = useAdmin();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const notifRef = useRef(null);
    const searchRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearch(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'booking': return <Calendar size={16} />;
            case 'payment': return <DollarSign size={16} />;
            case 'user': return <Users size={16} />;
            case 'alert': return <AlertCircle size={16} />;
            default: return <Bell size={16} />;
        }
    };

    const getNotificationColor = (type) => {
        switch (type) {
            case 'booking': return 'text-blue-400 bg-blue-400/15';
            case 'payment': return 'text-green-400 bg-green-400/15';
            case 'user': return 'text-purple-400 bg-purple-400/15';
            case 'alert': return 'text-red-400 bg-red-400/15';
            default: return 'text-gray-400 bg-gray-400/15';
        }
    };

    return (
        <header className="hidden md:flex items-center justify-between px-8 py-4 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl sticky top-0 z-30">
            {/* Search */}
            <div className="relative flex-1 max-w-md" ref={searchRef}>
                <div className="relative">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search bookings, users, vehicles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setShowSearch(true)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
                    />
                </div>

                {/* Search Results Dropdown */}
                <AnimatePresence>
                    {showSearch && searchQuery && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-[#111827] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                        >
                            <div className="p-3 border-b border-white/10">
                                <p className="text-xs text-gray-500">Search results for "{searchQuery}"</p>
                            </div>
                            <div className="p-2">
                                <Link href="/admin/bookings" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors">
                                    <div className="p-2 rounded-lg bg-blue-400/15 text-blue-400">
                                        <Calendar size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">Bookings</p>
                                        <p className="text-xs text-gray-500">View all bookings</p>
                                    </div>
                                </Link>
                                <Link href="/admin/users" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors">
                                    <div className="p-2 rounded-lg bg-purple-400/15 text-purple-400">
                                        <Users size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">Users</p>
                                        <p className="text-xs text-gray-500">Manage users</p>
                                    </div>
                                </Link>
                                <Link href="/admin/fleet" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors">
                                    <div className="p-2 rounded-lg bg-green-400/15 text-green-400">
                                        <Car size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">Fleet</p>
                                        <p className="text-xs text-gray-500">Manage vehicles</p>
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
                {/* Real-time Status */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-green-400">Live</span>
                </div>

                {/* Last Updated */}
                <div className="hidden lg:flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={14} />
                    <span>Updated {formatTime(lastUpdated)}</span>
                </div>

                {/* Refresh Button */}
                <button
                    onClick={refreshData}
                    disabled={isLoading}
                    className="p-2.5 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all disabled:opacity-50"
                    title="Refresh Data"
                >
                    <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                </button>

                {/* Notifications */}
                <div className="relative" ref={notifRef}>
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2.5 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 rounded-full text-xs font-bold flex items-center justify-center text-white animate-pulse">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {/* Notifications Dropdown */}
                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="absolute top-full right-0 mt-2 w-96 bg-[#111827] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                            >
                                <div className="flex items-center justify-between p-4 border-b border-white/10">
                                    <h3 className="font-bold text-white">Notifications</h3>
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={markAllNotificationsRead}
                                            className="text-xs text-[var(--primary)] hover:underline"
                                        >
                                            Mark all as read
                                        </button>
                                    )}
                                </div>

                                <div className="max-h-96 overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center">
                                            <Bell size={32} className="mx-auto text-gray-600 mb-2" />
                                            <p className="text-sm text-gray-500">No notifications</p>
                                        </div>
                                    ) : (
                                        notifications.map((notif) => (
                                            <div
                                                key={notif.id}
                                                className={`flex items-start gap-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer relative ${notif.unread ? 'bg-[var(--primary)]/5' : ''}`}
                                                onClick={() => markNotificationRead(notif.id)}
                                            >
                                                {notif.unread && (
                                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--primary)]" />
                                                )}
                                                <div className={`p-2 rounded-lg ${getNotificationColor(notif.type)}`}>
                                                    {getNotificationIcon(notif.type)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-white">{notif.title}</p>
                                                    <p className="text-xs text-gray-400 truncate">{notif.message}</p>
                                                    <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                                                </div>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); clearNotification(notif.id); }}
                                                    className="p-1 hover:bg-white/10 rounded text-gray-500 hover:text-white transition-colors"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="p-3 border-t border-white/10">
                                    <Link
                                        href="/admin/notifications"
                                        className="block text-center text-sm text-[var(--primary)] hover:underline"
                                    >
                                        View all notifications
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Settings */}
                <Link
                    href="/admin/settings"
                    className="p-2.5 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
                >
                    <Settings size={18} />
                </Link>

                {/* Admin Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-purple-500/20">
                        AD
                    </div>
                    <div className="hidden lg:block">
                        <p className="text-sm font-medium text-white">Admin User</p>
                        <p className="text-xs text-gray-500">Super Admin</p>
                    </div>
                    <ChevronDown size={16} className="text-gray-500" />
                </div>
            </div>
        </header>
    );
}
