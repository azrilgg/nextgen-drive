"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const SeniorModeContext = createContext();

export const SeniorModeProvider = ({ children }) => {
    const [isSeniorMode, setIsSeniorMode] = useState(false);

    useEffect(() => {
        // Check localStorage or system preference if needed
        const savedMode = localStorage.getItem("seniorMode");
        if (savedMode === "true") {
            setIsSeniorMode(true);
        }
    }, []);

    const toggleSeniorMode = () => {
        setIsSeniorMode((prev) => {
            const newValue = !prev;
            localStorage.setItem("seniorMode", newValue);
            return newValue;
        });
    };

    useEffect(() => {
        if (isSeniorMode) {
            document.body.classList.add("senior-mode");
        } else {
            document.body.classList.remove("senior-mode");
        }
    }, [isSeniorMode]);

    return (
        <SeniorModeContext.Provider value={{ isSeniorMode, toggleSeniorMode }}>
            {children}
        </SeniorModeContext.Provider>
    );
};

export const useSeniorMode = () => useContext(SeniorModeContext);
