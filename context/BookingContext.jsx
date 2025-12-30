"use client";

import { createContext, useContext, useState, useEffect } from "react";

const BookingContext = createContext();

export function BookingProvider({ children }) {
    const [bookings, setBookings] = useState([]);

    // Load bookings from localStorage
    useEffect(() => {
        const loadBookings = () => {
            const storedBookings = localStorage.getItem("nextgen_bookings");
            if (storedBookings) {
                setBookings(JSON.parse(storedBookings));
            } else {
                // Seed initial data if empty
                const initialBookings = [
                    { id: "BK-001", user: "Alice Johnson", car: "Tesla Model S Plaid", dates: "Dec 30 - Jan 2", status: "Active", total: "$567", statusColor: "green" },
                    { id: "BK-002", user: "Michael Smith", car: "Porsche Taycan", dates: "Jan 5 - Jan 8", status: "Pending", total: "$735", statusColor: "yellow" },
                    { id: "BK-003", user: "Sarah Lee", car: "Ford Mustang Mach-E", dates: "Dec 25 - Dec 28", status: "Completed", total: "$420", statusColor: "blue" },
                    { id: "BK-004", user: "David Chen", car: "BMW i8", dates: "Jan 10 - Jan 12", status: "Cancelled", total: "$0", statusColor: "red" },
                ];
                setBookings(initialBookings);
                localStorage.setItem("nextgen_bookings", JSON.stringify(initialBookings));
            }
        };

        loadBookings();

        const handleStorageChange = (e) => {
            if (e.key === "nextgen_bookings") {
                loadBookings();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const updateBookingStatus = (id, newStatus) => {
        const updatedBookings = bookings.map(b => {
            if (b.id === id) {
                let color = "blue";
                if (newStatus === "Active") color = "green";
                if (newStatus === "Refused" || newStatus === "Cancelled") color = "red";
                if (newStatus === "Pending") color = "yellow";
                return { ...b, status: newStatus, statusColor: color };
            }
            return b;
        });
        setBookings(updatedBookings);
        localStorage.setItem("nextgen_bookings", JSON.stringify(updatedBookings));
    };

    const addBooking = (booking) => {
        // Add timestamp for tracking
        const enrichedBooking = {
            ...booking,
            createdAt: new Date().toISOString(),
        };

        const newBookings = [enrichedBooking, ...bookings];
        setBookings(newBookings);
        localStorage.setItem("nextgen_bookings", JSON.stringify(newBookings));

        // Dispatch custom event for real-time admin updates
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('newBooking', { detail: enrichedBooking }));
        }
    };

    return (
        <BookingContext.Provider value={{ bookings, updateBookingStatus, addBooking }}>
            {children}
        </BookingContext.Provider>
    );
}

export const useBookings = () => useContext(BookingContext);
