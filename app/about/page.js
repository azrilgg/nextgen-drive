"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Leaf, Lightbulb, Heart, Users, Award, Globe, Zap, Shield, ArrowRight, Play, X, ChevronRight, Sparkles, Target, Rocket, Star, MapPin, Building, Calendar } from "lucide-react";
import Link from "next/link";

// Animated Counter Component
function AnimatedCounter({ value, suffix = "", prefix = "" }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            const numValue = parseInt(value.toString().replace(/\D/g, ''));
            const duration = 2000;
            const steps = 60;
            const increment = numValue / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= numValue) {
                    setCount(numValue);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}

// Parallax Image Component
function ParallaxImage({ src, alt, className }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    return (
        <motion.div ref={ref} style={{ y }} className={className}>
            <img src={src} alt={alt} className="w-full h-full object-cover" />
        </motion.div>
    );
}

// Team Member Card
function TeamMember({ member, index }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative group"
        >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Info Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/50 to-transparent flex flex-col justify-end p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <p className="text-white/80 text-sm mb-4">{member.bio}</p>
                    <div className="flex gap-3">
                        {member.social?.map((s, i) => (
                            <a
                                key={i}
                                href={s.url}
                                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors"
                            >
                                <s.icon size={18} className="text-white" />
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* Name Tag */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <h4 className="text-xl font-bold text-white">{member.name}</h4>
                    <p className="text-blue-400 text-sm font-medium">{member.role}</p>
                </div>
            </div>
        </motion.div>
    );
}

// Value Card with 3D Effect
function ValueCard({ value, index }) {
    const Icon = value.icon;

    return (
        <motion.div
            initial={{ opacity: 0, rotateY: -30 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
            }}
            className="relative group perspective-1000"
        >
            <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${value.gradient} border border-white/10 overflow-hidden`}>
                {/* Animated Background */}
                <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${value.glowColor}20 0%, transparent 70%)`
                    }}
                />

                {/* Icon */}
                <motion.div
                    className={`w-16 h-16 rounded-2xl ${value.iconBg} flex items-center justify-center mb-6 relative z-10`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                >
                    <Icon size={32} className={value.iconColor} />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed relative z-10">{value.description}</p>

                {/* Decorative Element */}
                <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/5 blur-xl" />
            </div>
        </motion.div>
    );
}

// Timeline Component
function MilestoneTimeline() {
    const milestones = [
        { year: "2024", title: "Founded", description: "NextGen Drive launches with 50 premium EVs in New York City", icon: Rocket },
        { year: "2024", title: "Expansion", description: "Expanded to 5 major cities with 200+ vehicles in our fleet", icon: MapPin },
        { year: "2025", title: "AI Integration", description: "Launched AI-powered booking and autonomous driving features", icon: Zap },
        { year: "2025", title: "Global Reach", description: "Now serving 12 cities with 500+ vehicles and 50,000 happy customers", icon: Globe },
    ];

    return (
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block" />

            <div className="space-y-12">
                {milestones.map((milestone, index) => {
                    const Icon = milestone.icon;
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative flex gap-8 items-start"
                        >
                            {/* Year Badge */}
                            <motion.div
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30 relative z-10"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                                <Icon size={28} className="text-white" />
                            </motion.div>

                            <div className="flex-1 pb-8">
                                <span className="text-blue-400 text-sm font-bold">{milestone.year}</span>
                                <h4 className="text-xl font-bold text-white mt-1 mb-2">{milestone.title}</h4>
                                <p className="text-gray-400">{milestone.description}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

// Partners Logo Slider
function PartnersSlider() {
    const partners = [
        { name: "Tesla", logo: "🚗" },
        { name: "Porsche", logo: "🏎️" },
        { name: "BMW", logo: "🚙" },
        { name: "Mercedes", logo: "✨" },
        { name: "Lucid", logo: "⚡" },
        { name: "Rivian", logo: "🛻" },
    ];

    return (
        <div className="relative overflow-hidden py-8">
            <motion.div
                className="flex gap-16"
                animate={{ x: [0, -1000] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                {[...partners, ...partners, ...partners].map((partner, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-2xl border border-white/10 flex-shrink-0"
                    >
                        <span className="text-4xl">{partner.logo}</span>
                        <span className="text-xl font-bold text-white/50">{partner.name}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export default function AboutPage() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

    const values = [
        {
            icon: Lightbulb,
            title: "Innovation First",
            description: "Constantly pushing boundaries with AI, autonomous safety features, and digital-first experiences that define the future of mobility.",
            gradient: "from-yellow-500/10 to-orange-500/5",
            iconBg: "bg-yellow-500/20",
            iconColor: "text-yellow-400",
            glowColor: "#eab308"
        },
        {
            icon: Heart,
            title: "Inclusivity",
            description: "Designing for all ages. Our 'Senior Mode' ensures that technology empowers every user, making premium car rental accessible to everyone.",
            gradient: "from-pink-500/10 to-rose-500/5",
            iconBg: "bg-pink-500/20",
            iconColor: "text-pink-400",
            glowColor: "#ec4899"
        },
        {
            icon: Leaf,
            title: "Sustainability",
            description: "Committed to a 100% electric and hybrid fleet to reduce carbon footprints without sacrificing performance or luxury.",
            gradient: "from-green-500/10 to-emerald-500/5",
            iconBg: "bg-green-500/20",
            iconColor: "text-green-400",
            glowColor: "#22c55e"
        },
    ];

    const stats = [
        { value: 500, suffix: "+", label: "Premium Vehicles" },
        { value: 50000, suffix: "+", label: "Happy Customers" },
        { value: 12, suffix: "", label: "Cities" },
        { value: 98, suffix: "%", label: "Satisfaction Rate" },
    ];

    const team = [
        {
            name: "Alex Chen",
            role: "CEO & Co-Founder",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
            bio: "Former Tesla engineer with a vision to democratize premium EV access."
        },
        {
            name: "Sarah Williams",
            role: "CTO",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
            bio: "AI specialist building the future of autonomous mobility experiences."
        },
        {
            name: "Marcus Johnson",
            role: "Head of Operations",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
            bio: "15 years in luxury hospitality, ensuring every ride is perfect."
        },
        {
            name: "Emily Zhang",
            role: "Head of Design",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
            bio: "Award-winning UX designer focused on accessible, beautiful experiences."
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <motion.section
                ref={heroRef}
                style={{ opacity: heroOpacity, scale: heroScale }}
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-[var(--background)]" />
                    <motion.div
                        className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-[100px]"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 8, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/30 rounded-full blur-[120px]"
                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 10, repeat: Infinity }}
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.div
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Sparkles size={16} />
                                Our Story
                            </motion.div>

                            <h1 className="text-5xl md:text-7xl font-bold mb-6">
                                Redefining
                                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    Motion
                                </span>
                            </h1>

                            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                                NextGen Drive was born from a simple vision: to make premium electric mobility
                                accessible, seamless, and sustainable for everyone.
                            </p>

                            <p className="text-gray-400 mb-10 leading-relaxed">
                                We started in 2024 with a small fleet of EVs and a dream. Today, we are the
                                leading high-tech car rental platform, combining AI-driven experiences with
                                the sheer joy of driving. We believe looking towards the future shouldn't
                                mean leaving anyone behind.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                        className="text-center md:text-left"
                                    >
                                        <p className="text-3xl md:text-4xl font-bold text-white">
                                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                        </p>
                                        <p className="text-sm text-gray-500">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Hero Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative aspect-square rounded-full overflow-hidden border-4 border-blue-500/20 shadow-2xl shadow-blue-900/40">
                                <img
                                    src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop"
                                    alt="Our Vision"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
                            </div>

                            {/* Floating Badges */}
                            <motion.div
                                className="absolute -top-4 -right-4 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <div className="flex items-center gap-2 text-white">
                                    <Leaf size={20} />
                                    <span className="font-bold">100% Green Fleet</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="absolute -bottom-4 -left-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            >
                                <div className="flex items-center gap-2 text-white">
                                    <Award size={20} />
                                    <span className="font-bold">Award Winning</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                        <motion.div
                            className="w-1.5 h-3 bg-white/50 rounded-full"
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </motion.section>

            {/* Values Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Core Values</h2>
                    <p className="text-gray-400 text-xl max-w-3xl mx-auto">
                        The principles that guide every decision we make and every experience we create.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <ValueCard key={value.title} value={value} index={index} />
                    ))}
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Journey</h2>
                        <p className="text-gray-400 text-xl">
                            From a small startup to the industry leader in premium EV rentals.
                        </p>
                    </motion.div>

                    <MilestoneTimeline />
                </div>
            </section>

            {/* Team Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Meet Our Team</h2>
                    <p className="text-gray-400 text-xl max-w-3xl mx-auto">
                        The passionate individuals driving the future of mobility.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <TeamMember key={member.name} member={member} index={index} />
                    ))}
                </div>
            </section>

            {/* Partners Section */}
            <section className="py-20 border-t border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h3 className="text-2xl font-bold text-white/50 mb-2">Trusted by Industry Leaders</h3>
                        <p className="text-gray-500">Our premium fleet partners</p>
                    </motion.div>

                    <PartnersSlider />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium mb-6"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Target size={16} />
                        Join Our Mission
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Experience the Future?
                    </h2>
                    <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
                        Join the NextGen Drive community and be part of the sustainable mobility revolution.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                href="/catalog"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                            >
                                Explore Our Fleet
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                href="/services"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                            >
                                View Services
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
