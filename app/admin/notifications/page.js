"use client";

import { useState } from "react";
import { Bell, Calendar, DollarSign, Users, Car, AlertCircle, CheckCircle, Clock, Trash2, Check, X, Filter, Settings, Archive, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "../../../context/AdminContext";

export default function NotificationsPage() {
    const { notifications, markNotificationRead, markAllNotificationsRead, clearNotification } = useAdmin();
    const [filter, setFilter] = useState("all");
    const [selectedNotifications, setSelectedNotifications] = useState([]);

    // Extended notifications for the full page
    const allNotifications = [
        ...notifications,
        { id: 6, type: 'booking', title: 'Booking confirmed', message: 'Range Rover for Jan 5-8 confirmed', time: '6 hours ago', unread: false },
        { id: 7, type: 'payment', title: 'Invoice paid', message: 'Invoice #INV-2024-0891 - $890.00', time: '8 hours ago', unread: false },
        { id: 8, type: 'alert', title: 'Vehicle maintenance due', message: 'BMW i8 Roadster requires scheduled maintenance', time: '1 day ago', unread: false },
        { id: 9, type: 'user', title: 'User feedback received', message: 'New 5-star review from Michael Chen', time: '1 day ago', unread: false },
        { id: 10, type: 'system', title: 'Backup completed', message: 'Daily backup completed successfully', time: '2 days ago', unread: false },
        { id: 11, type: 'booking', title: 'Booking cancelled', message: 'Tesla Model S booking cancelled by customer', time: '2 days ago', unread: false },
        { id: 12, type: 'payment', title: 'Refund processed', message: 'Refund of $320.00 processed successfully', time: '3 days ago', unread: false },
    ];

    const filteredNotifications = filter === "all"
        ? allNotifications
        : filter === "unread"
            ? allNotifications.filter(n => n.unread)
            : allNotifications.filter(n => n.type === filter);

    const getIcon = (type) => {
        switch (type) {
            case 'booking': return <Calendar size={18} />;
            case 'payment': return <DollarSign size={18} />;
            case 'user': return <Users size={18} />;
            case 'alert': return <AlertCircle size={18} />;
            case 'system': return <Settings size={18} />;
            default: return <Bell size={18} />;
        }
    };

    const getIconColor = (type) => {
        switch (type) {
            case 'booking': return 'bg-blue-500/15 text-blue-400';
            case 'payment': return 'bg-green-500/15 text-green-400';
            case 'user': return 'bg-purple-500/15 text-purple-400';
            case 'alert': return 'bg-red-500/15 text-red-400';
            case 'system': return 'bg-gray-500/15 text-gray-400';
            default: return 'bg-gray-500/15 text-gray-400';
        }
    };

    const unreadCount = allNotifications.filter(n => n.unread).length;

    const toggleSelect = (id) => {
        setSelectedNotifications(prev =>
            prev.includes(id)
                ? prev.filter(n => n !== id)
                : [...prev, id]
        );
    };

    const selectAll = () => {
        if (selectedNotifications.length === filteredNotifications.length) {
            setSelectedNotifications([]);
        } else {
            setSelectedNotifications(filteredNotifications.map(n => n.id));
        }
    };

    const handleBulkAction = (action) => {
        if (action === 'read') {
            selectedNotifications.forEach(id => markNotificationRead(id));
        } else if (action === 'delete') {
            selectedNotifications.forEach(id => clearNotification(id));
        }
        setSelectedNotifications([]);
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Notifications
                    </h1>
                    <p className="text-gray-400 mt-1">Stay updated with all platform activities</p>
                </div>
                <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllNotificationsRead}
                            className="admin-btn admin-btn-secondary"
                        >
                            <CheckCircle size={16} />
                            Mark All as Read
                        </button>
                    )}
                    <button className="admin-btn admin-btn-secondary">
                        <Settings size={16} />
                        Settings
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                            <Bell size={18} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{allNotifications.length}</p>
                            <p className="text-xs text-gray-400">Total</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-red-500/15 text-red-400">
                            <AlertCircle size={18} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{unreadCount}</p>
                            <p className="text-xs text-gray-400">Unread</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                            <Calendar size={18} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{allNotifications.filter(n => n.type === 'booking').length}</p>
                            <p className="text-xs text-gray-400">Bookings</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400">
                            <DollarSign size={18} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{allNotifications.filter(n => n.type === 'payment').length}</p>
                            <p className="text-xs text-gray-400">Payments</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <div className="admin-card p-4">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 flex-wrap">
                        {['all', 'unread', 'booking', 'payment', 'user', 'alert', 'system'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === type
                                        ? 'bg-[var(--primary)] text-white'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                                {type === 'unread' && unreadCount > 0 && (
                                    <span className="ml-2 px-1.5 py-0.5 bg-red-500 text-white rounded-full text-xs">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {selectedNotifications.length > 0 && (
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">{selectedNotifications.length} selected</span>
                            <button
                                onClick={() => handleBulkAction('read')}
                                className="px-3 py-1.5 bg-blue-500/15 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/25 transition-colors"
                            >
                                <Check size={14} className="inline mr-1" />
                                Mark Read
                            </button>
                            <button
                                onClick={() => handleBulkAction('delete')}
                                className="px-3 py-1.5 bg-red-500/15 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/25 transition-colors"
                            >
                                <Trash2 size={14} className="inline mr-1" />
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Notifications List */}
            <div className="admin-card overflow-hidden">
                {/* Select All Header */}
                <div className="p-4 border-b border-white/10 flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={selectedNotifications.length === filteredNotifications.length && filteredNotifications.length > 0}
                        onChange={selectAll}
                        className="w-4 h-4 rounded border-gray-600 bg-transparent text-[var(--primary)] focus:ring-[var(--primary)] focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-400">Select All</span>
                </div>

                {/* Notification Items */}
                <div className="divide-y divide-white/5">
                    <AnimatePresence mode="popLayout">
                        {filteredNotifications.map((notification, index) => (
                            <motion.div
                                key={notification.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ delay: index * 0.03 }}
                                className={`flex items-start gap-4 p-4 hover:bg-white/5 transition-colors ${notification.unread ? 'bg-[var(--primary)]/5' : ''
                                    }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedNotifications.includes(notification.id)}
                                    onChange={() => toggleSelect(notification.id)}
                                    className="w-4 h-4 mt-1 rounded border-gray-600 bg-transparent text-[var(--primary)] focus:ring-[var(--primary)] focus:ring-offset-0"
                                />

                                <div className={`p-2.5 rounded-xl ${getIconColor(notification.type)}`}>
                                    {getIcon(notification.type)}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h4 className={`font-medium ${notification.unread ? 'text-white' : 'text-gray-300'}`}>
                                                    {notification.title}
                                                </h4>
                                                {notification.unread && (
                                                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full" />
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500 mt-0.5">{notification.message}</p>
                                        </div>
                                        <span className="text-xs text-gray-500 whitespace-nowrap">{notification.time}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {notification.unread && (
                                        <button
                                            onClick={() => markNotificationRead(notification.id)}
                                            className="p-2 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
                                            title="Mark as read"
                                        >
                                            <Check size={16} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => clearNotification(notification.id)}
                                        className="p-2 rounded-lg hover:bg-red-500/15 text-gray-500 hover:text-red-400 transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Empty State */}
                {filteredNotifications.length === 0 && (
                    <div className="p-12 text-center">
                        <Bell size={48} className="mx-auto text-gray-600 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">No notifications</h3>
                        <p className="text-gray-500">
                            {filter === 'unread'
                                ? "You're all caught up!"
                                : `No ${filter} notifications found`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
