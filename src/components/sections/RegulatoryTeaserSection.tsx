"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { REGULATORY_CATEGORIES_2026 } from "@/data/categories2026";
import { VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";

/**
 * Concise Landing-Page Teaser for 2026 Mandatory Halal Compliance
 * Shows 6 headline categories + clear "Cek Selengkapnya" button leading to /regulasi
 */
export function RegulatoryTeaserSection() {
  const { locale } = useLanguage();
  const previewItems = REGULATORY_CATEGORIES_2026.slice(0, 6);

  return (
    <section
      id="regulasi"
      className="py-14 sm:py-18 lg:py-24 bg-white border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="md:pb-10 md:border-b md:border-slate-200"
        >
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
              {locale === "id"
                ? "Kewajiban Regulasi Nasional 2026"
                : "2026 National Halal Mandate"}
            </p>
            <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#1E293B] leading-[1.12] tracking-[-0.025em]">
              {locale === "id"
                ? "Seluruh Produk Wajib Bersertifikat Halal."
                : "All Products Must Hold Official Halal Certification."}
            </h2>
          </div>
        </motion.div>

        {/* Compact 2-Column Preview Ledger (6 of 12 Categories — hidden on mobile for cleaner scroll) */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-x-12">
          {previewItems.map((cat) => (
            <div
              key={cat.number}
              className="py-5 flex items-baseline gap-4 border-b border-slate-200/85"
            >
              <span className="text-xs font-extrabold tracking-widest text-brand-azure tabular-nums shrink-0 w-7">
                {cat.number}
              </span>
              <div className="min-w-0">
                <h3 className="text-[15.5px] font-bold text-[#1E293B] leading-snug">
                  {cat.title[locale]}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#64748B] mt-1 line-clamp-1">
                  {cat.subtitle[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:flex mt-8 flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
          <p className="text-sm text-[#475569]">
            {locale === "id"
              ? "Masih ada 6 kategori wajib lainnya termasuk jasa logistik, pengemasan, barang gunaan, hingga produk impor."
              : "Includes 6 additional mandatory categories covering logistics, packaging, consumer goods, and imported products."}
          </p>
          <Link
            href="/regulasi"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-azure hover:text-brand-sky-deep shrink-0 transition-colors"
          >
            <span className="link-underline">
              {locale === "id" ? "Lihat Daftar Lengkap & Analisis Risiko" : "View Full Index & Risk Brief"}
            </span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
