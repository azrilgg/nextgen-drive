"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [allUsers, setAllUsers] = useState([]);
    const router = useRouter();

    // Initialize users and check for logged-in user + Cross-tab sync
    useEffect(() => {
        const loadAuthData = () => {
            // Load All Users from fake DB
            const storedUsers = localStorage.getItem("nextgen_users_db");
            if (storedUsers) {
                setAllUsers(JSON.parse(storedUsers));
            } else {
                // Seed Admin User if DB is empty
                const adminUser = {
                    id: 'admin-001',
                    name: "Admin User",
                    email: "admin@nextgen.com",
                    password: "admin123", // In a real app, hash this!
                    role: "admin",
                    joinedDate: new Date().toISOString()
                };
                setAllUsers([adminUser]);
                localStorage.setItem("nextgen_users_db", JSON.stringify([adminUser]));
            }

            // Check for currently logged in session
            const storedUser = localStorage.getItem("nextgen_user_session");
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        loadAuthData();

        const handleStorageChange = (e) => {
            if (e.key === "nextgen_users_db" || e.key === "nextgen_user_session") {
                loadAuthData();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const signup = (name, email, password) => {
        // Check if user already exists
        if (allUsers.some(u => u.email === email)) {
            return { success: false, error: "Email already registered" };
        }

        const newUser = {
            id: `user-${Date.now()}`,
            name,
            email,
            password,
            role: "user",
            status: "Active",
            joinedDate: new Date().toISOString()
        };

        const updatedUsers = [...allUsers, newUser];
        setAllUsers(updatedUsers);
        localStorage.setItem("nextgen_users_db", JSON.stringify(updatedUsers));

        // Dispatch custom event for real-time admin updates
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('newUser', { detail: newUser }));
        }

        // Auto login after signup
        setUser(newUser);
        localStorage.setItem("nextgen_user_session", JSON.stringify(newUser));

        router.push("/catalog");
        return { success: true };
    };

    const login = (email, password) => {
        // Always read fresh from storage to avoid state stale issues
        const currentUsers = JSON.parse(localStorage.getItem("nextgen_users_db") || "[]");
        const foundUser = currentUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            // Check if user is banned
            if (foundUser.status === 'Banned' || foundUser.status === 'Suspended') {
                return { success: false, error: "Your account has been suspended. Please contact support." };
            }

            setUser(foundUser);
            localStorage.setItem("nextgen_user_session", JSON.stringify(foundUser));

            // Update state to match storage if needed
            setAllUsers(currentUsers);

            if (foundUser.role === 'admin') {
                router.push("/admin/dashboard");
            } else {
                router.push("/catalog");
            }
            return { success: true };
        }

        return { success: false, error: "Invalid credentials" };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("nextgen_user_session");
        router.push("/login");
    };

    const updateUser = (updatedData) => {
        if (!user) return;

        const updatedUser = { ...user, ...updatedData };
        setUser(updatedUser);
        localStorage.setItem("nextgen_user_session", JSON.stringify(updatedUser));

        // Update in allUsers array
        const updatedAllUsers = allUsers.map(u => u.id === user.id ? updatedUser : u);
        setAllUsers(updatedAllUsers);
        localStorage.setItem("nextgen_users_db", JSON.stringify(updatedAllUsers));

        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, allUsers, login, signup, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
