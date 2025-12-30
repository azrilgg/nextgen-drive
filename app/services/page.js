"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Shield, Zap, Globe, Cpu, Clock, Award, ChevronRight, Sparkles, ArrowRight, Check, Star, MapPin, Headphones, Smartphone, Key, Battery, Gauge, Users, Play, X } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";

// Floating Particles Background
function ParticlesBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
                    initial={{
                        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                    }}
                    animate={{
                        y: [null, Math.random() * -500],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                />
            ))}
        </div>
    );
}

// 3D Tilt Card Component
function TiltCard({ children, className }) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        setRotateX((y - centerY) / 10);
        setRotateY((centerX - x) / 10);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transformStyle: "preserve-3d",
            }}
            className={`transition-transform duration-200 ${className}`}
        >
            {children}
        </motion.div>
    );
}

// Interactive Feature Card
function FeatureCard({ service, index, isExpanded, onToggle }) {
    const Icon = service.icon;

    return (
        <TiltCard>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                onClick={onToggle}
                className={`relative p-8 rounded-3xl cursor-pointer overflow-hidden group transition-all duration-500 ${isExpanded
                        ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50 shadow-2xl shadow-blue-500/20'
                        : 'bg-white/5 border border-white/10 hover:border-white/20'
                    }`}
            >
                {/* Animated Background Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${service.gradient}`} />

                {/* Icon with Pulse Effect */}
                <div className="relative z-10">
                    <motion.div
                        className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 relative`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <Icon size={32} className="text-white relative z-10" />
                        <motion.div
                            className={`absolute inset-0 rounded-2xl ${service.color}`}
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-4 leading-relaxed">{service.description}</p>

                    {/* Expanded Content */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="pt-4 border-t border-white/10 space-y-3">
                                    {service.features?.map((feature, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-3"
                                        >
                                            <Check size={16} className="text-green-400" />
                                            <span className="text-gray-300 text-sm">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Expand Indicator */}
                    <motion.div
                        className="flex items-center gap-2 mt-4 text-sm font-medium text-blue-400"
                        animate={{ x: isExpanded ? 0 : [0, 5, 0] }}
                        transition={{ duration: 1, repeat: isExpanded ? 0 : Infinity }}
                    >
                        {isExpanded ? "Click to collapse" : "Click to learn more"}
                        <ChevronRight size={16} className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </motion.div>
                </div>
            </motion.div>
        </TiltCard>
    );
}

// Premium Banner Component
function PremiumBanner() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
        >
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient-x" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJ2Mmgydi0yem0tMiAwaC0ydjJoMnYtMnptLTIgMGgtMnYyaDJ2LTJ6bTAgMGgtMnYyaDJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

            <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-4"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Sparkles size={16} />
                        Limited Time Offer
                    </motion.div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Get 30% Off Your First Rental
                    </h2>
                    <p className="text-white/80 text-lg max-w-lg">
                        Join NextGen Drive today and experience the future of premium car rental with exclusive member benefits.
                    </p>
                </div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                        href="/register"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-white/25 transition-all"
                    >
                        Claim Offer
                        <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </div>
        </motion.div>
    );
}

// Stats Counter Component
function StatsCounter() {
    const stats = [
        { value: "500+", label: "Premium Vehicles", icon: Gauge },
        { value: "50K+", label: "Happy Customers", icon: Users },
        { value: "24/7", label: "Support Available", icon: Headphones },
        { value: "4.9", label: "Customer Rating", icon: Star },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-center group overflow-hidden"
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                        <Icon size={32} className="mx-auto mb-4 text-blue-400 relative z-10" />
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 relative z-10">{stat.value}</h3>
                        <p className="text-gray-400 text-sm relative z-10">{stat.label}</p>
                    </motion.div>
                );
            })}
        </motion.div>
    );
}

// Process Timeline
function ProcessTimeline() {
    const steps = [
        { title: "Browse & Select", description: "Choose from our premium fleet of electric and luxury vehicles", icon: Smartphone },
        { title: "Book Instantly", description: "One-click booking with transparent pricing - no hidden fees", icon: Key },
        { title: "Digital Handover", description: "Receive your digital key via app - no paperwork needed", icon: Battery },
        { title: "Enjoy & Return", description: "Drive anywhere with 24/7 support, return hassle-free", icon: MapPin },
    ];

    return (
        <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden lg:block" />

            <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-8">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isEven = index % 2 === 0;

                    return (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Step Number */}
                            <motion.div
                                className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mx-auto mb-6 relative z-10 shadow-lg shadow-blue-500/30"
                                whileHover={{ scale: 1.2, rotate: 360 }}
                                transition={{ type: "spring" }}
                            >
                                {index + 1}
                            </motion.div>

                            <div className="text-center">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                                    <Icon size={28} className="text-blue-400" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                                <p className="text-gray-400 text-sm">{step.description}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

export default function ServicesPage() {
    const [expandedCard, setExpandedCard] = useState(null);
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const services = [
        {
            icon: Zap,
            title: "Instant EV Charging",
            description: "Access our exclusive network of superchargers. Free unlimited charging included with every electric rental.",
            color: "bg-gradient-to-br from-yellow-500 to-orange-500",
            gradient: "bg-gradient-to-br from-yellow-500/10 to-orange-500/5",
            features: [
                "300+ Supercharger locations nationwide",
                "Free unlimited charging for all EV rentals",
                "Real-time charger availability in app",
                "15-minute rapid charge capability"
            ]
        },
        {
            icon: Shield,
            title: "Premium Insurance",
            description: "Full coverage options including collision damage waiver, theft protection, and zero liability plans.",
            color: "bg-gradient-to-br from-blue-500 to-cyan-500",
            gradient: "bg-gradient-to-br from-blue-500/10 to-cyan-500/5",
            features: [
                "Zero deductible options available",
                "Personal accident insurance included",
                "Roadside assistance coverage",
                "Third-party liability protection"
            ]
        },
        {
            icon: Globe,
            title: "Cross-Border Travel",
            description: "Drive anywhere in the continent with our unlimited mileage and cross-border permits pre-approved.",
            color: "bg-gradient-to-br from-green-500 to-emerald-500",
            gradient: "bg-gradient-to-br from-green-500/10 to-emerald-500/5",
            features: [
                "Pre-approved travel to 30+ countries",
                "No mileage restrictions",
                "Multi-country toll pass included",
                "International roadside assistance"
            ]
        },
        {
            icon: Cpu,
            title: "AI Chauffeur Mode",
            description: "Experience Level 4 autonomous driving on supported highways, or hire a professional human driver.",
            color: "bg-gradient-to-br from-purple-500 to-violet-500",
            gradient: "bg-gradient-to-br from-purple-500/10 to-violet-500/5",
            features: [
                "Advanced autopilot on select vehicles",
                "Professional chauffeur booking",
                "AI-powered route optimization",
                "Voice-controlled vehicle systems"
            ]
        },
        {
            icon: Clock,
            title: "24/7 Concierge",
            description: "Round-the-clock support for customized itineraries, hotel bookings, and roadside assistance.",
            color: "bg-gradient-to-br from-red-500 to-rose-500",
            gradient: "bg-gradient-to-br from-red-500/10 to-rose-500/5",
            features: [
                "Personal travel planning assistance",
                "Restaurant & hotel reservations",
                "Real-time traffic & route updates",
                "Emergency support in 15+ languages"
            ]
        },
        {
            icon: Award,
            title: "Volt Rewards Program",
            description: "Earn 'Volt Points' with every mile. Redeem for upgrades, free days, and exclusive merchandise.",
            color: "bg-gradient-to-br from-orange-500 to-amber-500",
            gradient: "bg-gradient-to-br from-orange-500/10 to-amber-500/5",
            features: [
                "Earn 1 point per dollar spent",
                "Free vehicle upgrades at 500 points",
                "Exclusive member-only rates",
                "VIP lounge access at airports"
            ]
        }
    ];

    return (
        <div ref={containerRef} className="min-h-screen relative">
            <ParticlesBackground />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    style={{ opacity }}
                    className="text-center mb-20"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6"
                    >
                        <Sparkles size={16} />
                        Premium Services
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-6"
                    >
                        World-Class
                        <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Services
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-xl max-w-3xl mx-auto"
                    >
                        We don't just rent cars. We provide a complete mobility ecosystem
                        designed for the modern traveler who demands excellence.
                    </motion.p>
                </motion.div>

                {/* Stats */}
                <StatsCounter />
            </section>

            {/* Services Grid */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What We Offer</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Click on any service to discover all the features included
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <FeatureCard
                            key={service.title}
                            service={service}
                            index={index}
                            isExpanded={expandedCard === index}
                            onToggle={() => setExpandedCard(expandedCard === index ? null : index)}
                        />
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From booking to return, we've made every step seamless
                    </p>
                </motion.div>

                <ProcessTimeline />
            </section>

            {/* Premium Banner */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <PremiumBanner />
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Experience Premium Mobility?
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
                        Join thousands of satisfied customers who've chosen NextGen Drive for their premium car rental needs.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                href="/catalog"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                            >
                                Browse Fleet
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                            >
                                Learn More
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
