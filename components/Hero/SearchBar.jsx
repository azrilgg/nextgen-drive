"use client";

import { Search, Mic, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar() {
    const [activeTab, setActiveTab] = useState("Standard");
    const moods = ["Vacation", "Business", "Date Night", "Adventure"];

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-full max-w-4xl mx-auto mt-8"
        >
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">

                {/* Mood Tabs */}
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-thin">
                    {moods.map((mood) => (
                        <button
                            key={mood}
                            onClick={() => setActiveTab(mood)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === mood
                                    ? "bg-[var(--primary)] text-white shadow-lg shadow-blue-500/20"
                                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                                }`}
                        >
                            {mood}
                        </button>
                    ))}
                </div>

                {/* Search Input */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Sparkles className="h-5 w-5 text-[var(--accent)] group-focus-within:text-[var(--primary)] transition-colors" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-12 pr-12 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:bg-white/10 transition-all"
                        placeholder="Ask AI: 'Family car for 7 people, fuel-efficient'..."
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer hover:scale-110 transition-transform">
                        <div className="bg-[var(--primary)] p-2 rounded-lg">
                            <Search className="h-5 w-5 text-white" />
                        </div>
                    </div>
                </div>

                {/* Quick filters / context */}
                <div className="flex items-center gap-4 mt-4 text-xs text-gray-400 px-2">
                    <span className="flex items-center gap-1"><Mic size={14} /> Voice Search Available</span>
                    <span className="bg-white/5 px-2 py-1 rounded">Try: "Electric SUV for weekend trip"</span>
                </div>

            </div>
        </motion.div>
    );
}
