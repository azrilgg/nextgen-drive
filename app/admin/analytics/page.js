"use client";

import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Legend, RadialBarChart, RadialBar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, Car, Calendar, Download, RefreshCw, Filter, ArrowUpRight, ArrowDownRight, Target, Award, Percent, Clock, MapPin, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin } from "../../../context/AdminContext";
import ExportMenu from "../../../components/Admin/ExportMenu";
import { exportToPDF, exportToCSV, exportToJSON } from "../../../utils/exportUtils";

// KPI Card Component
function KPICard({ title, value, change, changeType, icon: Icon, color, delay = 0 }) {
    const isPositive = changeType === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay * 0.1 }}
            className={`p-5 rounded-2xl bg-gradient-to-br from-${color}-500/10 to-${color}-500/5 border border-${color}-500/20 relative overflow-hidden group`}
        >
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full bg-${color}-500/10 group-hover:scale-150 transition-transform duration-500`} />
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-${color}-500/15 text-${color}-400`}>
                        <Icon size={18} />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {change}%
                    </div>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{value}</p>
                <p className="text-xs text-gray-500">{title}</p>
            </div>
        </motion.div>
    );
}

// Progress Ring Component
function ProgressRing({ percentage, color, size = 120, strokeWidth = 12, label }) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="transform -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={strokeWidth}
                    />
                    <motion.circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{percentage}%</span>
                </div>
            </div>
            <p className="text-sm text-gray-400 mt-2">{label}</p>
        </div>
    );
}

