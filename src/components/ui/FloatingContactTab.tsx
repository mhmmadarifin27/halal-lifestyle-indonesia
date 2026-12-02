"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";

/**
 * Floating "Hubungi Kami" direct WhatsApp button.
 * - Desktop & Tablet (>= sm): vertical side tab pinned cleanly to the right edge.
 * - Mobile (< sm): compact thumb-friendly floating pill pinned at bottom-right so it stays always accessible without covering card text.
 */
export function FloatingContactTab() {
  const { locale } = useLanguage();
  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin konsultasi sertifikasi halal BPJPH."
      : "Hello PT Halal Lifestyle Indonesia, I would like to consult regarding BPJPH halal certification."
  );

  const label = locale === "id" ? "Hubungi Kami" : "Contact Us";
  const ariaLabel =
    locale === "id" ? "Hubungi Kami via WhatsApp" : "Contact Us via WhatsApp";

  return (
    <>
      {/* Desktop & Tablet (>= sm): Vertical Right-Edge Side Tab */}
      <motion.a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ x: 56, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.85, ease: CORPORATE_EASE }}
        whileHover={{ x: -3 }}
        aria-label={ariaLabel}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center justify-center bg-brand-tab hover:bg-brand-azure text-white font-semibold text-xs tracking-wider py-5 px-2.5 rounded-l-xl shadow-lg transition-colors duration-200 cursor-pointer"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        <span>{label}</span>
      </motion.a>

      {/* Mobile (< sm): Thumb-Friendly Floating Pill Button (Bottom-Right) */}
      <motion.a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ y: 40, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: CORPORATE_EASE }}
        whileTap={{ scale: 0.95 }}
        aria-label={ariaLabel}
        style={{
          background:
            "linear-gradient(135deg, var(--brand-grad-mid) 0%, var(--brand-grad-end) 100%)",
        }}
        className="fixed bottom-4 right-4 z-40 flex sm:hidden items-center gap-2 px-4 py-2.5 rounded-full text-white text-xs font-bold tracking-tight shadow-[0_10px_24px_-4px_rgba(2,132,199,0.5)] ring-2 ring-white/85 active:scale-95 transition-transform cursor-pointer"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
        </span>
        <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
        <span>{label}</span>
      </motion.a>
    </>
  );
}
