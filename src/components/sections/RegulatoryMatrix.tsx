"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  REGULATORY_CATEGORIES_2026,
  type CategoryFilter,
} from "@/data/categories2026";
import {
  CORPORATE_EASE,
  TAB_SPRING,
  VIEWPORT_CONFIG,
  fadeUpVariant,
} from "@/lib/motion";
import {
  RegulatoryCategoryIllustration,
  ThinkingEmojiSvg,
} from "@/components/sections/RegulatoryCategoryIcons";

/**
 * Full 12-Category 2026 Mandatory Halal Index (/regulasi)
 * Matches the landing page's illustrated card design with bespoke colorful SVG illustrations
 * for all 12 categories (01–06 Products, 07–11 Services, 12 Imports) + smooth filter animations.
 */
export function RegulatoryMatrix() {
  const { locale } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filters: { id: CategoryFilter; label: string; count: string }[] = [
    { id: "all", label: locale === "id" ? "Semua Kategori" : "All Categories", count: "12" },
    { id: "produk", label: locale === "id" ? "Produk" : "Products", count: "06" },
    { id: "jasa", label: locale === "id" ? "Jasa" : "Services", count: "05" },
    { id: "impor", label: locale === "id" ? "Impor" : "Imports", count: "01" },
  ];

  const visibleCategories = useMemo(() => {
    if (filter === "all") return REGULATORY_CATEGORIES_2026;
    return REGULATORY_CATEGORIES_2026.filter((c) => c.filter === filter);
  }, [filter]);

  return (
    <section
      id="regulasi"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, var(--reg-bg-mid) 45%, var(--reg-bg-to) 100%)",
      }}
      className="relative overflow-hidden py-16 sm:py-22 lg:py-26 border-t border-slate-200/80 transition-colors duration-300"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 88% 12%, var(--reg-glow-top) 0%, transparent 42%), radial-gradient(circle at 10% 85%, var(--reg-glow-bottom) 0%, transparent 44%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Masthead */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 sm:pb-12 border-b border-slate-200/90"
        >
          {/* Left: Oversized "2026" Numeral + Thinking Emoji Pill + Headline */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-7">
            <span className="text-[64px] sm:text-[84px] lg:text-[96px] font-extrabold leading-[0.86] tracking-[-0.05em] text-brand-sky select-none font-[family-name:var(--font-heading)] shrink-0">
              2026
            </span>
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, var(--reg-bubble-start) 0%, var(--reg-bubble-end) 100%)",
                  }}
                  className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-white shadow-xs"
                >
                  <span>{locale === "id" ? "Tahukah Kamu?" : "Did You Know?"}</span>
                  <motion.span
                    animate={{ rotate: [0, -10, 8, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: "easeInOut",
                    }}
                    className="inline-flex shrink-0"
                  >
                    <ThinkingEmojiSvg className="w-5 h-5" />
                  </motion.span>
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-azure">
                  {locale === "id"
                    ? "Kewajiban Regulasi Nasional"
                    : "National Regulatory Mandate"}
                </p>
              </div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold text-[#0F172A] leading-[1.12] tracking-[-0.025em]">
                {locale === "id"
                  ? "Seluruh Produk Wajib Bersertifikat Halal"
                  : "Mandatory Halal Certification Across All Goods"}
              </h2>
            </div>
          </div>

          {/* Right: Crisp Left-Border Legal Notice */}
          <div className="lg:col-span-5 lg:pl-6 border-l-[3px] border-[#B45309] pl-5 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B45309]">
              {locale === "id" ? "Ketentuan & Sanksi UU JPH" : "Legal Scope & Sanctions"}
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              {locale === "id" ? (
                <>
                  Semua produk yang beredar, diproduksi, diimpor, atau diperdagangkan di Indonesia{" "}
                  <strong className="font-semibold text-[#1E293B]">wajib bersertifikat halal</strong>.
                  Tanpa sertifikasi, produk terancam{" "}
                  <strong className="font-semibold text-[#92400E]">
                    sanksi administratif hingga penarikan dari peredaran
                  </strong>
                  .
                </>
              ) : (
                <>
                  All goods distributed, produced, imported, or traded in Indonesia{" "}
                  <strong className="font-semibold text-[#1E293B]">must hold halal certification</strong>.
                  Uncertified products risk{" "}
                  <strong className="font-semibold text-[#92400E]">
                    administrative sanctions up to market recall
                  </strong>
                  .
                </>
              )}
            </p>
          </div>
        </motion.div>

        {/* Interactive Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative pb-3.5 text-sm font-semibold transition-colors cursor-pointer flex items-baseline gap-1.5 ${
                    active
                      ? "text-[#0F172A]"
                      : "text-[#64748B] hover:text-[#1E293B]"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      active ? "text-brand-azure font-bold" : "text-slate-400"
                    }`}
                  >
                    {f.count}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="regUnderline"
                      transition={TAB_SPRING}
                      className="absolute bottom-[-1px] left-0 right-0 h-[2.5px] bg-brand-azure"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href="#konsultasi"
            className="hidden sm:inline-flex items-center gap-1.5 pb-3.5 text-xs font-bold uppercase tracking-wider text-brand-azure hover:text-brand-sky-deep group transition-colors"
          >
            <span>
              {locale === "id" ? "Cek Kesiapan Produk Anda" : "Check Product Readiness"}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* 2-Column Illustrated Elevated Category Cards (All 12 Categories) */}
        <motion.div
          layout
          className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => (
              <motion.article
                layout
                key={cat.id}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.32, ease: CORPORATE_EASE }}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 360, damping: 24 },
                }}
                style={{
                  boxShadow:
                    "0 10px 26px -6px var(--reg-card-shadow), 0 2px 6px -1px rgba(15, 23, 42, 0.04)",
                }}
                className="group relative flex items-center justify-between gap-3.5 sm:gap-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-white ring-1 ring-slate-200/75 hover:ring-brand-azure/45 p-4.5 sm:p-5.5 transition-all duration-300 overflow-hidden"
              >
                {/* Animated Left Accent Bar on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-full bg-brand-azure scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300 ease-out"
                />

                {/* Subtle Diagonal Gloss Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-brand-tint-100/45 to-transparent skew-x-[-18deg]"
                />

                {/* Left: Number + Title + Tag + Description */}
                <div className="relative z-10 flex items-start gap-3 sm:gap-3.5 flex-1 min-w-0">
                  <span className="font-[family-name:var(--font-heading)] text-[21px] sm:text-[23px] font-extrabold text-brand-azure group-hover:text-brand-sky-deep tabular-nums leading-none pt-0.5 shrink-0 transition-colors">
                    {cat.number}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15.5px] sm:text-[16.5px] font-extrabold text-[#0F172A] group-hover:text-brand-sky-deep leading-snug transition-colors">
                        {cat.title[locale]}
                      </h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-sky-soft text-brand-sky-deep shrink-0">
                        {cat.tag[locale]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] sm:text-[13.5px] text-[#475569] leading-relaxed">
                      {cat.subtitle[locale]}
                    </p>
                  </div>
                </div>

                {/* Right: Bespoke Colorful Editorial SVG Illustration */}
                <div className="relative z-10 shrink-0 flex items-center justify-center">
                  <RegulatoryCategoryIllustration
                    categoryId={cat.id}
                    className="w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Closing Bar with Pill CTA */}
        <div className="mt-9 pt-7 border-t border-slate-200/85 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#334155] max-w-xl leading-relaxed">
            {locale === "id"
              ? "PT Halal Lifestyle Indonesia hadir mendampingi kesiapan bahan baku, fasilitas, hingga penerbitan sertifikat sebelum batas regulasi 2026."
              : "PT Halal Lifestyle Indonesia guides your materials, facilities, and official certification smoothly ahead of 2026."}
          </p>
          <a
            href="#konsultasi"
            style={{
              background:
                "linear-gradient(135deg, var(--brand-grad-mid) 0%, var(--brand-grad-end) 100%)",
            }}
            className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white text-sm font-bold tracking-tight shadow-[0_10px_24px_-6px_rgba(2,132,199,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(2,132,199,0.58)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden shrink-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
            />
            <span className="relative z-10">
              {locale === "id"
                ? "Konsultasikan Kategori Usaha Anda"
                : "Consult on Your Business Sector"}
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