export default function AnalyticsPage() {
    const { stats, chartData, weeklyData, isLoading, refreshData } = useAdmin();
    const [dateRange, setDateRange] = useState('month');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Chart colors
    const COLORS = {
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#06b6d4',
    };

    // Revenue by vehicle type data
    const revenueByType = [
        { name: 'Electric', value: 45000, fill: COLORS.primary },
        { name: 'Hybrid', value: 28000, fill: COLORS.success },
        { name: 'Luxury', value: 35000, fill: COLORS.secondary },
        { name: 'SUV', value: 22000, fill: COLORS.warning },
    ];

    // Monthly comparison data
    const monthlyComparison = [
        { month: 'Jan', thisYear: 42000, lastYear: 35000 },
        { month: 'Feb', thisYear: 38000, lastYear: 32000 },
        { month: 'Mar', thisYear: 52000, lastYear: 40000 },
        { month: 'Apr', thisYear: 48000, lastYear: 45000 },
        { month: 'May', thisYear: 61000, lastYear: 48000 },
        { month: 'Jun', thisYear: 72000, lastYear: 55000 },
        { month: 'Jul', thisYear: 68000, lastYear: 60000 },
        { month: 'Aug', thisYear: 75000, lastYear: 58000 },
        { month: 'Sep', thisYear: 82000, lastYear: 65000 },
        { month: 'Oct', thisYear: 78000, lastYear: 70000 },
        { month: 'Nov', thisYear: 88000, lastYear: 72000 },
        { month: 'Dec', thisYear: 95000, lastYear: 80000 },
    ];

    // Hourly booking distribution
    const hourlyData = [
        { hour: '6am', bookings: 12 },
        { hour: '8am', bookings: 45 },
        { hour: '10am', bookings: 78 },
        { hour: '12pm', bookings: 65 },
        { hour: '2pm', bookings: 82 },
        { hour: '4pm', bookings: 95 },
        { hour: '6pm', bookings: 88 },
        { hour: '8pm', bookings: 56 },
        { hour: '10pm', bookings: 28 },
    ];

    // Customer demographics
    const demographics = [
        { age: '18-24', users: 15 },
        { age: '25-34', users: 35 },
        { age: '35-44', users: 28 },
        { age: '45-54', users: 15 },
        { age: '55+', users: 7 },
    ];

    // Top locations
    const topLocations = [
        { city: 'New York', bookings: 458, revenue: 125000 },
        { city: 'Los Angeles', bookings: 392, revenue: 98000 },
        { city: 'Miami', bookings: 287, revenue: 75000 },
        { city: 'Chicago', bookings: 234, revenue: 62000 },
        { city: 'San Francisco', bookings: 198, revenue: 58000 },
    ];

    if (!mounted) {
        return (
            <div className="p-8 flex items-center justify-center min-h-screen">
                <RefreshCw className="w-8 h-8 animate-spin text-[var(--primary)]" />
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            Analytics Dashboard
                        </h1>
                        <span className="px-3 py-1 bg-green-500/15 border border-green-500/30 text-green-400 rounded-full text-xs font-bold">
                            New
                        </span>
                    </div>
                    <p className="text-gray-400">Deep insights into your business performance</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Date Range Selector */}
                    <div className="flex items-center gap-1 p-1 bg-white/5 rounded-xl">
                        {['week', 'month', 'quarter', 'year'].map((range) => (
                            <button
                                key={range}
                                onClick={() => setDateRange(range)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${dateRange === range
                                    ? 'bg-[var(--primary)] text-white'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {range.charAt(0).toUpperCase() + range.slice(1)}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={refreshData}
                        disabled={isLoading}
                        className="admin-btn admin-btn-secondary"
                    >
                        <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                        Refresh
                    </button>
                    <ExportMenu onExport={(format) => {
                        const analyticsData = [
                            { metric: 'Total Revenue', value: `$${stats?.revenue?.thisMonth?.toLocaleString() || 0}`, change: '+12.5%', period: dateRange },
                            { metric: 'Total Bookings', value: (stats?.bookings?.active + stats?.bookings?.completed) || 0, change: '+8.2%', period: dateRange },
                            { metric: 'New Users', value: stats?.users?.newToday || 0, change: '+15.3%', period: dateRange },
                            { metric: 'Fleet Utilization', value: `${Math.round((stats?.fleet?.rented / stats?.fleet?.total) * 100) || 0}%`, change: '+5.1%', period: dateRange },
                            { metric: 'Avg. Rental Days', value: '4.2 days', change: '+0.3', period: dateRange },
                            { metric: 'Customer Rating', value: '4.8/5', change: '+0.1', period: dateRange },
                        ];
                        const columns = [
                            { key: 'metric', label: 'Metric' },
                            { key: 'value', label: 'Value' },
                            { key: 'change', label: 'Change' },
                            { key: 'period', label: 'Period' },
                        ];
                        if (format === 'csv') exportToCSV(analyticsData, columns, 'nextgen_analytics');
                        else if (format === 'json') exportToJSON(analyticsData, 'nextgen_analytics');
                        else if (format === 'pdf') exportToPDF(analyticsData, columns, 'NextGen Drive Analytics Report', 'nextgen_analytics');
                    }} />
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                <KPICard
                    title="Total Revenue"
                    value={`$${(stats.revenue.thisMonth / 1000).toFixed(1)}K`}
                    change={12.5}
                    changeType="up"
                    icon={DollarSign}
                    color="green"
                    delay={0}
                />
                <KPICard
                    title="Total Bookings"
                    value={stats.bookings.active + stats.bookings.completed}
                    change={8.2}
                    changeType="up"
                    icon={Calendar}
                    color="blue"
                    delay={1}
                />
                <KPICard
                    title="New Users"
                    value={stats.users.newToday}
                    change={18.3}
                    changeType="up"
                    icon={Users}
                    color="purple"
                    delay={2}
                />
                <KPICard
                    title="Fleet Utilization"
                    value="78%"
                    change={5.1}
                    changeType="up"
                    icon={Car}
                    color="orange"
                    delay={3}
                />
                <KPICard
                    title="Avg. Rental Days"
                    value="3.2"
                    change={2.4}
                    changeType="down"
                    icon={Clock}
                    color="cyan"
                    delay={4}
                />
                <KPICard
                    title="Customer Rating"
                    value="4.9"
                    change={0.2}
                    changeType="up"
                    icon={Star}
                    color="yellow"
                    delay={5}
                />
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Comparison Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 admin-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Revenue Comparison</h3>
                            <p className="text-sm text-gray-500">This year vs last year</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500" />
                                <span className="text-gray-400">This Year</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-gray-500" />
                                <span className="text-gray-400">Last Year</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={monthlyComparison}>
                                <defs>
                                    <linearGradient id="gradientThisYear" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                    }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, '']}
                                />
                                <Area type="monotone" dataKey="thisYear" stroke={COLORS.primary} strokeWidth={3} fill="url(#gradientThisYear)" />
                                <Line type="monotone" dataKey="lastYear" stroke="#6b7280" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Revenue by Vehicle Type */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="admin-card p-6"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-white">Revenue by Type</h3>
                        <p className="text-sm text-gray-500">Vehicle category breakdown</p>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={revenueByType}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={4}
                                    dataKey="value"
                                >
                                    {revenueByType.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                    }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, '']}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-2 mt-4">
                        {revenueByType.map((item) => (
                            <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                                    <span className="text-sm text-gray-400">{item.name}</span>
                                </div>
                                <span className="text-sm font-bold text-white">${(item.value / 1000).toFixed(0)}K</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Hourly Booking Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="admin-card p-6"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-white">Peak Hours</h3>
                        <p className="text-sm text-gray-500">Booking distribution by time</p>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={hourlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                <XAxis dataKey="hour" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Bar dataKey="bookings" fill={COLORS.secondary} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Performance Metrics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="admin-card p-6"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-white">Performance Metrics</h3>
                        <p className="text-sm text-gray-500">Key performance indicators</p>
                    </div>
                    <div className="flex justify-around">
                        <ProgressRing percentage={78} color={COLORS.primary} label="Fleet Utilization" />
                        <ProgressRing percentage={92} color={COLORS.success} label="On-Time Delivery" />
                    </div>
                </motion.div>

                {/* Top Locations */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="admin-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Top Locations</h3>
                            <p className="text-sm text-gray-500">By booking volume</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {topLocations.slice(0, 4).map((location, index) => (
                            <div key={location.city} className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                    #{index + 1}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <MapPin size={12} className="text-gray-500" />
                                        <p className="text-sm font-medium text-white">{location.city}</p>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/10 rounded-full mt-2">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                                            style={{ width: `${(location.bookings / topLocations[0].bookings) * 100}%` }}
                                        />
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-white">{location.bookings}</p>
                                    <p className="text-xs text-gray-500">bookings</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Customer Demographics */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="admin-card p-6"
            >
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-white">Customer Demographics</h3>
                        <p className="text-sm text-gray-500">User distribution by age group</p>
                    </div>
                </div>
                <div className="grid grid-cols-5 gap-4">
                    {demographics.map((demo, index) => (
                        <div key={demo.age} className="text-center">
                            <div className="relative mx-auto w-16 h-32 bg-white/5 rounded-xl overflow-hidden mb-2">
                                <motion.div
                                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-purple-500"
                                    initial={{ height: 0 }}
                                    animate={{ height: `${demo.users}%` }}
                                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                                />
                            </div>
                            <p className="text-sm font-medium text-white">{demo.users}%</p>
                            <p className="text-xs text-gray-500">{demo.age}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
