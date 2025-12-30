"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileSpreadsheet, FileJson, FileText, Check, ChevronDown } from "lucide-react";

export default function ExportMenu({ onExport, disabled = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [exporting, setExporting] = useState(null);
    const menuRef = useRef(null);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleExport = async (format) => {
        setExporting(format);
        try {
            await onExport(format);
            // Show success briefly
            setTimeout(() => {
                setExporting(null);
                setIsOpen(false);
            }, 1000);
        } catch (error) {
            console.error("Export failed:", error);
            setExporting(null);
        }
    };

    const exportOptions = [
        {
            id: 'csv',
            label: 'Excel (CSV)',
            icon: FileSpreadsheet,
            color: 'text-green-400',
            description: 'Compatible with Excel, Google Sheets'
        },
        {
            id: 'pdf',
            label: 'PDF Document',
            icon: FileText,
            color: 'text-red-400',
            description: 'Print-ready format'
        },
        {
            id: 'json',
            label: 'JSON Data',
            icon: FileJson,
            color: 'text-blue-400',
            description: 'Raw data for developers'
        },
    ];

    return (
        <div ref={menuRef} className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                disabled={disabled}
                className="admin-btn admin-btn-secondary group"
            >
                <Download size={16} className="group-hover:animate-bounce" />
                Export
                <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-64 bg-[#1a2332] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                    >
                        <div className="p-3 border-b border-white/10 bg-white/5">
                            <p className="text-sm font-medium text-white">Export Data</p>
                            <p className="text-xs text-gray-500">Choose your preferred format</p>
                        </div>

                        <div className="p-2">
                            {exportOptions.map((option) => {
                                const Icon = option.icon;
                                const isExporting = exporting === option.id;

                                return (
                                    <button
                                        key={option.id}
                                        onClick={() => handleExport(option.id)}
                                        disabled={exporting !== null}
                                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-left group disabled:opacity-50"
                                    >
                                        <div className={`p-2 rounded-lg bg-white/5 ${option.color} group-hover:bg-white/10 transition-colors`}>
                                            {isExporting ? (
                                                <Check size={18} className="text-green-400 animate-pulse" />
                                            ) : (
                                                <Icon size={18} />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-white">
                                                {isExporting ? 'Exported!' : option.label}
                                            </p>
                                            <p className="text-xs text-gray-500">{option.description}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="p-3 border-t border-white/10 bg-white/5">
                            <p className="text-xs text-gray-500 text-center">
                                Files are generated client-side
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
