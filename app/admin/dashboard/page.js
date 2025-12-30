"use client";

import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { DollarSign, UserCheck, Car, Activity, Users, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Calendar, Clock, Zap, Target, RefreshCw, Download, Filter, MoreHorizontal, ChevronRight, MapPin, Star, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from "../../../context/AdminContext";
import Link from "next/link";
import ExportMenu from "../../../components/Admin/ExportMenu";
import { exportToPDF, exportToCSV, exportToJSON } from "../../../utils/exportUtils";

// Animated Number Component
function AnimatedNumber({ value, prefix = "", suffix = "" }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const steps = 30;
        const increment = value / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setDisplayValue(value);
                clearInterval(timer);
            } else {
                setDisplayValue(Math.floor(current));
            }
        }, 20);

        return () => clearInterval(timer);
    }, [value]);

    return <span>{prefix}{displayValue.toLocaleString()}{suffix}</span>;
}

// Stat Card Component
function StatCard({ title, value, icon: Icon, color, trend, trendValue, delay = 0 }) {
    const isPositive = trend === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay * 0.1, duration: 0.5 }}
            className={`stat-card ${color} group cursor-pointer`}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`stat-icon ${color}`}>
                    <Icon size={22} />
                </div>
                <div className={`stat-trend ${isPositive ? 'up' : 'down'}`}>
                    {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    <span>{trendValue}</span>
                </div>
            </div>

            <div className="mb-1">
                <h3 className="stat-value">
                    <AnimatedNumber value={parseFloat(value.replace(/[^0-9.]/g, ''))} prefix={value.includes('$') ? '$' : ''} />
                </h3>
            </div>
            <p className="text-gray-400 text-sm font-medium">{title}</p>

            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-gray-500">View Details</span>
                <ChevronRight size={14} className="text-gray-500" />
            </div>
        </motion.div>
    );
}

