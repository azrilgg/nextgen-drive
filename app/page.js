"use client";

import Hero from "../components/Hero/Hero";
import CarCard from "../components/Catalog/CarCard";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useFleet } from "../context/FleetContext";
import {
  Zap, Shield, Clock, Cpu, Star, ArrowRight, ChevronRight, Play,
  MapPin, Users, Award, Sparkles, Car, Battery, Gauge, Key,
  MessageSquare, Send, Bot, CheckCircle, Globe, Headphones,
  CreditCard, Leaf, Smartphone, TrendingUp, Heart, ThumbsUp, X
} from "lucide-react";

import { useAuth } from "../context/AuthContext/AuthContext";

// --- Advanced AI Assistant Component ---
function AIAssistant({ isOpen, setIsOpen, initialMessage = null }) {
  const { fleet } = useFleet();
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm NextGen AI. I can help you find the perfect car, answer questions about our services, or guide you through booking. What are you looking for today?"
    }
  ]);

  // Update greeting when user loads
  useEffect(() => {
    if (user && messages.length === 1 && messages[0].role === 'assistant') {
      setMessages([{
        role: 'assistant',
        content: `Hi ${user.name.split(' ')[0]}! I'm NextGen AI. I can help you find the perfect car, answer questions about bookings, or check your account status. What are you looking for today?`
      }]);
    }
  }, [user]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Format currency
  const formatPrice = (price) => `$${price}`;

  // Smart Response Logic
  const generateResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();

    // --- 1. SPECIAL OCCASIONS (User Requested) ---

    // Business
    if (lowerInput.includes('business') || lowerInput.includes('corporate') || lowerInput.includes('meeting') || lowerInput.includes('work')) {
      const businessCars = fleet.filter(c => c.type.toLowerCase().includes('luxury') || c.type.toLowerCase().includes('sedan')).slice(0, 3);
      return {
        text: "Impress your clients and arrive in style. 💼 For business, I highly recommend our premium executive sedans:",
        cars: businessCars
      };
    }

    // Date Night
    if (lowerInput.includes('date') || lowerInput.includes('romantic') || lowerInput.includes('night out') || lowerInput.includes('dinner')) {
      const dateCars = fleet.filter(c => c.type.toLowerCase().includes('sport') || c.type.toLowerCase().includes('luxury') || c.type.toLowerCase().includes('coupe')).slice(0, 3);
      return {
        text: "Make it a night to remember! 🌹 For a perfect date night, check out our most stylish and romantic rides:",
        cars: dateCars
      };
    }

    // Adventure
    if (lowerInput.includes('adventure') || lowerInput.includes('off-road') || lowerInput.includes('nature') || lowerInput.includes('camping')) {
      const adventureCars = fleet.filter(c => c.type.toLowerCase().includes('suv') || c.type.toLowerCase().includes('crossover') || c.specs?.hp > 300).slice(0, 3);
      return {
        text: "Time to explore! 🏔️ For your adventure, you need power and space. These rugged SUVs are ready for any journey:",
        cars: adventureCars
      };
    }

    // Vacation
    if (lowerInput.includes('vacation') || lowerInput.includes('holiday') || lowerInput.includes('trip') || lowerInput.includes('travel')) {
      const vacationCars = fleet.filter(c => c.type.toLowerCase().includes('suv') || (c.specs?.seats && parseInt(c.specs.seats) > 4)).slice(0, 3);
      return {
        text: "Planning a getaway? 🏖️ For vacations, comfort and space are key. Here are our best cruisers for long trips:",
        cars: vacationCars
      };
    }

    // --- 2. STANDARD CATEGORIES ---

    // SUVs / Family (Fallback)
    if (lowerInput.includes('suv') || lowerInput.includes('family') || lowerInput.includes('spacious')) {
      const suvs = fleet.filter(c => c.type.toLowerCase().includes('suv') || c.type.toLowerCase().includes('crossover')).slice(0, 3);
      return {
        text: "For family trips and spacious comfort, our SUV collection is unbeatable. Here are my top recommendations:",
        cars: suvs
      };
    }

    if (lowerInput.includes('sport') || lowerInput.includes('fast') || lowerInput.includes('speed')) {
      const sports = fleet.filter(c => c.type.toLowerCase().includes('sport') || c.specs?.hp > 400).slice(0, 3);
      return {
        text: "Looking for adrenaline? 🏎️ Check out our high-performance sports cars:",
        cars: sports
      };
    }

    if (lowerInput.includes('electric') || lowerInput.includes('ev') || lowerInput.includes('green') || lowerInput.includes('tesla')) {
      const evs = fleet.filter(c => c.fuel === 'EV').slice(0, 3);
      return {
        text: "Excellent choice! 🔋 Drive the future with our premium Electric Vehicles:",
        cars: evs
      };
    }

    if (lowerInput.includes('luxury') || lowerInput.includes('premium')) {
      const luxury = fleet.filter(c => c.price > 200).slice(0, 3);
      return {
        text: "Arrive in style. ✨ Here are our most exclusive luxury sedans:",
        cars: luxury
      };
    }

    // --- 3. PRICING & BOOKING ---
    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('cheap')) {
      const cheapest = [...fleet].sort((a, b) => a.price - b.price).slice(0, 2);
      return {
        text: `Our rates start from just ${formatPrice(cheapest[0].price)}/day. Pricing includes insurance and tax. Here are our best value options:`,
        cars: cheapest
      };
    }

    if (lowerInput.includes('book') || lowerInput.includes('rent')) {
      return { text: "Booking is simple! Just click on any car card to view details and reserve instantly. Need help finding a specific model?" };
    }

    return {
      text: "I can help you find the perfect car for any occasion! Try asking about 'Vacation', 'Date Night', 'Business', or 'Adventure' trips."
    };
  };

  // Process Initial Message (Hero Prompt)
  useEffect(() => {
    if (isOpen && initialMessage) {
      const response = generateResponse(initialMessage);
      setMessages(prev => [
        ...prev,
        { role: 'user', content: initialMessage },
        { role: 'assistant', content: response.text, cars: response.cars }
      ]);
    }
  }, [isOpen, initialMessage]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const response = generateResponse(text);

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: response.text, cars: response.cars }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <>
      {/* Toggle Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 left-6 md:bottom-28 md:right-6 z-50 w-16 h-16 bg-gradient-to-r from-[var(--primary)] to-purple-600 rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center hover:shadow-blue-500/50 transition-all group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Bot size={28} className="text-white group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse border-2 border-[#0f172a]" />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-32px)] bg-[#111827] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[600px]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">NextGen AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <p className="text-xs text-white/80">Online & Ready</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0f172a]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-white/10 text-gray-200 rounded-bl-sm border border-white/5'
                    }`}>
                    {msg.content}
                  </div>

                  {/* Car Recommendations in Chat */}
                  {msg.cars && (
                    <div className="mt-3 grid gap-2 w-full max-w-[85%]">
                      {msg.cars.map((car) => (
                        <Link key={car.id} href={`/catalog/${car.id}`} className="block">
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all cursor-pointer"
                          >
                            <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-bold text-xs truncate">{car.name}</p>
                              <p className="text-blue-400 text-xs font-medium">${car.price}/day</p>
                            </div>
                            <div className="p-1.5 bg-blue-500/20 rounded-lg">
                              <ChevronRight size={14} className="text-blue-400" />
                            </div>
                          </motion.div>
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1.5">
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-[#111827] shrink-0">
              {/* Quick Chips */}
              <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar pb-1">
                {['🚙 SUVs', '⚡ Electric', '🏎️ Sports', '💰 Deal'].map(chip => (
                  <button
                    key={chip}
                    onClick={() => handleSend(chip)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/50 rounded-full text-xs text-gray-300 hover:text-white transition-all whitespace-nowrap"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 relative">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all text-sm"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="absolute right-1.5 top-1.5 bottom-1.5 p-2 bg-blue-600 hover:bg-blue-500 disabled:bg-white/10 disabled:text-gray-500 text-white rounded-lg transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// --- Components (Stats, Features, etc.) ---

function AnimatedStat({ value, suffix = "", label, icon: Icon }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const numValue = parseInt(value.toString().replace(/\D/g, ''));
    const duration = 2000;
    const steps = 60;
    const increment = numValue / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numValue) { setCount(numValue); clearInterval(timer); } else { setCount(Math.floor(current)); }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
        <Icon size={28} className="text-blue-400" />
      </div>
      <h3 className="text-3xl font-bold text-white mb-1">{count.toLocaleString()}{suffix}</h3>
      <p className="text-gray-400 text-sm">{label}</p>
    </motion.div>
  );
}

function CategoryCard({ category, index }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10 }} className="group cursor-pointer">
      <Link href={`/catalog?type=${category.slug}`} className="block relative h-72 rounded-3xl overflow-hidden border border-white/10">
        <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-blue-500/20 rounded-lg backdrop-blur-md"><category.icon size={16} className="text-blue-400" /></div>
            <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">{category.count} Vehicles</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{category.name}</h3>
          <p className="text-gray-400 text-sm line-clamp-2">{category.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

function FeatureHighlight({ feature, index, onInteract }) {
  const Icon = feature.icon;
  return (
    <motion.div
      onClick={onInteract}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 transition-all group ${feature.action ? 'cursor-pointer ring-offset-2 ring-offset-[#0f172a] hover:ring-2 hover:ring-blue-500' : ''}`}
    >
      <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
        <Icon size={28} className="text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
        {feature.title}
        {feature.action && <Sparkles size={16} className="text-yellow-400 animate-pulse" />}
      </h3>
      <p className="text-gray-400 mb-6 leading-relaxed">{feature.description}</p>
      <div className="space-y-3">
        {feature.points.map((point, i) => (
          <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            {point}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// --- Main Page Component ---
export default function Home() {
  const { fleet } = useFleet();
  const featuredCars = fleet.slice(0, 4);

  // AI State
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiInitialMessage, setAiInitialMessage] = useState(null);

  const openAIWithPrompt = (prompt) => {
    setAiInitialMessage(prompt);
    setIsAIOpen(true);
  };

  const categories = [
    { name: "Electric & Hybrid", slug: "EV", count: fleet.filter(c => c.fuel === "EV" || c.fuel === "Hybrid").length, icon: Zap, image: "https://images.unsplash.com/photo-1594535182308-8ff2489c785a?q=80&w=2070&auto=format&fit=crop", description: "Sustainable mobility without compromise" },
    { name: "Luxury Collection", slug: "Luxury", count: fleet.filter(c => c.price >= 200).length, icon: Award, image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2070&auto=format&fit=crop", description: "First-class comfort and prestige" },
    { name: "Sports Performance", slug: "Sports", count: fleet.filter(c => c.type.includes("Sport")).length, icon: Gauge, image: "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2070&auto=format&fit=crop", description: "Pure adrenaline and precision engineering" },
    { name: "SUV & Adventure", slug: "SUV", count: fleet.filter(c => c.type.includes("SUV")).length, icon: MapPin, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop", description: "Commanding presence for any terrain" },
  ];

  const features = [
    {
      icon: Cpu,
      title: "AI-Powered Matching",
      description: "Not sure what to drive? Our smart algorithm analyzes your needs to find your perfect match instantly.",
      color: "bg-gradient-to-br from-purple-500 to-indigo-600",
      points: ["Personalized recommendations", "Smart preference learning", "Instant availability check"],
      action: true // Interactive trigger
    },
    {
      icon: Smartphone,
      title: "Digital Key",
      description: "Skip the counter. Unlock and start your vehicle directly from our secure mobile app.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
      points: ["Contactless pickup", "Bank-grade encryption", "Share access securely"],
      action: false
    },
    {
      icon: Shield,
      title: "Premium Protection",
      description: "Drive with total peace of mind. Comprehensive insurance is included with every booking.",
      color: "bg-gradient-to-br from-green-500 to-emerald-600",
      points: ["Zero-deductible options", "24/7 Roadside Assistance", "Full theft protection"],
      action: false
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero onOpenAI={openAIWithPrompt} />

      {/* Global AI Assistant Instance */}
      <AIAssistant isOpen={isAIOpen} setIsOpen={setIsAIOpen} initialMessage={aiInitialMessage} />

      {/* Live Stats */}
      <section className="py-12 bg-white/5 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedStat value="500" suffix="+" label="Premium Fleet" icon={Car} />
            <AnimatedStat value="50000" suffix="+" label="Happy Drivers" icon={Users} />
            <AnimatedStat value="12" suffix="" label="Global Cities" icon={Globe} />
            <AnimatedStat value="99" suffix="%" label="5-Star Ratings" icon={Star} />
          </div>
        </div>
      </section>

      {/* Smart Categories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-4">
              <Sparkles size={16} />
              Curated Collections
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Drive</h2>
            <p className="text-gray-400 text-lg max-w-xl">Explore our meticulously maintained fleet, organized by driving style and purpose.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openAIWithPrompt("I need help choosing a category. What do you recommend?")}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium flex items-center gap-2 transition-all"
          >
            <Bot size={18} className="text-blue-400" />
            Help Me Choose
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Fleet with Filter */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-3xl md:text-4xl font-bold">Trending Vehicles</h2>
            <Link href="/catalog" className="flex items-center gap-2 text-blue-400 font-medium hover:text-blue-300 hover:gap-3 transition-all">
              View Full Catalog <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The NextGen Experience</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Technology that puts you in the driver's seat, literally and figuratively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <FeatureHighlight
              key={feature.title}
              feature={feature}
              index={i}
              onInteract={feature.action ? () => openAIWithPrompt("Hi! I'm interested in AI matching. Can you find a car for me?") : undefined}
            />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto relative rounded-[2.5rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient-x" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />

          <div className="relative z-10 p-12 md:p-24 text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready for your next journey?</h2>
            <p className="text-white/90 text-xl mb-12 max-w-2xl mx-auto">
              Join the revolution in personal mobility. Premium cars, zero hassle, 100% digital.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1"
              >
                Get Started
              </Link>
              <button
                onClick={() => openAIWithPrompt("Tell me more about how NextGen Drive works.")}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Ask AI Assistant
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Sustainability Footer Note */}
      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10">
        <div className="flex items-center gap-4 text-green-400">
          <Leaf size={24} />
          <span className="font-medium">Carbon Neutral Fleet</span>
        </div>
        <p className="text-gray-500 text-sm">© 2025 NextGen Drive. Powered by Advanced AI.</p>
      </div>
    </div>
  );
}
