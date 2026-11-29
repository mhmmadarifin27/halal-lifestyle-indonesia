"use client";

import React from "react";
import { PaintRoller } from "lucide-react";
import { useBrandTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface ThemeToggleProps {
  transparentHero?: boolean;
  fullLabel?: boolean;
}

/**
 * Single-Button Paint Roller Brand Theme Toggle:
 * - Default ("blue"): Blue circular button with white paint roller icon
 * - Clicked ("purple"): Purple circular button with white paint roller icon
 */
export function ThemeToggle({
  transparentHero = false,
  fullLabel = false,
}: ThemeToggleProps) {
  const { theme, setTheme, toggleTheme } = useBrandTheme();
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

  const isPurple = theme === "purple";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isPurple
          ? locale === "id"
            ? "Ganti ke tema Biru"
            : "Switch to Blue theme"
          : locale === "id"
          ? "Ganti ke tema Ungu"
          : "Switch to Purple theme"
      }
      title={
        isPurple
          ? locale === "id"
            ? "Tema Ungu aktif — klik untuk Biru"
            : "Purple theme active — click for Blue"
          : locale === "id"
          ? "Tema Biru aktif — klik untuk Ungu"
          : "Blue theme active — click for Purple"
      }
      className={`w-9 h-9 rounded-full flex items-center justify-center text-white transition-all duration-200 active:scale-95 cursor-pointer ${
        isPurple
          ? "bg-[#7C3AED] hover:bg-[#5B21B6]"
          : "bg-[#0284C7] hover:bg-[#0369A1]"
      } ${
        transparentHero
          ? "ring-2 ring-white/40 shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
          : "shadow-xs"
      }`}
    >
      <PaintRoller className="w-4 h-4" strokeWidth={2} />
    </button>
  );
}
