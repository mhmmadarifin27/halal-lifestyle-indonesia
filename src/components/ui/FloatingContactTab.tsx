"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";

/**
 * Floating vertical "Hubungi Kami" side tab pinned to the right edge.
 * Links directly to WhatsApp without opening any intermediate drawer.
 */
export function FloatingContactTab() {
  const { locale } = useLanguage();
  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin konsultasi sertifikasi halal BPJPH."
      : "Hello PT Halal Lifestyle Indonesia, I would like to consult regarding BPJPH halal certification."
  );

  return (
    <motion.a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ x: 56, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.85, ease: CORPORATE_EASE }}
      whileHover={{ x: -3 }}
      aria-label={locale === "id" ? "Hubungi Kami via WhatsApp" : "Contact Us via WhatsApp"}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center justify-center bg-[#8CD4EC] hover:bg-[#0284C7] text-white font-semibold text-xs tracking-wider py-5 px-2.5 rounded-l-xl shadow-[0_8px_24px_rgba(2,132,199,0.22)] transition-colors duration-200 cursor-pointer"
      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
    >
      <span>{locale === "id" ? "Hubungi Kami" : "Contact Us"}</span>
    </motion.a>
  );
}
