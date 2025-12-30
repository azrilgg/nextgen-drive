"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { useBookings } from "../../context/BookingContext";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Camera, Save, Calendar, Clock, MapPin, Car, Shield, ChevronRight, LogOut, Settings, CreditCard, Bell } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AccountPage() {
    const { user, updateUser, logout } = useAuth();
    const { bookings } = useBookings();
    const router = useRouter();
    const fileInputRef = useRef(null);

    // Initial State
    const [activeTab, setActiveTab] = useState("profile"); // 'profile', 'bookings', 'notifications'
    const [isEditing, setIsEditing] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        bio: "",
        avatar: ""
    });

    useEffect(() => {
        if (!user) {
            router.push("/login");
            return;
        }
        setFormData({
            name: user.name || "",
            phone: user.phone || "",
            bio: user.bio || "Car enthusiast & premium traveller.",
            avatar: user.avatar || null
        });
    }, [user, router]);

    // Handle File Upload (Simulated)
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, avatar: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        updateUser(formData);
        setIsEditing(false);
    };

    const userBookings = bookings.filter(b => b.user === user?.name).sort((a, b) => new Date(b.date) - new Date(a.date));

    if (!user) return null;

    return (
        <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Sidebar Navigation */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 bg-[#111827] border border-white/10 rounded-2xl flex flex-col items-center text-center"
                    >
                        <div className="relative mb-4 group">
                            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-500/20 group-hover:border-blue-500 transition-colors">
                                {formData.avatar ? (
                                    <img src={formData.avatar} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                                        {user.name.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute bottom-0 right-0 p-2 bg-blue-500 hover:bg-blue-400 rounded-full text-white shadow-lg transition-transform hover:scale-110"
                            >
                                <Camera size={14} />
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                        </div>
                        <h2 className="text-xl font-bold text-white">{user.name}</h2>
                        <p className="text-gray-400 text-sm mt-1">{user.email}</p>
                        <div className="mt-4 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs text-blue-400 border border-blue-500/20">
                            <Shield size={12} />
                            Verified Member
                        </div>
                    </motion.div>

                    {/* Navigation Menu */}
                    <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden">
                        {[
                            { id: 'profile', label: 'Profile Settings', icon: User },
                            { id: 'bookings', label: 'My Bookings', icon: Calendar },
                            { id: 'notifications', label: 'Notifications', icon: Bell },
                            { id: 'payment', label: 'Payment Methods', icon: CreditCard },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center justify-between p-4 text-sm font-medium transition-all ${activeTab === item.id
                                        ? 'bg-blue-600/10 text-blue-400 border-l-4 border-blue-500'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon size={18} />
                                    {item.label}
                                </div>
                                <ChevronRight size={16} className={`transition-transform ${activeTab === item.id ? 'rotate-90' : ''}`} />
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 p-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-2xl transition-colors font-bold"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-9">
                    <AnimatePresence mode="wait">
                        {activeTab === 'profile' && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h1 className="text-2xl font-bold">Profile Settings</h1>
                                        <p className="text-gray-400 text-sm">Update your personal information and public profile.</p>
                                    </div>
                                    {!isEditing ? (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center gap-2 transition-colors"
                                        >
                                            <Settings size={18} />
                                            Edit Profile
                                        </button>
                                    ) : (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setIsEditing(false)}
                                                className="px-4 py-2 bg-transparent hover:bg-white/5 rounded-xl text-gray-400 font-medium transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-medium flex items-center gap-2 transition-colors"
                                            >
                                                <Save size={18} />
                                                Save Changes
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#111827] border border-white/10 rounded-2xl p-8">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Full Name</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                disabled={!isEditing}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Email Address</label>
                                            <div className="relative">
                                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                                <input
                                                    type="email"
                                                    value={user.email}
                                                    disabled
                                                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-gray-400 cursor-not-allowed"
                                                />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                                <Shield size={10} /> Email verification is managed by security team.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Phone Number</label>
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                disabled={!isEditing}
                                                placeholder="+1 (555) 000-0000"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Bio / Notes</label>
                                            <textarea
                                                value={formData.bio}
                                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                                disabled={!isEditing}
                                                rows={3}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors resize-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'bookings' && (
                            <motion.div
                                key="bookings"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between">
                                    <h1 className="text-2xl font-bold">My Bookings</h1>
                                    <Link href="/catalog" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                                        Browse New Cars
                                    </Link>
                                </div>

                                {userBookings.length === 0 ? (
                                    <div className="text-center py-20 bg-[#111827] border border-white/10 rounded-2xl">
                                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Car size={32} className="text-gray-600" />
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2">No bookings yet</h3>
                                        <p className="text-gray-500 max-w-sm mx-auto mb-6">You haven't made any reservations. Explore our fleet to find your perfect ride.</p>
                                        <Link href="/catalog" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-colors">
                                            Explore Fleet
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid gap-4">
                                        {userBookings.map((booking) => (
                                            <div key={booking.id} className="p-6 bg-[#111827] border border-white/10 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center group hover:border-blue-500/30 transition-colors">
                                                <div className="w-full md:w-32 h-24 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                                                    <Car size={32} className="text-gray-500" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                                                                booking.status === 'Completed' ? 'bg-blue-500/20 text-blue-400' :
                                                                    booking.status === 'Cancelled' ? 'bg-red-500/20 text-red-400' :
                                                                        'bg-yellow-500/20 text-yellow-400'
                                                            }`}>
                                                            {booking.status}
                                                        </span>
                                                        <span className="text-xs text-gray-500 font-mono">#{booking.id}</span>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-white mb-2">{booking.car}</h3>
                                                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar size={14} />
                                                            {booking.dates}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-white font-medium">
                                                            <CreditCard size={14} />
                                                            {booking.total}
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="w-full md:w-auto px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white font-medium transition-colors">
                                                    View Details
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {(activeTab === 'notifications' || activeTab === 'payment') && (
                            <motion.div
                                key="coming-soon"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="flex flex-col items-center justify-center py-20 bg-[#111827] border border-white/10 rounded-2xl"
                            >
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <Clock size={32} className="text-blue-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Coming Soon</h3>
                                <p className="text-gray-500">This feature is currently under development.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
