"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import FloatingSupport from "./FloatingSupport";

export default function LayoutWrapper({ children }) {
    const pathname = usePathname();

    // Check if we're on admin pages
    const isAdminRoute = pathname?.startsWith('/admin');

    // Check if we're on auth pages
    const isAuthRoute = pathname?.startsWith('/login') || pathname?.startsWith('/register');

    // For admin routes, render only the children (admin has its own layout)
    if (isAdminRoute) {
        return <>{children}</>;
    }

    // For auth routes, render without footer and bottom nav
    if (isAuthRoute) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen relative">
                    {children}
                </main>
            </>
        );
    }

    // For regular routes, render full layout
    return (
        <>
            <Navbar />
            <main className="min-h-screen pb-20 md:pb-0 relative">
                {children}
            </main>
            <FloatingSupport />
            <Footer />
            <BottomNav />
        </>
    );
}
