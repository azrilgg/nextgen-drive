"use client";

import { create } from 'zustand';

const useCartStore = create((set) => ({
    cart: [],
    addToCart: (car) => set((state) => ({
        cart: state.cart.find((c) => c.id === car.id)
            ? state.cart
            : [...state.cart, { ...car, days: 3, insurance: 'basic' }]
    })),
    removeFromCart: (carId) => set((state) => ({
        cart: state.cart.filter((c) => c.id !== carId)
    })),
    updateDays: (carId, days) => set((state) => ({
        cart: state.cart.map((c) => c.id === carId ? { ...c, days } : c)
    })),
    clearCart: () => set({ cart: [] })
}));

export default useCartStore;
