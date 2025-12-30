"use client";

import { useState } from "react";
import { FileText, Download, Calendar, Filter, BarChart3, TrendingUp, DollarSign, Users, Car, Clock, ChevronRight, Eye, Trash2, Share2, Mail, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "../../../context/AdminContext";

export default function ReportsPage() {
    const { stats, generateReport } = useAdmin();
    const [selectedType, setSelectedType] = useState("all");
    const [dateRange, setDateRange] = useState("month");

    const reportTemplates = [
        {
            id: 1,
            title: "Revenue Report",
            description: "Comprehensive revenue analysis with trends and projections",
            icon: DollarSign,
            color: "green",
            lastGenerated: "Dec 29, 2024",
            type: "financial",
        },
        {
            id: 2,
            title: "Fleet Performance",
            description: "Vehicle utilization, maintenance, and availability metrics",
            icon: Car,
            color: "blue",
            lastGenerated: "Dec 28, 2024",
            type: "operational",
        },
        {
            id: 3,
            title: "User Analytics",
            description: "Customer demographics, behavior, and retention analysis",
            icon: Users,
            color: "purple",
            lastGenerated: "Dec 27, 2024",
            type: "analytics",
        },
        {
            id: 4,
            title: "Booking Summary",
            description: "Detailed booking statistics and conversion rates",
            icon: Calendar,
            color: "orange",
            lastGenerated: "Dec 26, 2024",
            type: "operational",
        },
        {
            id: 5,
            title: "Performance Dashboard",
            description: "Key performance indicators and goal tracking",
            icon: BarChart3,
            color: "cyan",
            lastGenerated: "Dec 25, 2024",
            type: "analytics",
        },
        {
            id: 6,
            title: "Monthly Summary",
            description: "Executive overview of all business metrics",
            icon: TrendingUp,
            color: "pink",
            lastGenerated: "Dec 01, 2024",
            type: "financial",
        },
    ];

    const recentReports = [
        { id: 1, name: "Revenue_Report_Dec2024.pdf", type: "PDF", size: "2.4 MB", date: "Dec 29, 2024", status: "Ready" },
        { id: 2, name: "Fleet_Performance_Q4.xlsx", type: "Excel", size: "1.8 MB", date: "Dec 28, 2024", status: "Ready" },
        { id: 3, name: "User_Analytics_2024.pdf", type: "PDF", size: "3.2 MB", date: "Dec 27, 2024", status: "Ready" },
        { id: 4, name: "Booking_Summary_Week52.csv", type: "CSV", size: "856 KB", date: "Dec 26, 2024", status: "Ready" },
    ];

    const filteredTemplates = selectedType === "all"
        ? reportTemplates
        : reportTemplates.filter(r => r.type === selectedType);

    const getIconBgClass = (color) => {
        const classes = {
            green: 'bg-green-500/15 text-green-400',
            blue: 'bg-blue-500/15 text-blue-400',
            purple: 'bg-purple-500/15 text-purple-400',
            orange: 'bg-orange-500/15 text-orange-400',
            cyan: 'bg-cyan-500/15 text-cyan-400',
            pink: 'bg-pink-500/15 text-pink-400',
        };
        return classes[color] || classes.blue;
    };

    const handleGenerate = (template) => {
        generateReport(template.title);
        // Show success notification
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Reports Center
                    </h1>
                    <p className="text-gray-400 mt-1">Generate and manage business reports</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Date Range */}
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="admin-input admin-select w-auto"
                    >
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="quarter">This Quarter</option>
                        <option value="year">This Year</option>
                    </select>
                    <button className="admin-btn admin-btn-primary">
                        <FileText size={16} />
                        Create Custom Report
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <p className="text-2xl font-bold text-white">24</p>
                    <p className="text-sm text-gray-400">Reports This Month</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
                >
                    <p className="text-2xl font-bold text-white">8</p>
                    <p className="text-sm text-gray-400">Scheduled Reports</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
                >
                    <p className="text-2xl font-bold text-white">6</p>
                    <p className="text-sm text-gray-400">Report Templates</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20"
                >
                    <p className="text-2xl font-bold text-white">156 MB</p>
                    <p className="text-sm text-gray-400">Storage Used</p>
                </motion.div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 p-1 bg-white/5 rounded-xl w-fit">
                {['all', 'financial', 'operational', 'analytics'].map((type) => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedType === type
                                ? 'bg-[var(--primary)] text-white'
                                : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                ))}
            </div>

            {/* Report Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredTemplates.map((template, index) => {
                        const Icon = template.icon;
                        return (
                            <motion.div
                                key={template.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.05 }}
                                className="admin-card p-6 group cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 rounded-xl ${getIconBgClass(template.color)}`}>
                                        <Icon size={22} />
                                    </div>
                                    <span className="text-xs text-gray-500">{template.lastGenerated}</span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{template.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">{template.description}</p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleGenerate(template)}
                                        className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[var(--primary)] hover:bg-blue-600 rounded-xl text-sm font-medium text-white transition-colors"
                                    >
                                        <Download size={16} />
                                        Generate
                                    </button>
                                    <button className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
                                        <Clock size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Recent Reports */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="admin-card overflow-hidden"
            >
                <div className="p-6 border-b border-white/10">
                    <h3 className="text-lg font-bold text-white">Recent Reports</h3>
                    <p className="text-sm text-gray-500">Your generated reports</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>File Name</th>
                                <th>Type</th>
                                <th>Size</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentReports.map((report) => (
                                <tr key={report.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${report.type === 'PDF' ? 'bg-red-500/15 text-red-400' :
                                                    report.type === 'Excel' ? 'bg-green-500/15 text-green-400' :
                                                        'bg-blue-500/15 text-blue-400'
                                                }`}>
                                                <FileText size={16} />
                                            </div>
                                            <span className="font-medium text-white">{report.name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${report.type === 'PDF' ? 'bg-red-500/15 text-red-400' :
                                                report.type === 'Excel' ? 'bg-green-500/15 text-green-400' :
                                                    'bg-blue-500/15 text-blue-400'
                                            }`}>
                                            {report.type}
                                        </span>
                                    </td>
                                    <td className="text-gray-400">{report.size}</td>
                                    <td className="text-gray-400">{report.date}</td>
                                    <td>
                                        <span className="px-3 py-1 bg-green-500/15 text-green-400 rounded-full text-xs font-bold">
                                            {report.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors" title="View">
                                                <Eye size={16} />
                                            </button>
                                            <button className="p-2 rounded-lg bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 transition-colors" title="Download">
                                                <Download size={16} />
                                            </button>
                                            <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors" title="Share">
                                                <Share2 size={16} />
                                            </button>
                                            <button className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors" title="Delete">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
