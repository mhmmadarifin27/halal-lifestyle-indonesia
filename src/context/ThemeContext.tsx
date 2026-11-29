"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type BrandTheme = "blue" | "purple";

interface ThemeContextValue {
  theme: BrandTheme;
  setTheme: (next: BrandTheme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "hl-brand-theme";
const THEME_EVENT = "hl-theme-change";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      const next = e.newValue === "purple" ? "purple" : "blue";
      document.documentElement.setAttribute("data-theme", next);
      callback();
    }
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): BrandTheme {
  return document.documentElement.getAttribute("data-theme") === "purple"
    ? "purple"
    : "blue";
}

function getServerSnapshot(): BrandTheme {
  return "blue";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = (next: BrandTheme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const toggleTheme = () => {
    setTheme(theme === "blue" ? "purple" : "blue");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useBrandTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useBrandTheme must be used within ThemeProvider");
  }
  return ctx;
}
