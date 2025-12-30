"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AdminContext = createContext();

// Helper function for safe localStorage access
const safeLocalStorage = {
    getItem: (key) => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(key);
        }
        return null;
    },
    setItem: (key, value) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(key, value);
        }
    }
};

export function AdminProvider({ children }) {
    const [stats, setStats] = useState({
        revenue: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
        bookings: { active: 0, pending: 0, completed: 0, cancelled: 0 },
        users: { total: 0, newToday: 0, active: 0, premium: 0 },
        fleet: { total: 0, available: 0, rented: 0, maintenance: 0 },
    });
    const [activities, setActivities] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [chartData, setChartData] = useState([]);
    const [weeklyData, setWeeklyData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    // Settings state
    const [settings, setSettings] = useState({
        platformName: 'NextGen Drive',
        supportEmail: 'support@nextgen.com',
        currency: 'USD',
        timezone: 'America/New_York',
        enableTax: true,
        taxRate: 10,
        enableNotifications: true,
        emailNotifications: true,
        smsNotifications: false,
        maintenanceMode: false,
        twoFactorAuth: true,
        sessionTimeout: 30,
        apiRateLimit: 1000,
    });

    // Calculate Stats from Real Data
    const calculateStats = useCallback(() => {
        try {
            const users = JSON.parse(localStorage.getItem('nextgen_users_db') || '[]');
            const fleet = JSON.parse(localStorage.getItem('nextgen_fleet') || '[]');
            const bookings = JSON.parse(localStorage.getItem('nextgen_bookings') || '[]');
            const notifications = JSON.parse(localStorage.getItem('nextgen_notifications') || '[]');

            // Revenue Calculation (Mock logic based on bookings total string "$500")
            let revenueDraft = { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 };

            // Bookings Stats
            let bookingStats = { active: 0, pending: 0, completed: 0, cancelled: 0 };
            bookings.forEach(b => {
                if (b.status === 'Active') bookingStats.active++;
                else if (b.status === 'Pending') bookingStats.pending++;
                else if (b.status === 'Completed') bookingStats.completed++;
                else if (b.status === 'Cancelled' || b.status === "Refused") bookingStats.cancelled++;

                // Add to revenue (Very simplified)
                const amount = parseInt(b.total.replace('$', '').replace(',', '') || '0');
                revenueDraft.thisMonth += amount; // Treat all as this month for simplicity in demo
            });

            // User Stats
            let userStats = { total: users.length, newToday: 0, active: 0, premium: 0 };
            users.forEach(u => {
                // Check if joined today
                if (new Date(u.joinedDate).toDateString() === new Date().toDateString()) {
                    userStats.newToday++;
                }
                userStats.active++; // Assume all are active
                if (u.role === 'admin' || u.membership === 'premium') userStats.premium++;
            });

            // Fleet Stats
            let fleetStats = { total: fleet.length, available: 0, rented: 0, maintenance: 0 };
            fleet.forEach(c => {
                if (c.available === true) fleetStats.available++;
                else if (c.available === false) fleetStats.rented++; // Assuming false means rented
                // Need a way to distinguish maintenance from rented if fleet object supports it
            });

            setStats({
                revenue: revenueDraft,
                bookings: bookingStats,
                users: userStats,
                fleet: fleetStats
            });

            // Update Activities from Bookings/Users
            // In a real app we would query an activity log table. Here we can generate from recent bookings/users
            const recentBookings = bookings.slice(0, 5).map(b => ({
                type: 'booking',
                title: 'New Booking',
                desc: `${b.car} - ${b.status}`,
                user: b.user,
                time: new Date().toISOString(), // Mock time as we don't have created_at on booking object yet
                id: b.id
            }));
            setActivities(recentBookings);

        } catch (error) {
            console.error("Error calculating admin stats:", error);
        }
    }, []);

    // Initialize data
    useEffect(() => {
        const initializeData = () => {
            calculateStats();

            // Mock Chart Data
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const currentMonth = new Date().getMonth();
            setChartData(months.slice(0, currentMonth + 1).map((name, index) => ({
                name,
                revenue: Math.floor(Math.random() * 30000) + 20000 + index * 2000, // Keep random for history
                bookings: Math.floor(Math.random() * 150) + 100 + index * 10,
                users: Math.floor(Math.random() * 100) + 50 + index * 15,
            })));

            setWeeklyData(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(name => ({
                name,
                bookings: Math.floor(Math.random() * 50) + 20,
                revenue: Math.floor(Math.random() * 5000) + 2000,
            })));

            setIsLoading(false);
        };

        // Load saved settings
        const savedSettings = safeLocalStorage.getItem('nextgen_admin_settings');
        if (savedSettings) {
            try {
                setSettings(JSON.parse(savedSettings));
            } catch (e) {
                console.error('Failed to parse saved settings');
            }
        }

        initializeData();
    }, [calculateStats]);

    // Real-time updates simulation (Polling) + Custom Events
    useEffect(() => {
        // Immediate update on new booking
        const handleNewBooking = (e) => {
            calculateStats();
            setLastUpdated(new Date());
            // Add to activities
            const booking = e.detail;
            if (booking) {
                setActivities(prev => [{
                    type: 'booking',
                    title: 'New Booking',
                    desc: `${booking.car} - ${booking.status}`,
                    user: booking.user,
                    time: new Date().toISOString(),
                    id: booking.id
                }, ...prev].slice(0, 20));

                // Add notification
                setNotifications(prev => [{
                    id: `notif-${Date.now()}`,
                    type: 'booking',
                    title: 'New Booking Received',
                    message: `${booking.user} booked ${booking.car}`,
                    time: new Date().toISOString(),
                    unread: true
                }, ...prev].slice(0, 50));
            }
        };

        // Immediate update on new user registration  
        const handleNewUser = () => {
            calculateStats();
            setLastUpdated(new Date());
        };

        // Listen for storage changes (cross-tab)
        const handleStorageChange = (e) => {
            if (e.key === 'nextgen_users_db' || e.key === 'nextgen_bookings') {
                calculateStats();
                setLastUpdated(new Date());
            }
        };

        window.addEventListener('newBooking', handleNewBooking);
        window.addEventListener('newUser', handleNewUser);
        window.addEventListener('storage', handleStorageChange);

        // Polling interval for real-time feel
        const interval = setInterval(() => {
            calculateStats(); // Re-read localStorage
            setLastUpdated(new Date());
        }, 5000); // Update every 5 seconds

        return () => {
            window.removeEventListener('newBooking', handleNewBooking);
            window.removeEventListener('newUser', handleNewUser);
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(interval);
        };
    }, [calculateStats]);

    // Save settings to localStorage
    const updateSettings = useCallback((newSettings) => {
        setSettings(prev => {
            const updated = { ...prev, ...newSettings };
            safeLocalStorage.setItem('nextgen_admin_settings', JSON.stringify(updated));
            return updated;
        });
    }, []);

    // Mark notification as read
    const markNotificationRead = useCallback((id) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, unread: false } : n)
        );
    }, []);

    // Mark all notifications as read
    const markAllNotificationsRead = useCallback(() => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    }, []);

    // Clear notification
    const clearNotification = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    // Add new activity
    const addActivity = useCallback((activity) => {
        const newActivity = {
            ...activity,
            id: `act-${Date.now()}`,
            time: new Date().toISOString(),
        };
        setActivities(prev => [newActivity, ...prev].slice(0, 20));
        // Note: Activities not persisted to LS in this simplified version, only in-memory + generated from bookings
    }, []);

    // Refresh data manual
    const refreshData = useCallback(() => {
        setIsLoading(true);
        setTimeout(() => {
            calculateStats();
            setLastUpdated(new Date());
            setIsLoading(false);
        }, 500);
    }, [calculateStats]);

    // Generate report
    const generateReport = useCallback((type) => {
        const reportData = {
            generated: new Date().toISOString(),
            type,
            stats,
            chartData,
        };
        console.log('Report generated:', reportData);
        return reportData;
    }, [stats, chartData]);

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <AdminContext.Provider value={{
            // Data
            stats,
            activities,
            notifications,
            chartData,
            weeklyData,
            settings,
            isLoading,
            lastUpdated,
            unreadCount,

            // Actions
            updateSettings,
            markNotificationRead,
            markAllNotificationsRead,
            clearNotification,
            addActivity,
            refreshData,
            generateReport,
        }}>
            {children}
        </AdminContext.Provider>
    );
}

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};