// Activity Item Component
function ActivityItem({ activity, index }) {
    const getIcon = () => {
        switch (activity.type) {
            case 'booking': return <Calendar size={16} />;
            case 'user': return <Users size={16} />;
            case 'payment': return <DollarSign size={16} />;
            case 'alert': return <AlertCircle size={16} />;
            default: return <Activity size={16} />;
        }
    };

    const getColor = () => {
        switch (activity.type) {
            case 'booking': return 'activity-icon booking';
            case 'user': return 'activity-icon user';
            case 'payment': return 'activity-icon payment';
            case 'alert': return 'activity-icon alert';
            default: return 'activity-icon';
        }
    };

    const formatTime = (time) => {
        const date = new Date(time);
        const now = new Date();
        const diff = Math.floor((now - date) / 60000);

        if (diff < 1) return 'Just now';
        if (diff < 60) return `${diff}m ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
        return date.toLocaleDateString();
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="activity-item"
        >
            <div className={getColor()}>
                {getIcon()}
            </div>
            <div className="activity-content">
                <p className="activity-title">{activity.title}</p>
                <p className="activity-desc">{activity.desc}</p>
            </div>
            <span className="activity-time">{formatTime(activity.time)}</span>
        </motion.div>
    );
}

// Quick Action Button
function QuickAction({ icon: Icon, label, onClick, color }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-${color}-500/50 hover:bg-${color}-500/10 transition-all group`}
        >
            <div className={`p-3 rounded-xl bg-${color}-500/15 text-${color}-400 group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
            </div>
            <span className="text-xs font-medium text-gray-400 group-hover:text-white transition-colors">{label}</span>
        </button>
    );
}

export default function AdminDashboard() {
    const { stats, activities, chartData, weeklyData, isLoading, lastUpdated, refreshData } = useAdmin();
    const [chartPeriod, setChartPeriod] = useState('monthly');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Custom chart colors
    const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

    // Donut chart data
    const vehicleData = [
        { name: 'EV', value: 45 },
        { name: 'Hybrid', value: 25 },
        { name: 'Luxury', value: 20 },
        { name: 'SUV', value: 10 },
    ];

    // Top performing vehicles
    const topVehicles = [
        { name: 'Tesla Model S', bookings: 48, revenue: 9072, rating: 4.9 },
        { name: 'Porsche Taycan', bookings: 35, revenue: 8575, rating: 5.0 },
        { name: 'Range Rover', bookings: 28, revenue: 8960, rating: 4.8 },
        { name: 'Mercedes AMG GT', bookings: 22, revenue: 9900, rating: 4.9 },
    ];

    if (!mounted) {
        return (
            <div className="p-8 flex items-center justify-center min-h-screen">
                <RefreshCw className="w-8 h-8 animate-spin text-[var(--primary)]" />
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-8 space-y-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Dashboard Overview
                    </h1>
                    <p className="text-gray-400 mt-1">Welcome back, Admin. Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs font-medium text-green-400">Real-time Data</span>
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
                        const dashboardData = [
                            { metric: 'Total Revenue', value: `$${stats?.revenue?.thisMonth?.toLocaleString() || 0}`, category: 'Revenue' },
                            { metric: 'Active Rentals', value: stats?.bookings?.active || 0, category: 'Bookings' },
                            { metric: 'Total Users', value: stats?.users?.total || 0, category: 'Users' },
                            { metric: 'Fleet Size', value: stats?.fleet?.total || 0, category: 'Fleet' },
                            { metric: 'Available Cars', value: stats?.fleet?.available || 0, category: 'Fleet' },
                            { metric: 'Pending Bookings', value: stats?.bookings?.pending || 0, category: 'Bookings' },
                            { metric: 'New Users Today', value: stats?.users?.newToday || 0, category: 'Users' },
                        ];
                        const columns = [
                            { key: 'metric', label: 'Metric' },
                            { key: 'value', label: 'Value' },
                            { key: 'category', label: 'Category' },
                        ];
                        if (format === 'csv') exportToCSV(dashboardData, columns, 'nextgen_dashboard');
                        else if (format === 'json') exportToJSON(dashboardData, 'nextgen_dashboard');
                        else if (format === 'pdf') exportToPDF(dashboardData, columns, 'NextGen Drive Dashboard Report', 'nextgen_dashboard');
                    }} />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.revenue.thisMonth.toLocaleString()}`}
                    icon={DollarSign}
                    color="green"
                    trend="up"
                    trendValue="+12.5%"
                    delay={0}
                />
                <StatCard
                    title="Active Rentals"
                    value={stats.bookings.active.toString()}
                    icon={Car}
                    color="blue"
                    trend="up"
                    trendValue="+8.2%"
                    delay={1}
                />
                <StatCard
                    title="Total Users"
                    value={stats.users.total.toString()}
                    icon={Users}
                    color="purple"
                    trend="up"
                    trendValue="+18.3%"
                    delay={2}
                />
                <StatCard
                    title="Satisfaction Rate"
                    value="4.9"
                    icon={Star}
                    color="orange"
                    trend="up"
                    trendValue="+0.2"
                    delay={3}
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart - Takes 2 columns */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 chart-container"
                >
                    <div className="chart-header">
                        <div>
                            <h3 className="chart-title">Revenue Overview</h3>
                            <p className="text-sm text-gray-500">Monthly revenue performance</p>
                        </div>
                        <div className="chart-filter">
                            <button
                                onClick={() => setChartPeriod('weekly')}
                                className={`chart-filter-btn ${chartPeriod === 'weekly' ? 'active' : ''}`}
                            >
                                Week
                            </button>
                            <button
                                onClick={() => setChartPeriod('monthly')}
                                className={`chart-filter-btn ${chartPeriod === 'monthly' ? 'active' : ''}`}
                            >
                                Month
                            </button>
                            <button
                                onClick={() => setChartPeriod('yearly')}
                                className={`chart-filter-btn ${chartPeriod === 'yearly' ? 'active' : ''}`}
                            >
                                Year
                            </button>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                                    }}
                                    labelStyle={{ color: '#fff', fontWeight: 600 }}
                                    itemStyle={{ color: '#9ca3af' }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#3b82f6"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Vehicle Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="chart-container"
                >
                    <div className="chart-header">
                        <div>
                            <h3 className="chart-title">Fleet Distribution</h3>
                            <p className="text-sm text-gray-500">By vehicle type</p>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={vehicleData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {vehicleData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {vehicleData.map((item, index) => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                                <span className="text-xs text-gray-400">{item.name}</span>
                                <span className="text-xs font-bold text-white ml-auto">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Weekly Bookings Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="chart-container"
                >
                    <div className="chart-header">
                        <div>
                            <h3 className="chart-title">Weekly Bookings</h3>
                            <p className="text-sm text-gray-500">This week's activity</p>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        borderColor: '#374151',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Bar dataKey="bookings" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Top Vehicles */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="admin-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Top Vehicles</h3>
                            <p className="text-sm text-gray-500">Best performing this month</p>
                        </div>
                        <Link href="/admin/fleet" className="text-sm text-[var(--primary)] hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {topVehicles.map((vehicle, index) => (
                            <div key={vehicle.name} className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                    #{index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white truncate">{vehicle.name}</p>
                                    <p className="text-xs text-gray-500">{vehicle.bookings} bookings</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-green-400">${vehicle.revenue.toLocaleString()}</p>
                                    <div className="flex items-center gap-1 justify-end">
                                        <Star size={10} className="text-yellow-400" />
                                        <span className="text-xs text-gray-500">{vehicle.rating}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="admin-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                            <p className="text-sm text-gray-500">Latest updates</p>
                        </div>
                        <Link href="/admin/notifications" className="text-sm text-[var(--primary)] hover:underline">View All</Link>
                    </div>
                    <div className="activity-feed max-h-[300px] overflow-y-auto pr-2">
                        {activities.slice(0, 5).map((activity, index) => (
                            <ActivityItem key={activity.id} activity={activity} index={index} />
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Quick Status Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                            <CheckCircle size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.fleet.available}</p>
                            <p className="text-xs text-gray-400">Available Vehicles</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                            <Car size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.fleet.rented}</p>
                            <p className="text-xs text-gray-400">Currently Rented</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-yellow-500/15 text-yellow-400">
                            <Clock size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.bookings.pending}</p>
                            <p className="text-xs text-gray-400">Pending Approvals</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400">
                            <Users size={20} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">+{stats.users.newToday}</p>
                            <p className="text-xs text-gray-400">New Users Today</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
