"use client";

import React, { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageToggleProps {
  transparentHero?: boolean;
  fullLabel?: boolean;
}

/**
 * Crisp Circular UK Union Jack SVG Flag
 */
function UkFlagSvg({ className = "w-full h-full" }: { className?: string }) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="30" cy="30" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* Royal Navy background */}
        <rect width="60" height="60" fill="#012169" />
        {/* White diagonal saltire */}
        <path d="M0 0L60 60M60 0L0 60" stroke="#FFFFFF" strokeWidth="12" />
        {/* Red diagonal saltire (offset pinwheel segments) */}
        <path d="M0 0L30 30" stroke="#C8102E" strokeWidth="4" transform="translate(0, 2.5)" />
        <path d="M60 60L30 30" stroke="#C8102E" strokeWidth="4" transform="translate(0, -2.5)" />
        <path d="M60 0L30 30" stroke="#C8102E" strokeWidth="4" transform="translate(-2.5, 0)" />
        <path d="M0 60L30 30" stroke="#C8102E" strokeWidth="4" transform="translate(2.5, 0)" />
        {/* White central cross fimbriation */}
        <path d="M30 0V60M0 30H60" stroke="#FFFFFF" strokeWidth="18" />
        {/* Vivid Crimson St. George central cross */}
        <path d="M30 0V60M0 30H60" stroke="#C8102E" strokeWidth="10.5" />
      </g>
    </svg>
  );
}

/**
 * Crisp Circular Indonesian Flag (Merah Putih) SVG
 */
function IdFlagSvg({ className = "w-full h-full" }: { className?: string }) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="30" cy="30" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* Top Crimson Red half */}
        <rect x="0" y="0" width="60" height="30" fill="#CE1126" />
        {/* Bottom Crisp White half */}
        <rect x="0" y="30" width="60" height="30" fill="#F8FAFC" />
        {/* Subtle inner hairline so bottom white half stays clearly defined */}
        <circle
          cx="30"
          cy="30"
          r="29"
          stroke="#CBD5E1"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

/**
 * Circular Flag Language Switcher (ID ↔ EN)
 * - Compact mode (navbar): Single circular white-rimmed flag button matching ThemeToggle sizing
 * - Full-label mode (mobile drawer): Pill selector with circular mini flags + ID/EN labels
 */
export function LanguageToggle({
  transparentHero = false,
  fullLabel = false,
}: LanguageToggleProps) {
  const { locale, setLocale, toggleLocale } = useLanguage();

  if (fullLabel) {
    return (
      <div className="inline-flex rounded-full border border-slate-200 p-0.5 bg-slate-50 gap-1">
        <button
          type="button"
          onClick={() => setLocale("id")}
          aria-pressed={locale === "id"}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            locale === "id"
              ? "bg-brand-azure text-white shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span className="w-4 h-4 rounded-full overflow-hidden ring-1 ring-white/90 shrink-0">
            <IdFlagSvg />
          </span>
          <span>ID</span>
        </button>
        <button
          type="button"
          onClick={() => setLocale("en")}
          aria-pressed={locale === "en"}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            locale === "en"
              ? "bg-brand-azure text-white shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span className="w-4 h-4 rounded-full overflow-hidden ring-1 ring-white/90 shrink-0">
            <UkFlagSvg />
          </span>
          <span>EN</span>
        </button>
      </div>
    );
  }

  const isEn = locale === "en";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={
        isEn
          ? "English active — switch to Bahasa Indonesia"
          : "Bahasa Indonesia aktif — ganti ke English"
      }
      title={
        isEn
          ? "English (EN) — klik untuk Bahasa Indonesia"
          : "Bahasa Indonesia (ID) — klik untuk English"
      }
      className={`relative w-9 h-9 rounded-full bg-white p-[2.5px] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shrink-0 ${
        transparentHero
          ? "ring-2 ring-white/45 shadow-[0_2px_10px_rgba(0,0,0,0.24)]"
          : "ring-1 ring-slate-200/95 shadow-xs hover:ring-brand-azure/50"
      }`}
    >
      <span className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={locale}
            initial={{ scale: 0.65, rotate: -24, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.65, rotate: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full block"
          >
            {isEn ? <UkFlagSvg /> : <IdFlagSvg />}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
