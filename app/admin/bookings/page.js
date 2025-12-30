"use client";

import { useState, useEffect } from "react";
import { useBookings } from "../../../context/BookingContext";
import { CheckCircle, Clock, XCircle, MoreVertical, Search, Filter, Download, Calendar, DollarSign, User, Car, MapPin, Phone, Mail, Eye, Edit, Trash2, ChevronDown, X, Plus, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "../../../context/AdminContext";
import ExportMenu from "../../../components/Admin/ExportMenu";
import { exportData } from "../../../utils/exportUtils";

// Modal Component
function BookingModal({ booking, onClose, onUpdate }) {
    if (!booking) return null;

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'text-green-400 bg-green-400/15';
            case 'pending': return 'text-yellow-400 bg-yellow-400/15';
            case 'completed': return 'text-blue-400 bg-blue-400/15';
            case 'cancelled': return 'text-red-400 bg-red-400/15';
            default: return 'text-gray-400 bg-gray-400/15';
        }
    };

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
                className="bg-[#111827] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <div>
                        <h2 className="text-xl font-bold text-white">Booking Details</h2>
                        <p className="text-sm text-gray-500 font-mono">{booking.id}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <X size={20} className="text-gray-400" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Status */}
                    <div className="flex items-center justify-between">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${getStatusColor(booking.status)}`}>
                            {booking.status}
                        </span>
                        <span className="text-2xl font-bold text-white">{booking.total}</span>
                    </div>

                    {/* Customer Info */}
                    <div className="p-4 bg-white/5 rounded-xl space-y-3">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Customer Information</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400">
                                    <User size={16} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Name</p>
                                    <p className="text-sm font-medium text-white">{booking.user}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                                    <Mail size={16} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm font-medium text-white">{booking.user?.toLowerCase().replace(' ', '.')}@email.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vehicle Info */}
                    <div className="p-4 bg-white/5 rounded-xl space-y-3">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Vehicle Details</h3>
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-16 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                                <Car size={28} className="text-white/50" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-white">{booking.car}</p>
                                <p className="text-sm text-gray-500">Premium Electric Vehicle</p>
                            </div>
                        </div>
                    </div>

                    {/* Booking Period */}
                    <div className="p-4 bg-white/5 rounded-xl space-y-3">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Rental Period</h3>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                                <Calendar size={16} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Duration</p>
                                <p className="text-sm font-medium text-white">{booking.dates}</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    {booking.status === "Pending" && (
                        <div className="flex gap-3">
                            <button
                                onClick={() => { onUpdate(booking.id, "Active"); onClose(); }}
                                className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-colors"
                            >
                                <CheckCircle size={18} />
                                Approve Booking
                            </button>
                            <button
                                onClick={() => { onUpdate(booking.id, "Cancelled"); onClose(); }}
                                className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500/20 text-red-400 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-colors"
                            >
                                <XCircle size={18} />
                                Reject
                            </button>
                        </div>
                    )}
                    {booking.status === "Active" && (
                        <div className="flex gap-3">
                            <button
                                onClick={() => { onUpdate(booking.id, "Completed"); onClose(); }}
                                className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
                            >
                                <CheckCircle size={18} />
                                Complete / Return Car
                            </button>
                            <button
                                onClick={() => { onUpdate(booking.id, "Cancelled"); onClose(); }}
                                className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500/20 text-red-400 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-colors"
                            >
                                <XCircle size={18} />
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function BookingsPage() {
    const { bookings, updateBookingStatus } = useBookings();
    const { stats } = useAdmin();
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [sortBy, setSortBy] = useState("date");
    const [sortOrder, setSortOrder] = useState("desc");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Filter and sort bookings
    const filteredBookings = bookings
        .filter(b => {
            const matchesSearch = b.car.toLowerCase().includes(searchTerm.toLowerCase()) ||
                b.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                b.id.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === "all" || b.status.toLowerCase() === statusFilter.toLowerCase();
            return matchesSearch && matchesStatus;
        })
        .sort((a, b) => {
            if (sortOrder === "desc") return -1;
            return 1;
        });

    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
    const paginatedBookings = filteredBookings.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'text-green-400 bg-green-400/15';
            case 'pending': return 'text-yellow-400 bg-yellow-400/15';
            case 'completed': return 'text-blue-400 bg-blue-400/15';
            case 'cancelled': return 'text-red-400 bg-red-400/15';
            default: return 'text-gray-400 bg-gray-400/15';
        }
    };

    const statusCounts = {
        all: bookings.length,
        active: bookings.filter(b => b.status === "Active").length,
        pending: bookings.filter(b => b.status === "Pending").length,
        completed: bookings.filter(b => b.status === "Completed").length,
        cancelled: bookings.filter(b => b.status === "Cancelled").length,
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Booking Management
                    </h1>
                    <p className="text-gray-400 mt-1">Manage and track all vehicle reservations • Live Data</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs font-medium text-green-400">Real-time Sync</span>
                    </div>
                    <ExportMenu onExport={(format) => exportData(bookings, 'bookings', format)} />
                    <button className="admin-btn admin-btn-primary">
                        <Plus size={16} />
                        New Booking
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
                >
                    <p className="text-2xl font-bold text-white">{statusCounts.active}</p>
                    <p className="text-sm text-gray-400">Active Rentals</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20"
                >
                    <p className="text-2xl font-bold text-white">{statusCounts.pending}</p>
                    <p className="text-sm text-gray-400">Pending Approval</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <p className="text-2xl font-bold text-white">{statusCounts.completed}</p>
                    <p className="text-sm text-gray-400">Completed</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
                >
                    <p className="text-2xl font-bold text-white">${stats?.revenue?.today?.toLocaleString() || '0'}</p>
                    <p className="text-sm text-gray-400">Today's Revenue</p>
                </motion.div>
            </div>

            {/* Filters */}
            <div className="admin-card p-4">
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search by ID, customer, or vehicle..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="admin-input pl-11"
                        />
                    </div>

                    {/* Status Filter */}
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

            {/* Bookings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {paginatedBookings.map((booking, index) => (
                        <motion.div
                            key={booking.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.05 }}
                            className="admin-card p-6 cursor-pointer group"
                            onClick={() => setSelectedBooking(booking)}
                        >
                            {/* Header */}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="text-xs text-gray-500 font-mono">{booking.id}</span>
                                    <h3 className="font-bold text-lg text-white mt-1">{booking.car}</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(booking.status)}`}>
                                    {booking.status}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="space-y-3 mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400">
                                        <User size={14} />
                                    </div>
                                    <span className="text-sm text-gray-300">{booking.user}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                                        <Calendar size={14} />
                                    </div>
                                    <span className="text-sm text-gray-300">{booking.dates}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                                        <DollarSign size={14} />
                                    </div>
                                    <span className="text-sm font-bold text-white">{booking.total}</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-white/5">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setSelectedBooking(booking); }}
                                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium text-white transition-colors"
                                >
                                    <Eye size={14} />
                                    Details
                                </button>
                                {booking.status === "Pending" && (
                                    <>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); updateBookingStatus(booking.id, "Active"); }}
                                            className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500 hover:text-white transition-colors"
                                            title="Approve"
                                        >
                                            <CheckCircle size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); updateBookingStatus(booking.id, "Cancelled"); }}
                                            className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                            title="Reject"
                                        >
                                            <XCircle size={16} />
                                        </button>
                                    </>
                                )}
                                {booking.status === "Active" && (
                                    <>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); updateBookingStatus(booking.id, "Completed"); }}
                                            className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-colors"
                                            title="Mark as Completed/Returned"
                                        >
                                            <CheckCircle size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); updateBookingStatus(booking.id, "Cancelled"); }}
                                            className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                            title="Cancel Booking"
                                        >
                                            <XCircle size={16} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Empty State */}
            {paginatedBookings.length === 0 && (
                <div className="admin-card p-12 text-center">
                    <Calendar size={48} className="mx-auto text-gray-600 mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">No bookings found</h3>
                    <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredBookings.length)} of {filteredBookings.length} bookings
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

            {/* Modal */}
            <AnimatePresence>
                {selectedBooking && (
                    <BookingModal
                        booking={selectedBooking}
                        onClose={() => setSelectedBooking(null)}
                        onUpdate={updateBookingStatus}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
