"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useFleet } from "../../../context/FleetContext";
import { Star, Shield, Zap, Gauge, Users, Briefcase, Calendar, Check, ArrowLeft } from "lucide-react";
import Link from "next/link";
import useCartStore from "../../../context/useCartStore";
import { motion } from "framer-motion";
import { useBookings } from "../../../context/BookingContext";
import { useAuth } from "../../../context/AuthContext/AuthContext";

export default function CarDetailPage() {
    const { id } = useParams();
    const { fleet } = useFleet();
    const car = fleet.find(c => c.id === parseInt(id));
    const { addToCart } = useCartStore();
    const { addBooking } = useBookings();
    const { user } = useAuth();
    const [days, setDays] = useState(3);
    const [success, setSuccess] = useState(false);

    if (!car) return <div className="min-h-screen pt-32 text-center">Car not found</div>;

    const total = car.price * days;

    const handleBooking = () => {
        addToCart({ ...car, days });

        // Create a real booking record for Admin Dashboard
        const newBooking = {
            id: `BK-${Date.now()}`,
            user: user ? user.name : "Guest User",
            car: car.name,
            dates: `${new Date().toLocaleDateString()} - ${new Date(Date.now() + days * 86400000).toLocaleDateString()}`,
            status: "Pending",
            total: `$${(total * 1.1).toFixed(0)}`, // Including tax
            statusColor: "yellow"
        };
        addBooking(newBooking);

        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <Link href="/catalog" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} /> Back to Fleet
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Visuals */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                            <img src={car.image} alt={car.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                                <span className="text-[var(--accent)] font-bold tracking-wider uppercase text-sm">{car.type}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-blue-500/30 transition-colors">
                                <Gauge size={24} className="mx-auto mb-2 text-blue-400" />
                                <p className="text-xl font-bold">{car.specs.hp || 'N/A'}</p>
                                <p className="text-xs text-gray-500">Horsepower</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-red-500/30 transition-colors">
                                <Zap size={24} className="mx-auto mb-2 text-red-400" />
                                <p className="text-xl font-bold">{car.specs.acceleration || '3.1s'}</p>
                                <p className="text-xs text-gray-500">0-60 mph</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-orange-500/30 transition-colors">
                                <Briefcase size={24} className="mx-auto mb-2 text-orange-400" />
                                <p className="text-xl font-bold">{car.specs.luggage || '2'}</p>
                                <p className="text-xs text-gray-500">Luggage</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-green-500/30 transition-colors">
                                <Users size={24} className="mx-auto mb-2 text-green-400" />
                                <p className="text-xl font-bold">{car.specs.seats || '5'}</p>
                                <p className="text-xs text-gray-500">Seats</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-yellow-500/30 transition-colors">
                                <Gauge size={24} className="mx-auto mb-2 text-yellow-400" />
                                <p className="text-xl font-bold">{car.specs.topSpeed || '155 mph'}</p>
                                <p className="text-xs text-gray-500">Top Speed</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl text-center border border-white/5 hover:border-teal-500/30 transition-colors">
                                <Zap size={24} className="mx-auto mb-2 text-teal-400" />
                                <p className="text-xl font-bold">{car.specs.range || '300 mi'}</p>
                                <p className="text-xs text-gray-500">Range</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Booking & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
                                <div className="flex items-center gap-2">
                                    <Star className="text-yellow-400 fill-yellow-400" size={18} />
                                    <span className="font-bold">{car.rating}</span>
                                    <span className="text-gray-500">(128 reviews)</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-[var(--primary)]">${car.price}</p>
                                <p className="text-gray-400 text-sm">per day</p>
                            </div>
                        </div>

                        <div className="bg-[#1e293b]/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 mb-8">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <Calendar size={20} className="text-[var(--primary)]" /> Rental Period
                            </h3>

                            <div className="flex items-center gap-4 mb-6">
                                <button
                                    onClick={() => setDays(Math.max(1, days - 1))}
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl font-bold"
                                >-</button>
                                <div className="text-center flex-1">
                                    <div className="text-2xl font-bold">{days} Days</div>
                                    <div className="text-xs text-gray-400">Duration</div>
                                </div>
                                <button
                                    onClick={() => setDays(days + 1)}
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl font-bold"
                                >+</button>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-white/10">
                                <div className="flex justify-between text-gray-400">
                                    <span>Subtotal</span>
                                    <span>${car.price * days}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Tax (10%)</span>
                                    <span>${(car.price * days * 0.1).toFixed(0)}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold text-white pt-2">
                                    <span>Total</span>
                                    <span>${(car.price * days * 1.1).toFixed(0)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleBooking}
                                className="w-full mt-6 bg-[var(--primary)] hover:bg-[var(--primary-hover)] py-4 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                            >
                                {success ? <Check /> : <Shield size={20} />}
                                {success ? "Booked Successfully!" : "Book Now"}
                            </button>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-400 uppercase text-xs tracking-wider">Features Included</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {["Autopilot", "Premium Sound", "Heated Seats", "360° Camera", "Apple CarPlay", "Supercharging"].map(feat => (
                                    <div key={feat} className="flex items-center gap-2 text-sm text-gray-300">
                                        <Check size={16} className="text-green-400" /> {feat}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </div>
    );
}
