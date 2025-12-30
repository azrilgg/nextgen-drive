"use client";

import { useState } from "react";
import CarCard from "../../components/Catalog/CarCard";
import { useFleet } from "../../context/FleetContext";
import { Search, Filter } from "lucide-react";

export default function CatalogPage() {
    const { fleet } = useFleet();
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const filteredCars = fleet.filter(car => {
        const matchesFilter = filter === "All" || car.type.includes(filter) || car.fuel === filter;
        const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const categories = ["All", "Electric Sport", "Luxury SUV", "Super Sport", "EV", "Hybrid"];

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Premium Fleet</h1>
                    <p className="text-gray-400 max-w-xl">Choose from our exclusive collection of high-performance electric and luxury vehicles.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    {/* Search */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search model..."
                            className="pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl w-full focus:outline-none focus:border-[var(--primary)] transition-colors"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search className="absolute left-3 top-3.5 text-gray-500" size={18} />
                    </div>

                    {/* Filter Dropdown (Custom styled) */}
                    <div className="relative group">
                        <button className="flex items-center justify-between gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl min-w-[160px] text-left hover:bg-white/10 transition-colors">
                            <span>{filter}</span>
                            <Filter size={16} className="text-gray-500" />
                        </button>
                        <div className="absolute top-full mt-2 w-full bg-[#1e293b] border border-white/10 rounded-xl shadow-xl overflow-hidden hidden group-hover:block z-20">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className="block w-full text-left px-4 py-2 text-sm hover:bg-[var(--primary)] hover:text-white transition-colors"
                                    onClick={() => setFilter(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredCars.length > 0 ? (
                    filteredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20 text-gray-500">
                        <p className="text-xl">No vehicles found matching your criteria.</p>
                        <button
                            onClick={() => { setFilter("All"); setSearch("") }}
                            className="mt-4 text-[var(--accent)] hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}
