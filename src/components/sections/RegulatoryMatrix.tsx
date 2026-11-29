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

/**
 * Swiss Editorial Regulatory Dossier — 2026 Mandatory Halal Index
 * Crisp architectural typography & scannable 2-column hairline ledger (zero cookie-cutter card grids).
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
      className="py-22 lg:py-28 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Swiss Editorial Masthead */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-slate-200"
        >
          {/* Left: Oversized Architectural "2026" Numeral + Headline */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-7">
            <span className="text-[64px] sm:text-[84px] lg:text-[96px] font-extrabold leading-[0.86] tracking-[-0.05em] text-brand-sky select-none font-[family-name:var(--font-heading)] shrink-0">
              2026
            </span>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-azure">
                {locale === "id"
                  ? "Kewajiban Regulasi Nasional"
                  : "National Regulatory Mandate"}
              </p>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-[#1E293B] leading-[1.12] tracking-[-0.025em]">
                {locale === "id"
                  ? "Seluruh Produk Wajib Bersertifikat Halal"
                  : "Mandatory Halal Certification Across All Goods"}
              </h2>
            </div>
          </div>

          {/* Right: Crisp Left-Border Legal Notice (No boxy alert card) */}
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

        {/* Minimalist Underline Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative pb-3.5 text-sm font-semibold transition-colors cursor-pointer flex items-baseline gap-1.5 ${
                    active
                      ? "text-[#1E293B]"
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
            className="hidden sm:inline-flex items-center gap-1.5 pb-3.5 text-xs font-bold uppercase tracking-wider text-brand-azure hover:text-[#1E293B] group transition-colors"
          >
            <span>
              {locale === "id" ? "Cek Kesiapan Produk Anda" : "Check Product Readiness"}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* 2-Column Architectural Index Ledger */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-200"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => (
              <motion.div
                layout
                key={cat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: CORPORATE_EASE }}
                className={`group relative py-5 sm:py-6 px-3 sm:px-5 border-b border-slate-200/80 hover:bg-brand-sky-mist/75 transition-colors duration-200 ${
                  idx % 2 === 0 ? "md:border-r md:border-slate-200/80" : ""
                }`}
              >
                {/* Crisp left reveal indicator on hover */}
                <span className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-brand-azure scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200" />

                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="text-xs font-mono font-bold text-brand-sky group-hover:text-brand-azure pt-1 transition-colors shrink-0">
                    {cat.number}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[16px] sm:text-[17px] font-bold text-[#1E293B] group-hover:translate-x-1 transition-transform duration-200">
                        {cat.title[locale]}
                      </h3>
                      <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#64748B] shrink-0">
                        {cat.tag[locale]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] text-[#64748B] leading-relaxed">
                      {cat.subtitle[locale]}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Clean Editorial Closing Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#334155] max-w-xl">
            {locale === "id"
              ? "PT Halal Lifestyle Indonesia hadir mendampingi kesiapan bahan baku, fasilitas, hingga penerbitan sertifikat sebelum batas regulasi 2026."
              : "PT Halal Lifestyle Indonesia guides your materials, facilities, and official certification smoothly ahead of 2026."}
          </p>
          <a
            href="#konsultasi"
            className="group inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] hover:text-[#0284C7] transition-colors shrink-0"
          >
            <span className="link-underline">
              {locale === "id"
                ? "Konsultasikan Kategori Usaha Anda"
                : "Consult on Your Business Sector"}
            </span>
            <ArrowRight className="w-4 h-4 text-[#0284C7] transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
