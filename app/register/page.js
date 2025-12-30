"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Mail, Lock, CheckCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext/AuthContext";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password) {
            setError("Please fill in all fields");
            return;
        }

        const result = signup(name, email, password);
        if (!result.success) {
            setError(result.error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 py-24">
            <div className="bg-[#0f172a] absolute inset-0 -z-10" />
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-600 rounded-full blur-[100px]" />
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-12"
            >
                {/* Left Side - Benefits */}
                <div className="flex-1 space-y-6 hidden md:block border-r border-white/10 pr-12">
                    <h2 className="text-3xl font-bold">Join the Future</h2>
                    <p className="text-gray-400">Create an account to unlock exclusive benefits.</p>

                    <ul className="space-y-4">
                        {["Digital Key Access", "AI Trip Planning", "Member-only Rates", "Priority Support"].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <CheckCircle size={20} className="text-[var(--accent)]" />
                                <span className="font-medium text-gray-200">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Side - Form */}
                <div className="flex-1">
                    <h1 className="text-2xl font-bold mb-6">Create Account</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && <div className="text-red-400 text-sm bg-red-500/10 p-2 rounded-lg text-center">{error}</div>}

                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-[#0b1121]/50 border border-white/10 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-[var(--primary)] text-white"
                            />
                            <User size={18} className="absolute left-3 top-3.5 text-gray-500" />
                        </div>

                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#0b1121]/50 border border-white/10 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-[var(--primary)] text-white"
                            />
                            <Mail size={18} className="absolute left-3 top-3.5 text-gray-500" />
                        </div>

                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#0b1121]/50 border border-white/10 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-[var(--primary)] text-white"
                            />
                            <Lock size={18} className="absolute left-3 top-3.5 text-gray-500" />
                        </div>

                        <div className="text-xs text-gray-400">
                            By signing up, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
                        </div>

                        <button className="w-full bg-[var(--primary)] hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/25">
                            Sign Up
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-400 text-sm">
                        Already have an account? <Link href="/login" className="text-[var(--primary)] hover:underline font-medium">Log In</Link>
                    </p>
                </div>

            </motion.div>
        </div>
    );
}
