import { motion } from "framer-motion";
import SearchBar from "./SearchBar";
import ThreeBackground from "./ThreeBackground";
import { Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Hero({ onOpenAI }) {
    const [aiQuery, setAiQuery] = useState("");

    const handleAISubmit = (e) => {
        e.preventDefault();
        if (aiQuery.trim() && onOpenAI) {
            onOpenAI(aiQuery);
            setAiQuery("");
        }
    };

    return (
        <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">

            {/* Background Media */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-black/60 z-10" />
                <div className="absolute inset-0 bg-[#0f172a]/70 z-10" />

                {/* Three.js Background Layer */}
                <div className="absolute inset-0 z-0 h-full w-full">
                    <ThreeBackground />
                </div>

                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2560&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-10 mix-blend-overlay absolute inset-0 pointer-events-none"
                />
            </div>

            <div className="relative z-20 container mx-auto px-4 text-center pointer-events-auto">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium text-[var(--accent)] mb-6">
                        The Future of Mobility
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
                        Drive the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Extraordinary</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Experience the thrill of next-gen electric and luxury vehicles. AI-powered booking, digital key access, and premium support.
                    </p>

                    {/* AI Quick Search */}
                    <div className="max-w-xl mx-auto mb-12 relative z-30">
                        <form onSubmit={handleAISubmit} className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity" />
                            <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 transition-all focus-within:bg-white/15 focus-within:border-white/30">
                                <div className="pl-4 pr-3 text-blue-400 animate-pulse">
                                    <Sparkles size={20} />
                                </div>
                                <input
                                    type="text"
                                    value={aiQuery}
                                    onChange={(e) => setAiQuery(e.target.value)}
                                    placeholder="Ask AI: 'Find me a fast sports car for weekend...'"
                                    className="flex-1 bg-transparent border-none text-white placeholder-gray-400 focus:outline-none text-sm md:text-base py-2"
                                />
                                <button
                                    type="submit"
                                    className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 font-medium text-sm px-4"
                                >
                                    Ask AI <ArrowRight size={16} />
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>

                <SearchBar />

            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
            </motion.div>

        </section>
    );
}
