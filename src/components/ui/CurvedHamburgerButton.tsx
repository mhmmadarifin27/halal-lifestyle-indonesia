"use client";

import React from "react";

export interface CurvedHamburgerButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  darkBars: boolean;
}

/**
 * Lightweight Morphing 3-bar-to-X Hamburger Trigger Button (inline in Navbar)
 * Kept decoupled from CurvedMobileMenu so the drawer bundle code-splits cleanly.
 */
export function CurvedHamburgerButton({
  isOpen,
  onToggle,
  darkBars,
}: CurvedHamburgerButtonProps) {
  const barColor = isOpen
    ? "bg-[#0F172A]"
    : darkBars
    ? "bg-[#1E293B]"
    : "bg-white";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
      aria-expanded={isOpen}
      className={`lg:hidden relative z-[80] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 ${
        isOpen
          ? "bg-slate-100 hover:bg-slate-200/80"
          : darkBars
          ? "hover:bg-brand-sky-mist"
          : "hover:bg-white/15"
      }`}
    >
      <span className="relative w-5.5 h-4 flex flex-col justify-between items-center">
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${barColor} ${
            isOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-200 ${barColor} ${
            isOpen ? "opacity-0 scale-x-0" : "opacity-100"
          }`}
        />
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${barColor} ${
            isOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </span>
    </button>
  );
}
