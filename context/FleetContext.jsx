"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import initialCars from "../data/cars.json";

const FleetContext = createContext();

export function FleetProvider({ children }) {
    const [fleet, setFleet] = useState(initialCars);
    const [lastSaved, setLastSaved] = useState(null);

    // Safe localStorage access
    const safeStorage = {
        getItem: (key) => {
            if (typeof window !== 'undefined') {
                return localStorage.getItem(key);
            }
            return null;
        },
        setItem: (key, value) => {
            if (typeof window !== 'undefined') {
                localStorage.setItem(key, value);
            }
        }
    };

    // Load fleet from localStorage on mount + Cross-tab sync
    useEffect(() => {
        const loadFleet = () => {
            const storedFleet = safeStorage.getItem("nextgen_fleet");
            if (storedFleet) {
                try {
                    setFleet(JSON.parse(storedFleet));
                } catch (e) {
                    console.error("Error parsing fleet data:", e);
                    safeStorage.setItem("nextgen_fleet", JSON.stringify(initialCars));
                }
            } else {
                safeStorage.setItem("nextgen_fleet", JSON.stringify(initialCars));
            }
        };

        loadFleet();

        const handleStorageChange = (e) => {
            if (e.key === "nextgen_fleet") {
                loadFleet();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Save to localStorage with timestamp
    const updateFleetStorage = useCallback((newFleet) => {
        setFleet(newFleet);
        safeStorage.setItem("nextgen_fleet", JSON.stringify(newFleet));
        setLastSaved(new Date());

        // Dispatch custom event for real-time updates across components
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('fleetUpdated', { detail: newFleet }));
        }
    }, []);

    // Add new car
    const addCar = useCallback((car) => {
        const newCar = {
            ...car,
            id: Date.now(),
            rating: car.rating || 5.0,
            available: true,
            price: parseInt(car.price) || 0,
            specs: {
                hp: car.specs?.hp || "N/A",
                seats: car.specs?.seats || "N/A",
                luggage: car.specs?.luggage || "N/A"
            },
            image: car.image || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2672&auto=format&fit=crop",
            createdAt: new Date().toISOString()
        };
        updateFleetStorage([...fleet, newCar]);
        return newCar;
    }, [fleet, updateFleetStorage]);

    // Update existing car (FULL EDIT)
    const updateCar = useCallback((id, updates) => {
        const updatedFleet = fleet.map(car => {
            if (car.id === id) {
                return {
                    ...car,
                    ...updates,
                    price: parseInt(updates.price) || car.price,
                    specs: {
                        ...car.specs,
                        ...(updates.specs || {})
                    },
                    updatedAt: new Date().toISOString()
                };
            }
            return car;
        });
        updateFleetStorage(updatedFleet);
    }, [fleet, updateFleetStorage]);

    // Update car availability status
    const updateCarStatus = useCallback((id, status) => {
        const updated = fleet.map(car => car.id === id ? { ...car, available: status } : car);
        updateFleetStorage(updated);
    }, [fleet, updateFleetStorage]);

    // Delete car
    const deleteCar = useCallback((id) => {
        const updated = fleet.filter(car => car.id !== id);
        updateFleetStorage(updated);
    }, [fleet, updateFleetStorage]);

    // Reset fleet to initial data
    const resetFleet = useCallback(() => {
        updateFleetStorage(initialCars);
    }, [updateFleetStorage]);

    // Get single car by ID
    const getCarById = useCallback((id) => {
        return fleet.find(car => car.id === parseInt(id) || car.id === id);
    }, [fleet]);

    return (
        <FleetContext.Provider value={{
            fleet,
            addCar,
            updateCar,
            updateCarStatus,
            deleteCar,
            resetFleet,
            getCarById,
            lastSaved
        }}>
            {children}
        </FleetContext.Provider>
    );
}

export const useFleet = () => useContext(FleetContext);
