"use client";

import Link from "next/link";
import { useSeniorMode } from "../../context/SeniorModeContext";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { Eye, EyeOff, Menu, X, Car } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const { isSeniorMode, toggleSeniorMode } = useSeniorMode();
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-black/20 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link href="/" className="flex items-center gap-2">
                                <Car className="h-8 w-8 text-[var(--accent)]" />
                                <span className="font-bold text-xl tracking-tighter text-white">
                                    NextGen<span className="text-[var(--primary)]">Drive</span>
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-8">
                                <Link href="/" className="hover:text-[var(--accent)] transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                                <Link href="/catalog" className="hover:text-[var(--accent)] transition-colors px-3 py-2 rounded-md text-sm font-medium">Fleet</Link>
                                <Link href="/services" className="hover:text-[var(--accent)] transition-colors px-3 py-2 rounded-md text-sm font-medium">Services</Link>
                                <Link href="/about" className="hover:text-[var(--accent)] transition-colors px-3 py-2 rounded-md text-sm font-medium">About</Link>
                            </div>
                        </div>

                        {/* Right Side Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {/* Senior Mode Toggle */}
                            <button
                                onClick={toggleSeniorMode}
                                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors text-sm"
                                aria-label="Toggle Senior Mode"
                            >
                                {isSeniorMode ? <EyeOff size={18} /> : <Eye size={18} />}
                                <span>{isSeniorMode ? "Senior Mode On" : "Senior Mode"}</span>
                            </button>

                            {user ? (
                                <div className="flex items-center gap-4">
                                    <Link href="/account" className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white overflow-hidden border border-white/20">
                                            {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : user.name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium text-white">{user.name}</span>
                                    </Link>

                                    {user.role === 'admin' && (
                                        <Link href="/admin/dashboard" className="bg-[var(--accent)] text-black px-4 py-2 rounded-lg font-bold text-sm">
                                            Admin
                                        </Link>
                                    )}
                                </div>
                            ) : (
                                <Link href="/login" className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                                    Sign In
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center gap-2">
                            <button
                                onClick={toggleSeniorMode}
                                className="p-2 text-white/80"
                                aria-label="Toggle Senior Mode Mobile"
                            >
                                {isSeniorMode ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="bg-white/10 p-2 rounded-md text-white hover:bg-white/20"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-[var(--background)] pt-20 px-4 md:hidden"
                    >
                        <div className="flex flex-col space-y-4">
                            <Link href="/" className="text-lg font-medium border-b border-white/10 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                            <Link href="/catalog" className="text-lg font-medium border-b border-white/10 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Fleet</Link>
                            <Link href="/services" className="text-lg font-medium border-b border-white/10 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                            <Link href="/about" className="text-lg font-medium border-b border-white/10 pb-2" onClick={() => setIsMobileMenuOpen(false)}>About</Link>

                            {user ? (
                                <div className="pt-4 border-t border-white/10 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-400">Signed in as</span>
                                        <Link href="/account" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                                            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] overflow-hidden">
                                                {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : user.name.charAt(0)}
                                            </div>
                                            <span className="text-white font-bold">{user.name}</span>
                                        </Link>
                                    </div>

                                    <Link href="/account" className="block w-full bg-white/5 hover:bg-white/10 text-white text-center py-3 rounded-xl font-medium transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                                        Manage Profile
                                    </Link>

                                    {user.role === 'admin' && (
                                        <Link href="/admin/dashboard" className="block w-full bg-[var(--accent)] text-black text-center py-3 rounded-xl font-bold" onClick={() => setIsMobileMenuOpen(false)}>
                                            Admin Dashboard
                                        </Link>
                                    )}
                                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full bg-red-500/20 text-red-200 py-3 rounded-xl font-bold">
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <Link href="/login" className="bg-[var(--primary)] w-full py-3 rounded-xl font-bold mt-4 text-center block" onClick={() => setIsMobileMenuOpen(false)}>
                                    Sign In / Register
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
