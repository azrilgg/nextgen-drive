"use client";

import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#0b1121] border-t border-white/5 pt-16 pb-24 md:pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-tighter">
                            NextGen<span className="text-[var(--primary)]">Drive</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Experience the future of car rentals today. AI-powered, seamless, and designed for everyone.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <Link href="#" className="text-gray-400 hover:text-[var(--primary)] transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="text-gray-400 hover:text-[var(--primary)] transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="text-gray-400 hover:text-[var(--primary)] transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="text-gray-400 hover:text-[var(--primary)] transition-colors"><Linkedin size={20} /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-lg mb-6">Explore</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link href="/catalog" className="hover:text-[var(--accent)] transition-colors">Electric Fleet</Link></li>
                            <li><Link href="/catalog" className="hover:text-[var(--accent)] transition-colors">Luxury Sports</Link></li>
                            <li><Link href="/catalog" className="hover:text-[var(--accent)] transition-colors">Family SUVs</Link></li>
                            <li><Link href="/services" className="hover:text-[var(--accent)] transition-colors">Chauffeur Service</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold text-lg mb-6">Support</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link href="/help" className="hover:text-[var(--accent)] transition-colors">Help Center</Link></li>
                            <li><Link href="/terms" className="hover:text-[var(--accent)] transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-[var(--accent)] transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/accessibility" className="hover:text-[var(--accent)] transition-colors">Senior Accessibility</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-[var(--primary)] shrink-0" size={18} />
                                <span>123 Innovation Blvd, Tech City, TC 90210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-[var(--primary)] shrink-0" size={18} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-[var(--primary)] shrink-0" size={18} />
                                <span>contact@nextgendrive.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} NextGen Drive. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
