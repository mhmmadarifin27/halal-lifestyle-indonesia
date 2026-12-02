"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Floating "Hubungi Kami" direct WhatsApp button.
 * - Desktop & Tablet (>= sm): vertical side tab pinned cleanly to the right edge.
 * - Mobile (< sm): official WhatsApp green floating pill that smoothly expands ("Hubungi Kami")
 *   and collapses (compact circular WA logo) in a clean automatic rhythm.
 */
export function FloatingContactTab() {
  const { locale } = useLanguage();
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Rhythmically alternate between expanded ("Hubungi Kami") and compact circular WA icon
    const timer = setInterval(() => {
      setExpanded((prev) => !prev);
    }, 3400);

    return () => clearInterval(timer);
  }, []);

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
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center justify-center bg-brand-sky-deep hover:bg-brand-sky-darker text-white font-semibold text-xs tracking-wider py-5 px-2.5 rounded-l-xl shadow-lg transition-colors duration-200 cursor-pointer"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        <span>{label}</span>
      </motion.a>

      {/* Mobile (< sm): Auto Expand/Collapse Official WhatsApp Floating Button */}
      <motion.a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ y: 40, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5, ease: CORPORATE_EASE }}
        whileTap={{ scale: 0.93 }}
        aria-label={ariaLabel}
        style={{
          background: "linear-gradient(135deg, #15803D 0%, #166534 100%)",
        }}
        className="fixed bottom-4 right-4 z-40 flex sm:hidden items-center h-12 rounded-full text-white shadow-[0_10px_26px_-4px_rgba(21,128,61,0.55)] ring-2 ring-white/95 cursor-pointer overflow-hidden px-3"
      >
        <motion.span
          animate={{
            rotate: expanded ? [0, -12, 10, 0] : 0,
            scale: expanded ? 1 : 1.08,
          }}
          transition={{ duration: 0.45, ease: CORPORATE_EASE }}
          className="inline-flex items-center justify-center shrink-0"
        >
          <WhatsAppIcon className="w-6 h-6 shrink-0" />
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            width: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
            marginLeft: expanded ? 8 : 0,
            marginRight: expanded ? 4 : 0,
          }}
          transition={{ duration: 0.48, ease: CORPORATE_EASE }}
          className="overflow-hidden whitespace-nowrap text-xs font-bold tracking-tight inline-block"
        >
          {label}
        </motion.span>
      </motion.a>
    </>
  );
}
