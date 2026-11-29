"use client";

import React from "react";
import { useBrandTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface ThemeToggleProps {
  transparentHero?: boolean;
  fullLabel?: boolean;
}

/**
 * 2-Color Brand Theme Switcher: Sky-Blue (Logo HL) <-> Royal Purple (Halal Indonesia / IG)
 */
export function ThemeToggle({
  transparentHero = false,
  fullLabel = false,
}: ThemeToggleProps) {
  const { theme, setTheme } = useBrandTheme();
  const { locale } = useLanguage();

  if (fullLabel) {
    return (
      <div className="inline-flex rounded-full border border-slate-200 p-0.5 bg-slate-50 gap-1">
        <button
          type="button"
          onClick={() => setTheme("blue")}
          aria-pressed={theme === "blue"}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            theme === "blue"
              ? "bg-[#0284C7] text-white shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#98D4E4] ring-1 ring-white/80" />
          <span>{locale === "id" ? "Biru" : "Blue"}</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("purple")}
          aria-pressed={theme === "purple"}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            theme === "purple"
              ? "bg-[#7C3AED] text-white shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#C4B5FD] ring-1 ring-white/80" />
          <span>{locale === "id" ? "Ungu" : "Purple"}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={locale === "id" ? "Pilih warna tema website" : "Choose website color theme"}
      className={`inline-flex items-center gap-1 rounded-full border p-1 transition-colors ${
        transparentHero
          ? "border-white/35 bg-black/20 backdrop-blur-xs"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <button
        type="button"
        onClick={() => setTheme("blue")}
        aria-label={locale === "id" ? "Tema Biru Langit" : "Sky Blue Theme"}
        aria-pressed={theme === "blue"}
        title={locale === "id" ? "Tema Biru" : "Blue Theme"}
        className={`w-5 h-5 rounded-full bg-[#0284C7] flex items-center justify-center transition-all duration-200 cursor-pointer ${
          theme === "blue"
            ? transparentHero
              ? "ring-2 ring-white scale-105 shadow-xs"
              : "ring-2 ring-[#0284C7] ring-offset-1 scale-105 shadow-xs"
            : "opacity-60 hover:opacity-100 hover:scale-105"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#98D4E4]" />
      </button>

      <button
        type="button"
        onClick={() => setTheme("purple")}
        aria-label={locale === "id" ? "Tema Ungu Halal" : "Halal Purple Theme"}
        aria-pressed={theme === "purple"}
        title={locale === "id" ? "Tema Ungu" : "Purple Theme"}
        className={`w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center transition-all duration-200 cursor-pointer ${
          theme === "purple"
            ? transparentHero
              ? "ring-2 ring-white scale-105 shadow-xs"
              : "ring-2 ring-[#7C3AED] ring-offset-1 scale-105 shadow-xs"
            : "opacity-60 hover:opacity-100 hover:scale-105"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#DDD6FE]" />
      </button>
    </div>
  );
}
