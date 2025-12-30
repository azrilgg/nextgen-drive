"use client";

import { useState, useEffect } from "react";
import { Save, Settings2, Bell, Shield, Globe, CreditCard, Mail, Smartphone, Clock, Database, Key, AlertTriangle, Check, X, ChevronRight, Eye, EyeOff, RefreshCw, Zap, Server, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "../../../context/AdminContext";

// Toggle Switch Component
function Toggle({ checked, onChange }) {
    return (
        <label className="admin-toggle">
            <input type="checkbox" checked={checked} onChange={onChange} />
            <span className="admin-toggle-slider" />
        </label>
    );
}

// Settings Section Component
function SettingsSection({ icon: Icon, title, description, children, color = "blue" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="admin-card p-6"
        >
            <div className="flex items-start gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-${color}-500/15 text-${color}-400`}>
                    <Icon size={22} />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{title}</h3>
                    <p className="text-sm text-gray-500">{description}</p>
                </div>
            </div>
            <div className="space-y-4">
                {children}
            </div>
        </motion.div>
    );
}

// Setting Row Component
function SettingRow({ label, description, children }) {
    return (
        <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
            <div>
                <p className="text-sm font-medium text-white">{label}</p>
                {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
            </div>
            <div>{children}</div>
        </div>
    );
}

export default function SettingsPage() {
    const { settings, updateSettings } = useAdmin();
    const [localSettings, setLocalSettings] = useState(settings);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState("general");

    useEffect(() => {
        setLocalSettings(settings);
    }, [settings]);

    const handleSave = async () => {
        setIsSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        updateSettings(localSettings);
        setIsSaving(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
    };

    const tabs = [
        { id: "general", label: "General", icon: Settings2 },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "security", label: "Security", icon: Shield },
        { id: "billing", label: "Billing", icon: CreditCard },
        { id: "api", label: "API", icon: Key },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Platform Settings
                    </h1>
                    <p className="text-gray-400 mt-1">Configure your platform preferences and integrations</p>
                </div>
                <div className="flex items-center gap-3">
                    <AnimatePresence>
                        {saveSuccess && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 text-green-400 rounded-xl text-sm font-medium"
                            >
                                <Check size={16} />
                                Settings saved successfully
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="admin-btn admin-btn-primary"
                    >
                        {isSaving ? (
                            <>
                                <RefreshCw size={16} className="animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={16} />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 p-1 bg-white/5 rounded-xl w-fit">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                    ? 'bg-[var(--primary)] text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Icon size={16} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* General Settings */}
                {activeTab === "general" && (
                    <>
                        <SettingsSection
                            icon={Globe}
                            title="Platform Information"
                            description="Basic platform configuration"
                            color="blue"
                        >
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Platform Name</label>
                                <input
                                    type="text"
                                    value={localSettings.platformName}
                                    onChange={(e) => setLocalSettings({ ...localSettings, platformName: e.target.value })}
                                    className="admin-input"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Support Email</label>
                                <input
                                    type="email"
                                    value={localSettings.supportEmail}
                                    onChange={(e) => setLocalSettings({ ...localSettings, supportEmail: e.target.value })}
                                    className="admin-input"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Timezone</label>
                                <select
                                    value={localSettings.timezone}
                                    onChange={(e) => setLocalSettings({ ...localSettings, timezone: e.target.value })}
                                    className="admin-input admin-select"
                                >
                                    <option value="America/New_York">Eastern Time (ET)</option>
                                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                                    <option value="Europe/London">Greenwich Mean Time (GMT)</option>
                                    <option value="Asia/Tokyo">Japan Standard Time (JST)</option>
                                    <option value="Asia/Jakarta">Western Indonesia Time (WIB)</option>
                                </select>
                            </div>
                        </SettingsSection>

                        <SettingsSection
                            icon={Server}
                            title="System Configuration"
                            description="Advanced system settings"
                            color="purple"
                        >
                            <SettingRow
                                label="Maintenance Mode"
                                description="Temporarily disable the platform"
                            >
                                <Toggle
                                    checked={localSettings.maintenanceMode}
                                    onChange={(e) => setLocalSettings({ ...localSettings, maintenanceMode: e.target.checked })}
                                />
                            </SettingRow>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Session Timeout (minutes)</label>
                                <input
                                    type="number"
                                    value={localSettings.sessionTimeout}
                                    onChange={(e) => setLocalSettings({ ...localSettings, sessionTimeout: parseInt(e.target.value) })}
                                    className="admin-input"
                                />
                            </div>
                        </SettingsSection>
                    </>
                )}

                {/* Notification Settings */}
                {activeTab === "notifications" && (
                    <>
                        <SettingsSection
                            icon={Bell}
                            title="Notification Preferences"
                            description="Control how you receive notifications"
                            color="yellow"
                        >
                            <SettingRow
                                label="Push Notifications"
                                description="Receive real-time browser notifications"
                            >
                                <Toggle
                                    checked={localSettings.enableNotifications}
                                    onChange={(e) => setLocalSettings({ ...localSettings, enableNotifications: e.target.checked })}
                                />
                            </SettingRow>
                            <SettingRow
                                label="Email Notifications"
                                description="Receive email alerts for important events"
                            >
                                <Toggle
                                    checked={localSettings.emailNotifications}
                                    onChange={(e) => setLocalSettings({ ...localSettings, emailNotifications: e.target.checked })}
                                />
                            </SettingRow>
                            <SettingRow
                                label="SMS Notifications"
                                description="Receive text message alerts"
                            >
                                <Toggle
                                    checked={localSettings.smsNotifications}
                                    onChange={(e) => setLocalSettings({ ...localSettings, smsNotifications: e.target.checked })}
                                />
                            </SettingRow>
                        </SettingsSection>

                        <SettingsSection
                            icon={Mail}
                            title="Email Templates"
                            description="Configure automated email content"
                            color="green"
                        >
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400">
                                            <Mail size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-white">Booking Confirmation</span>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-500" />
                                </button>
                                <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-green-500/15 text-green-400">
                                            <Check size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-white">Rental Complete</span>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-500" />
                                </button>
                                <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-yellow-500/15 text-yellow-400">
                                            <AlertTriangle size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-white">Payment Reminder</span>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-500" />
                                </button>
                            </div>
                        </SettingsSection>
                    </>
                )}

                {/* Security Settings */}
                {activeTab === "security" && (
                    <>
                        <SettingsSection
                            icon={Lock}
                            title="Authentication"
                            description="Secure your platform access"
                            color="red"
                        >
                            <SettingRow
                                label="Two-Factor Authentication"
                                description="Require 2FA for admin accounts"
                            >
                                <Toggle
                                    checked={localSettings.twoFactorAuth}
                                    onChange={(e) => setLocalSettings({ ...localSettings, twoFactorAuth: e.target.checked })}
                                />
                            </SettingRow>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Password Requirements</label>
                                <select className="admin-input admin-select">
                                    <option>Strong (12+ chars, special characters)</option>
                                    <option>Medium (8+ chars, mixed case)</option>
                                    <option>Basic (6+ chars)</option>
                                </select>
                            </div>
                            <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium text-white transition-colors">
                                View Active Sessions
                            </button>
                        </SettingsSection>

                        <SettingsSection
                            icon={Database}
                            title="Data & Privacy"
                            description="Data retention and privacy settings"
                            color="green"
                        >
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Data Retention Period</label>
                                <select className="admin-input admin-select">
                                    <option>1 Year</option>
                                    <option>2 Years</option>
                                    <option>5 Years</option>
                                    <option>Indefinite</option>
                                </select>
                            </div>
                            <button className="w-full py-3 bg-red-500/15 hover:bg-red-500/25 rounded-xl text-sm font-medium text-red-400 transition-colors">
                                Export All Data (GDPR)
                            </button>
                        </SettingsSection>
                    </>
                )}

                {/* Billing Settings */}
                {activeTab === "billing" && (
                    <>
                        <SettingsSection
                            icon={CreditCard}
                            title="Payment Configuration"
                            description="Configure payment processing"
                            color="green"
                        >
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Base Currency</label>
                                <select
                                    value={localSettings.currency}
                                    onChange={(e) => setLocalSettings({ ...localSettings, currency: e.target.value })}
                                    className="admin-input admin-select"
                                >
                                    <option value="USD">USD ($)</option>
                                    <option value="EUR">EUR (€)</option>
                                    <option value="GBP">GBP (£)</option>
                                    <option value="IDR">IDR (Rp)</option>
                                </select>
                            </div>
                            <SettingRow
                                label="Automatic Tax Calculation"
                                description="Calculate taxes based on location"
                            >
                                <Toggle
                                    checked={localSettings.enableTax}
                                    onChange={(e) => setLocalSettings({ ...localSettings, enableTax: e.target.checked })}
                                />
                            </SettingRow>
                            {localSettings.enableTax && (
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Default Tax Rate (%)</label>
                                    <input
                                        type="number"
                                        value={localSettings.taxRate}
                                        onChange={(e) => setLocalSettings({ ...localSettings, taxRate: parseInt(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                            )}
                        </SettingsSection>

                        <SettingsSection
                            icon={Zap}
                            title="Payment Gateways"
                            description="Manage payment providers"
                            color="blue"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                            S
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">Stripe</p>
                                            <p className="text-xs text-gray-500">Connected</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-green-500/15 text-green-400 rounded-full text-xs font-bold">Active</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                                            P
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">PayPal</p>
                                            <p className="text-xs text-gray-500">Not connected</p>
                                        </div>
                                    </div>
                                    <button className="px-3 py-1 bg-white/10 text-white rounded-full text-xs font-medium hover:bg-white/20 transition-colors">
                                        Connect
                                    </button>
                                </div>
                            </div>
                        </SettingsSection>
                    </>
                )}

                {/* API Settings */}
                {activeTab === "api" && (
                    <>
                        <SettingsSection
                            icon={Key}
                            title="API Configuration"
                            description="Manage API access and limits"
                            color="purple"
                        >
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">API Key</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value="sk_live_xxxxxxxxxxxxxxxxxxxx"
                                        readOnly
                                        className="admin-input pr-20"
                                    />
                                    <button className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-white/10 rounded-lg text-xs font-medium text-white hover:bg-white/20 transition-colors">
                                        Show
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Rate Limit (requests/hour)</label>
                                <input
                                    type="number"
                                    value={localSettings.apiRateLimit}
                                    onChange={(e) => setLocalSettings({ ...localSettings, apiRateLimit: parseInt(e.target.value) })}
                                    className="admin-input"
                                />
                            </div>
                            <button className="w-full py-3 bg-orange-500/15 hover:bg-orange-500/25 rounded-xl text-sm font-medium text-orange-400 transition-colors">
                                Regenerate API Key
                            </button>
                        </SettingsSection>

                        <SettingsSection
                            icon={Globe}
                            title="Webhooks"
                            description="Configure webhook endpoints"
                            color="blue"
                        >
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Webhook URL</label>
                                <input
                                    type="url"
                                    placeholder="https://your-domain.com/webhook"
                                    className="admin-input"
                                />
                            </div>
                            <div className="text-xs text-gray-500">
                                Events that trigger webhooks:
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['booking.created', 'booking.updated', 'payment.received', 'user.registered'].map((event) => (
                                    <span key={event} className="px-3 py-1 bg-white/5 text-gray-400 rounded-full text-xs">
                                        {event}
                                    </span>
                                ))}
                            </div>
                        </SettingsSection>
                    </>
                )}
            </div>
        </div>
    );
}
