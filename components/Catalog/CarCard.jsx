"use client";

import { motion } from "framer-motion";
import { Gauge, Users, Briefcase, Star, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CarCard({ car }) {
    // car prop: { name, type, image, price, rating, specs: { hp, seats, luggage }, transmission, fuel }

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-xl"
        >
            {/* Badge */}
            <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10">
                    {car.type}
                </span>
            </div>

            {/* Rating */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-medium text-white">{car.rating}</span>
            </div>

            {/* Image Container */}
            <div className="relative h-48 w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-60 z-10" />
                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{car.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{car.transmission} • {car.fuel}</p>

                {/* Pricing */}
                <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-2xl font-bold text-[var(--primary)]">${car.price}</span>
                    <span className="text-sm text-gray-500">/day</span>
                </div>

                {/* Specs - Revealed on Hover */}
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    whileHover={{ height: "auto", opacity: 1 }}
                    className="overflow-hidden"
                >
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
                        <div className="flex flex-col items-center gap-1">
                            <Gauge size={16} className="text-[var(--accent)]" />
                            <span className="text-xs text-gray-300">{car.specs.hp} HP</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Users size={16} className="text-[var(--accent)]" />
                            <span className="text-xs text-gray-300">{car.specs.seats} Seats</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Briefcase size={16} className="text-[var(--accent)]" />
                            <span className="text-xs text-gray-300">{car.specs.luggage} Bags</span>
                        </div>
                    </div>
                </motion.div>

                {/* Always visible button (or revealed/highlighted on hover) */}
                <Link href={`/catalog/${car.id}`} className="block w-full mt-4 bg-white/10 hover:bg-[var(--primary)] text-white font-medium py-3 rounded-xl transition-all border border-white/10 hover:border-transparent text-center">
                    View Details
                </Link>

            </div>
        </motion.div>
    );
}
