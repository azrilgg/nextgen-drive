"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, MoreHorizontal, UserCheck, UserX, Shield, Users, Crown, Plus, Mail, Phone, Calendar, MapPin, Edit, Trash2, Eye, X, ChevronLeft, ChevronRight, Download, Filter, Award, Star, CreditCard, Ban, AlertTriangle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "../../../context/AdminContext";
import { useAuth } from "../../../context/AuthContext/AuthContext";
import { useBookings } from "../../../context/BookingContext";
import ExportMenu from "../../../components/Admin/ExportMenu";
import { exportData } from "../../../utils/exportUtils";

// User Detail Modal
function UserModal({ user, onClose, onBan, onActivate, onDelete }) {
    if (!user) return null;

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'active': return 'text-green-400 bg-green-400/15';
            case 'inactive': return 'text-gray-400 bg-gray-400/15';
            case 'suspended':
            case 'banned': return 'text-red-400 bg-red-400/15';
            default: return 'text-gray-400 bg-gray-400/15';
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch {
            return dateString;
        }
    };

    const isBanned = user.status === 'Banned' || user.status === 'Suspended';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111827] border border-white/10 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
                {/* Header with gradient */}
                <div className={`relative h-24 bg-gradient-to-r ${isBanned ? 'from-red-600 to-orange-600' : 'from-blue-600 to-purple-600'}`}>
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-lg transition-colors">
                        <X size={18} className="text-white" />
                    </button>
                    {isBanned && (
                        <div className="absolute bottom-4 left-6 flex items-center gap-2 text-white text-sm font-bold">
                            <Ban size={16} />
                            Account Restricted
                        </div>
                    )}
                </div>

                {/* Avatar */}
                <div className="relative px-6 -mt-12">
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${isBanned ? 'from-red-500 to-orange-500' : 'from-purple-500 to-pink-500'} flex items-center justify-center text-3xl font-bold text-white border-4 border-[#111827] shadow-xl overflow-hidden`}>
                        {user.avatar ? (
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            user.name?.split(' ').map(n => n[0]).join('') || '?'
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-4 space-y-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-white">{user.name}</h2>
                            <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            {user.role === 'admin' && (
                                <span className="flex items-center gap-1 px-3 py-1 bg-yellow-500/15 text-yellow-400 rounded-full text-xs font-bold">
                                    <Crown size={12} />
                                    Admin
                                </span>
                            )}
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(user.status)}`}>
                                {user.status || 'Active'}
                            </span>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-2xl font-bold text-white">{user.bookings || 0}</p>
                            <p className="text-xs text-gray-500">Bookings</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-2xl font-bold text-white">${user.totalSpent || 0}</p>
                            <p className="text-xs text-gray-500">Total Spent</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <div className="flex items-center justify-center gap-1 text-2xl font-bold text-white">
                                <Star size={18} className="text-yellow-400" />
                                {user.rating || 5.0}
                            </div>
                            <p className="text-xs text-gray-500">Rating</p>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <Calendar size={16} className="text-gray-500" />
                            <span className="text-sm text-gray-300">Joined {formatDate(user.joinedDate || user.joinDate)}</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <Mail size={16} className="text-gray-500" />
                            <span className="text-sm text-gray-300">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <Shield size={16} className="text-gray-500" />
                            <span className="text-sm text-gray-300">Role: {user.role?.charAt(0).toUpperCase() + user.role?.slice(1) || 'User'}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-white/10">
                        {user.role !== 'admin' && (
                            <>
                                <button
                                    onClick={() => { isBanned ? onActivate(user.id) : onBan(user.id); onClose(); }}
                                    className={`flex-1 py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 ${isBanned
                                        ? 'bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white'
                                        : 'bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white'
                                        }`}
                                >
                                    {isBanned ? <CheckCircle size={18} /> : <Ban size={18} />}
                                    {isBanned ? 'Unban User' : 'Ban User'}
                                </button>
                                <button
                                    onClick={() => { onDelete(user.id); onClose(); }}
                                    className="flex-1 py-3 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-xl font-medium text-white transition-colors flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={18} />
                                    Delete
                                </button>
                            </>
                        )}
                        {user.role === 'admin' && (
                            <p className="w-full text-center text-gray-500 text-sm py-3">Admin accounts cannot be modified</p>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

// Ban Confirmation Modal
function BanConfirmModal({ user, onConfirm, onCancel }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={onCancel}
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111827] border border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-full bg-red-500/20">
                        <AlertTriangle size={24} className="text-red-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Ban User</h3>
                        <p className="text-sm text-gray-500">This action can be reversed</p>
                    </div>
                </div>
                <p className="text-gray-300 mb-6">
                    Are you sure you want to ban <span className="font-bold text-white">{user?.name}</span>?
                    They will not be able to access their account or make bookings.
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium text-white transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-bold text-white transition-colors flex items-center justify-center gap-2"
                    >
                        <Ban size={18} />
                        Ban User
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function UsersPage() {
    const { stats } = useAdmin();
    const { allUsers: authUsers } = useAuth();
    const { bookings } = useBookings();

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedUser, setSelectedUser] = useState(null);
    const [banConfirmUser, setBanConfirmUser] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Load users from localStorage (auth context) and enrich with booking data
    const loadUsers = useCallback(() => {
        const storedUsers = localStorage.getItem('nextgen_users_db');
        if (storedUsers) {
            const parsedUsers = JSON.parse(storedUsers);

            // Enrich users with booking data
            const enrichedUsers = parsedUsers.map(user => {
                // Count bookings for this user
                const userBookings = bookings.filter(b =>
                    b.user?.toLowerCase() === user.name?.toLowerCase() ||
                    b.user?.toLowerCase().includes(user.name?.split(' ')[0]?.toLowerCase() || '')
                );

                // Calculate total spent
                const totalSpent = userBookings.reduce((sum, b) => {
                    const amount = parseInt(b.total?.replace(/[^0-9]/g, '') || '0');
                    return sum + amount;
                }, 0);

                return {
                    ...user,
                    status: user.status || 'Active',
                    membership: user.membership || (user.role === 'admin' ? 'Admin' : 'Standard'),
                    bookings: userBookings.length,
                    totalSpent: totalSpent,
                    rating: user.rating || (4.5 + Math.random() * 0.5).toFixed(1),
                    joinDate: user.joinedDate || user.joinDate
                };
            });

            setUsers(enrichedUsers);
        }
    }, [bookings]);

    // Initial load and real-time updates
    useEffect(() => {
        loadUsers();

        // Listen for storage changes (cross-tab sync)
        const handleStorageChange = (e) => {
            if (e.key === 'nextgen_users_db' || e.key === 'nextgen_bookings') {
                loadUsers();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        // Polling for same-tab updates
        const interval = setInterval(loadUsers, 3000);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(interval);
        };
    }, [loadUsers]);

    // Also update when authUsers or bookings change
    useEffect(() => {
        loadUsers();
    }, [authUsers, bookings, loadUsers]);

    const banUser = (id) => {
        const updatedUsers = users.map(u => {
            if (u.id === id) {
                return { ...u, status: 'Banned' };
            }
            return u;
        });
        setUsers(updatedUsers);

        // Persist to localStorage
        const storedUsers = JSON.parse(localStorage.getItem('nextgen_users_db') || '[]');
        const updatedStoredUsers = storedUsers.map(u => {
            if (u.id === id) {
                return { ...u, status: 'Banned' };
            }
            return u;
        });
        localStorage.setItem('nextgen_users_db', JSON.stringify(updatedStoredUsers));
        setBanConfirmUser(null);
    };

    const activateUser = (id) => {
        const updatedUsers = users.map(u => {
            if (u.id === id) {
                return { ...u, status: 'Active' };
            }
            return u;
        });
        setUsers(updatedUsers);

        // Persist to localStorage
        const storedUsers = JSON.parse(localStorage.getItem('nextgen_users_db') || '[]');
        const updatedStoredUsers = storedUsers.map(u => {
            if (u.id === id) {
                return { ...u, status: 'Active' };
            }
            return u;
        });
        localStorage.setItem('nextgen_users_db', JSON.stringify(updatedStoredUsers));
    };

    const deleteUser = (id) => {
        const updatedUsers = users.filter(u => u.id !== id);
        setUsers(updatedUsers);

        // Persist to localStorage
        const storedUsers = JSON.parse(localStorage.getItem('nextgen_users_db') || '[]');
        const updatedStoredUsers = storedUsers.filter(u => u.id !== id);
        localStorage.setItem('nextgen_users_db', JSON.stringify(updatedStoredUsers));
    };

    const handleBanClick = (user) => {
        setBanConfirmUser(user);
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name?.toLowerCase().includes(search.toLowerCase()) ||
            u.email?.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === "all" || u.status?.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const statusCounts = {
        all: users.length,
        active: users.filter(u => u.status === "Active" || !u.status).length,
        inactive: users.filter(u => u.status === "Inactive").length,
        banned: users.filter(u => u.status === "Banned" || u.status === "Suspended").length,
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        User Management
                    </h1>
                    <p className="text-gray-400 mt-1">Manage customer accounts and memberships • Live Data</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs font-medium text-green-400">Real-time Sync</span>
                    </div>
                    <ExportMenu onExport={(format) => exportData(users, 'users', format)} />
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400">
                            <Users size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{users.length}</p>
                            <p className="text-xs text-gray-400">Total Users</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                            <UserCheck size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{statusCounts.active}</p>
                            <p className="text-xs text-gray-400">Active</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-red-500/15 text-red-400">
                            <Ban size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{statusCounts.banned}</p>
                            <p className="text-xs text-gray-400">Banned</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                            <CreditCard size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                ${users.reduce((sum, u) => sum + (u.totalSpent || 0), 0).toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-400">Total Revenue</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <div className="admin-card p-4">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                            className="admin-input pl-11"
                        />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        {Object.entries(statusCounts).map(([status, count]) => (
                            <button
                                key={status}
                                onClick={() => { setStatusFilter(status); setCurrentPage(1); }}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusFilter === status
                                    ? 'bg-[var(--primary)] text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                                <span className="ml-2 text-xs opacity-70">{count}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="admin-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Membership</th>
                                <th>Status</th>
                                <th>Bookings</th>
                                <th>Total Spent</th>
                                <th>Rating</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginatedUsers.map((user, index) => (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                        className={`cursor-pointer ${user.status === 'Banned' ? 'opacity-60' : ''}`}
                                        onClick={() => setSelectedUser(user)}
                                    >
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.status === 'Banned' ? 'from-red-500 to-orange-500' : 'from-purple-500 to-pink-500'} flex items-center justify-center text-sm font-bold text-white overflow-hidden`}>
                                                    {user.avatar ? (
                                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        user.name?.split(' ').map(n => n[0]).join('') || '?'
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-bold text-white">{user.name}</p>
                                                        {user.role === 'admin' && (
                                                            <Shield size={12} className="text-yellow-400" />
                                                        )}
                                                        {user.status === 'Banned' && (
                                                            <Ban size={12} className="text-red-400" />
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-gray-500">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.role === 'admin'
                                                ? 'bg-yellow-500/15 text-yellow-400'
                                                : user.membership === 'Premium'
                                                    ? 'bg-purple-500/15 text-purple-400'
                                                    : 'bg-gray-500/15 text-gray-400'
                                                }`}>
                                                {user.role === 'admin' ? 'Admin' : user.membership || 'Standard'}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.status === 'Active' || !user.status ? 'bg-green-500/15 text-green-400' :
                                                user.status === 'Banned' || user.status === 'Suspended' ? 'bg-red-500/15 text-red-400' :
                                                    'bg-gray-500/15 text-gray-400'
                                                }`}>
                                                {user.status || 'Active'}
                                            </span>
                                        </td>
                                        <td className="font-medium">{user.bookings || 0}</td>
                                        <td className="font-bold text-green-400">${(user.totalSpent || 0).toLocaleString()}</td>
                                        <td>
                                            <div className="flex items-center gap-1">
                                                <Star size={14} className="text-yellow-400" />
                                                <span>{user.rating || 5.0}</span>
                                            </div>
                                        </td>
                                        <td className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); setSelectedUser(user); }}
                                                    className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                {user.role !== 'admin' && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (user.status === 'Banned') {
                                                                activateUser(user.id);
                                                            } else {
                                                                handleBanClick(user);
                                                            }
                                                        }}
                                                        className={`p-2 rounded-lg transition-colors ${user.status === 'Banned'
                                                            ? 'bg-green-500/15 text-green-400 hover:bg-green-500/25'
                                                            : 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
                                                            }`}
                                                        title={user.status === 'Banned' ? "Unban" : "Ban"}
                                                    >
                                                        {user.status === 'Banned' ? <CheckCircle size={16} /> : <Ban size={16} />}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Empty State */}
            {paginatedUsers.length === 0 && (
                <div className="admin-card p-12 text-center">
                    <Users size={48} className="mx-auto text-gray-600 mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">No users found</h3>
                    <p className="text-gray-500">
                        {users.length === 0
                            ? "Users will appear here when they sign up"
                            : "Try adjusting your search criteria"}
                    </p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`w-10 h-10 rounded-lg font-medium transition-colors ${currentPage === i + 1
                                    ? 'bg-[var(--primary)] text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            )}

            {/* Modals */}
            <AnimatePresence>
                {selectedUser && (
                    <UserModal
                        user={selectedUser}
                        onClose={() => setSelectedUser(null)}
                        onBan={handleBanClick}
                        onActivate={activateUser}
                        onDelete={deleteUser}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {banConfirmUser && (
                    <BanConfirmModal
                        user={banConfirmUser}
                        onConfirm={() => banUser(banConfirmUser.id)}
                        onCancel={() => setBanConfirmUser(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
