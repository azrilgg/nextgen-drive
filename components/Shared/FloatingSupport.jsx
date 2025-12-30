"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingSupport() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-24 md:bottom-10 right-6 z-50 flex flex-col items-end gap-3">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="flex flex-col gap-3"
                    >
                        <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-600 transition-colors">
                            <MessageCircle size={20} />
                            <span className="font-medium">WhatsApp</span>
                        </button>
                        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
                            <Phone size={20} />
                            <span className="font-medium">Call Support</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white p-4 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
                aria-label="Contact Support"
            >
                <MessageCircle size={28} />
            </button>
        </div>
    );
}
