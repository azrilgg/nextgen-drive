"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useFleet } from "../../../context/FleetContext";
import { Edit, Trash2, Plus, Search, X, Car, DollarSign, Star, Fuel, Settings2, Users, Eye, MoreVertical, Filter, Download, ChevronLeft, ChevronRight, Zap, Battery, Gauge, Check, Save, RefreshCw, AlertTriangle, Image } from "lucide-react";
import { useState, useEffect } from "react";
import ExportMenu from "../../../components/Admin/ExportMenu";
import { exportData } from "../../../utils/exportUtils";

// Success Toast Component
function Toast({ message, type = "success", onClose }) {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-50 ${type === "success"
                ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                : type === "error"
                    ? "bg-gradient-to-r from-red-500 to-rose-600 text-white"
                    : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
                }`}
        >
            <div className={`p-2 rounded-full ${type === "success" ? "bg-white/20" : type === "error" ? "bg-white/20" : "bg-white/20"}`}>
                {type === "success" ? <Check size={18} /> : type === "error" ? <AlertTriangle size={18} /> : <Save size={18} />}
            </div>
            <div>
                <p className="font-bold">{type === "success" ? "Success!" : type === "error" ? "Error" : "Info"}</p>
                <p className="text-sm opacity-90">{message}</p>
            </div>
            <button onClick={onClose} className="ml-4 p-1 rounded-full hover:bg-white/20 transition-colors">
                <X size={16} />
            </button>
        </motion.div>
    );
}

// Delete Confirmation Modal
function DeleteConfirmModal({ car, onConfirm, onCancel }) {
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
                        <h3 className="text-lg font-bold text-white">Delete Vehicle</h3>
                        <p className="text-sm text-gray-500">This action cannot be undone</p>
                    </div>
                </div>
                <p className="text-gray-300 mb-6">
                    Are you sure you want to delete <span className="font-bold text-white">{car?.name}</span>?
                    This will permanently remove it from your fleet.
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
                        <Trash2 size={18} />
                        Delete
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

// Enhanced Edit/Add Modal Component
function VehicleModal({ vehicle, onClose, onSave, isEdit }) {
    const [formData, setFormData] = useState({
        name: vehicle?.name || "",
        type: vehicle?.type || "",
        price: vehicle?.price || "",
        transmission: vehicle?.transmission || "Auto",
        fuel: vehicle?.fuel || "EV",
        image: vehicle?.image || "",
        available: vehicle?.available !== undefined ? vehicle.available : true,
        rating: vehicle?.rating || 5.0,
        specs: {
            hp: vehicle?.specs?.hp || "",
            seats: vehicle?.specs?.seats || "",
            luggage: vehicle?.specs?.luggage || "",
            acceleration: vehicle?.specs?.acceleration || "",
            topSpeed: vehicle?.specs?.topSpeed || "",
            range: vehicle?.specs?.range || ""
        }
    });
    const [isSaving, setIsSaving] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        // Simulate save delay for UX
        await new Promise(resolve => setTimeout(resolve, 500));

        onSave(formData, vehicle?.id);
        setIsSaving(false);
        onClose();
    };

    const previewImage = formData.image || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2672&auto=format&fit=crop";

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111827] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
                {/* Header with Image Preview */}
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                    <img
                        src={previewImage}
                        alt="Vehicle Preview"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-lg transition-colors backdrop-blur-sm"
                    >
                        <X size={20} className="text-white" />
                    </button>
                    <div className="absolute bottom-4 left-6">
                        <h2 className="text-2xl font-bold text-white">
                            {isEdit ? "Edit Vehicle" : "Add New Vehicle"}
                        </h2>
                        <p className="text-sm text-gray-300">
                            {isEdit ? "Update vehicle information" : "Add a new vehicle to your fleet"}
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Vehicle Name *</label>
                            <input
                                required
                                placeholder="e.g. Tesla Model S Plaid"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="admin-input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Type *</label>
                            <input
                                required
                                placeholder="e.g. Electric Sport Sedan"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                className="admin-input"
                            />
                        </div>
                    </div>

                    {/* Image URL & Upload */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            <Image size={14} className="inline mr-2" />
                            Vehicle Image
                        </label>
                        <div className="flex gap-2">
                            <input
                                placeholder="https://... or upload image"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                className="admin-input flex-1"
                            />
                            <label className="cursor-pointer bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-colors flex items-center justify-center">
                                <Download size={18} className="text-blue-400" />
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setFormData({ ...formData, image: reader.result }); // Save Base64
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                            </label>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Paste a URL or upload a local image (saved as data).</p>
                    </div>

                    {/* Price, Transmission, Fuel */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                <DollarSign size={14} className="inline mr-1" />
                                Price/Day *
                            </label>
                            <input
                                required
                                type="number"
                                min="1"
                                placeholder="189"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="admin-input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Transmission</label>
                            <select
                                value={formData.transmission}
                                onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                                className="admin-input admin-select"
                            >
                                <option>Auto</option>
                                <option>Manual</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                <Zap size={14} className="inline mr-1" />
                                Fuel Type
                            </label>
                            <select
                                value={formData.fuel}
                                onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                                className="admin-input admin-select"
                            >
                                <option>EV</option>
                                <option>Hybrid</option>
                                <option>Gas</option>
                            </select>
                        </div>
                    </div>

                    {/* Specs */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-3 font-medium">Vehicle Specifications</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {/* HP */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Gauge size={18} className="text-blue-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-blue-400 transition-colors">Horsepower</label>
                                </div>
                                <input
                                    placeholder="e.g. 1020"
                                    value={formData.specs.hp || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, hp: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>

                            {/* Seats */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-green-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Users size={18} className="text-green-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-green-400 transition-colors">Seats</label>
                                </div>
                                <input
                                    placeholder="e.g. 5"
                                    value={formData.specs.seats || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, seats: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>

                            {/* Luggage */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-orange-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Settings2 size={18} className="text-orange-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-orange-400 transition-colors">Luggage</label>
                                </div>
                                <input
                                    placeholder="e.g. 3 Bags"
                                    value={formData.specs.luggage || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, luggage: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>

                            {/* Acceleration */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-red-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap size={18} className="text-red-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-red-400 transition-colors">0-60 mph</label>
                                </div>
                                <input
                                    placeholder="e.g. 1.99s"
                                    value={formData.specs.acceleration || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, acceleration: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>

                            {/* Top Speed */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-yellow-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Gauge size={18} className="text-yellow-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-yellow-400 transition-colors">Top Speed</label>
                                </div>
                                <input
                                    placeholder="e.g. 200 mph"
                                    value={formData.specs.topSpeed || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, topSpeed: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>

                            {/* Range */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-teal-500/50 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                    <Battery size={18} className="text-teal-400" />
                                    <label className="text-xs text-gray-500 group-focus-within:text-teal-400 transition-colors">Range</label>
                                </div>
                                <input
                                    placeholder="e.g. 400 mi"
                                    value={formData.specs.range || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, specs: { ...prev.specs, range: e.target.value } }))}
                                    className="w-full bg-transparent border-none outline-none text-lg font-bold text-white placeholder-white/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Availability Toggle */}
                    {isEdit && (
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                            <div>
                                <p className="font-medium text-white">Availability Status</p>
                                <p className="text-sm text-gray-500">Toggle if this vehicle is available for booking</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, available: !formData.available })}
                                className={`w-14 h-8 rounded-full relative transition-colors ${formData.available ? 'bg-green-500' : 'bg-gray-600'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-transform ${formData.available ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-white/10">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                            className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium text-white transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl font-bold text-white transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {isSaving ? (
                                <>
                                    <RefreshCw size={18} className="animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    {isEdit ? "Save Changes" : "Add Vehicle"}
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
}

export default function FleetPage() {
    const { fleet, addCar, updateCar, deleteCar, updateCarStatus, lastSaved, resetFleet } = useFleet();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [deleteConfirmCar, setDeleteConfirmCar] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [toast, setToast] = useState(null);
    const itemsPerPage = 8;

    const vehicleTypes = ["all", "EV", "Hybrid", "Gas"];

    const filteredFleet = fleet.filter(car => {
        const matchesSearch = car.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            car.type?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === "all" || car.fuel === filterType;
        return matchesSearch && matchesType;
    });

    const totalPages = Math.ceil(filteredFleet.length / itemsPerPage);
    const paginatedFleet = filteredFleet.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleSave = (data, id) => {
        if (id) {
            updateCar(id, data);
            setToast({ message: `${data.name} has been updated successfully`, type: "success" });
        } else {
            addCar(data);
            setToast({ message: `${data.name} has been added to fleet`, type: "success" });
        }
    };

    const handleDelete = (car) => {
        setDeleteConfirmCar(car);
    };

    const confirmDelete = () => {
        if (deleteConfirmCar) {
            deleteCar(deleteConfirmCar.id);
            setToast({ message: `${deleteConfirmCar.name} has been deleted`, type: "info" });
            setDeleteConfirmCar(null);
        }
    };

    const stats = {
        total: fleet.length,
        available: fleet.filter(c => c.available).length,
        rented: fleet.filter(c => !c.available).length,
        ev: fleet.filter(c => c.fuel === "EV").length,
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Fleet Management
                    </h1>
                    <p className="text-gray-400 mt-1">Manage your vehicle inventory • Auto-saved to storage</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs font-medium text-green-400">Auto-Save On</span>
                    </div>
                    <button
                        onClick={() => resetFleet()}
                        className="admin-btn admin-btn-secondary"
                        title="Reset to default fleet"
                    >
                        <RefreshCw size={16} />
                        Reset
                    </button>
                    <ExportMenu onExport={(format) => exportData(fleet, 'fleet', format)} />
                    <button
                        onClick={() => { setEditingVehicle(null); setIsModalOpen(true); }}
                        className="admin-btn admin-btn-primary"
                    >
                        <Plus size={16} />
                        Add Vehicle
                    </button>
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
                            <Car size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.total}</p>
                            <p className="text-xs text-gray-400">Total Vehicles</p>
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
                            <Zap size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.available}</p>
                            <p className="text-xs text-gray-400">Available</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                            <Battery size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.ev}</p>
                            <p className="text-xs text-gray-400">Electric Vehicles</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-orange-500/15 text-orange-400">
                            <Gauge size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.rented}</p>
                            <p className="text-xs text-gray-400">Currently Rented</p>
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
                            placeholder="Search vehicles..."
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            className="admin-input pl-11"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        {vehicleTypes.map((type) => (
                            <button
                                key={type}
                                onClick={() => { setFilterType(type); setCurrentPage(1); }}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterType === type
                                    ? 'bg-[var(--primary)] text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {type === "all" ? "All Types" : type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fleet Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {paginatedFleet.map((car, index) => (
                        <motion.div
                            key={car.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.03 }}
                            layout
                            className="admin-card overflow-hidden group"
                        >
                            {/* Image */}
                            <div className="relative h-40 overflow-hidden">
                                <img
                                    src={car.image}
                                    alt={car.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent" />

                                {/* Status Badge */}
                                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${car.available
                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                                    }`}>
                                    {car.available ? "Available" : "Rented"}
                                </div>

                                {/* Fuel Badge */}
                                <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-xs font-medium text-white flex items-center gap-1">
                                    {car.fuel === "EV" ? <Zap size={12} className="text-blue-400" /> : <Fuel size={12} className="text-orange-400" />}
                                    {car.fuel}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-4">
                                <h3 className="font-bold text-white text-lg mb-1">{car.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{car.type}</p>

                                {/* Specs */}
                                <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <Gauge size={12} />
                                        {car.specs?.hp || 'N/A'} HP
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Users size={12} />
                                        {car.specs?.seats || 'N/A'} Seats
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Star size={12} className="text-yellow-400" />
                                        {car.rating || 5.0}
                                    </span>
                                </div>

                                {/* Price & Actions */}
                                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                                    <div>
                                        <span className="text-2xl font-bold text-[var(--primary)]">${car.price}</span>
                                        <span className="text-xs text-gray-500">/day</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => updateCarStatus(car.id, !car.available)}
                                            className={`p-2 rounded-lg transition-colors ${car.available
                                                ? 'bg-green-500/15 text-green-400 hover:bg-green-500/25'
                                                : 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
                                                }`}
                                            title={car.available ? "Mark as Rented" : "Mark as Available"}
                                        >
                                            <Car size={16} />
                                        </button>
                                        <button
                                            onClick={() => { setEditingVehicle(car); setIsModalOpen(true); }}
                                            className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-blue-500/20 hover:text-blue-400 transition-colors"
                                            title="Edit"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(car)}
                                            className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Empty State */}
            {paginatedFleet.length === 0 && (
                <div className="admin-card p-12 text-center">
                    <Car size={48} className="mx-auto text-gray-600 mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">No vehicles found</h3>
                    <p className="text-gray-500 mb-6">Try adjusting your search or add a new vehicle</p>
                    <button
                        onClick={() => { setEditingVehicle(null); setIsModalOpen(true); }}
                        className="admin-btn admin-btn-primary"
                    >
                        <Plus size={16} />
                        Add First Vehicle
                    </button>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredFleet.length)} of {filteredFleet.length} vehicles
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

            {/* Vehicle Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <VehicleModal
                        vehicle={editingVehicle}
                        onClose={() => { setIsModalOpen(false); setEditingVehicle(null); }}
                        onSave={handleSave}
                        isEdit={!!editingVehicle}
                    />
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {deleteConfirmCar && (
                    <DeleteConfirmModal
                        car={deleteConfirmCar}
                        onConfirm={confirmDelete}
                        onCancel={() => setDeleteConfirmCar(null)}
                    />
                )}
            </AnimatePresence>

            {/* Toast Notifications */}
            <AnimatePresence>
                {toast && (
                    <Toast
                        message={toast.message}
                        type={toast.type}
                        onClose={() => setToast(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
