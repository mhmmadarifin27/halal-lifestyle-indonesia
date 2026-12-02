"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { REGULATORY_CATEGORIES_2026 } from "@/data/categories2026";
import { CORPORATE_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import {
  RegulatoryCategoryIllustration,
  ThinkingEmojiSvg,
} from "@/components/sections/RegulatoryCategoryIcons";
import { MobilePairedSlider } from "@/components/ui/MobilePairedSlider";

/**
 * Animated Speech Bubble ("TAHUKAH KAMU? 🤔") — 100% pure code + SVG
 */
function DidYouKnowBubble({ locale }: { locale: "id" | "en" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.45, x: -24, y: 18, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: -4 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 17,
        delay: 0.24,
      }}
      className="relative select-none"
    >
      {/* Continuous subtle floating bob + interactive hover bounce */}
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [0, 2.2, 0] }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.07,
          rotate: 2,
          transition: { type: "spring", stiffness: 360, damping: 16 },
        }}
        className="relative w-[138px] h-[138px] sm:w-[162px] sm:h-[162px] lg:w-[158px] lg:h-[158px] xl:w-[178px] xl:h-[178px] cursor-default"
      >
        {/* Seamless Speech Bubble SVG (Circle + Curved Pointer Tail + Thick White Rim + Gloss) */}
        <svg
          viewBox="0 0 210 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible drop-shadow-[0_14px_26px_rgba(2,132,199,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="regBubbleGrad" x1="18%" y1="8%" x2="86%" y2="92%">
              <stop offset="0%" style={{ stopColor: "var(--reg-bubble-start)" }} />
              <stop offset="52%" style={{ stopColor: "var(--reg-bubble-mid)" }} />
              <stop offset="100%" style={{ stopColor: "var(--reg-bubble-end)" }} />
            </linearGradient>
            <linearGradient id="regBubbleGloss" x1="25%" y1="5%" x2="65%" y2="55%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer White Border + Gradient Speech Bubble Shape */}
          <path
            d="M 108 16
               C 158 16, 198 55, 198 104
               C 198 153, 158 192, 108 192
               C 85 192, 64 183, 48 169
               C 38 175, 22 181, 13 182
               C 19 170, 24 156, 25 144
               C 19 132, 16 118, 16 104
               C 16 55, 57 16, 108 16 Z"
            fill="url(#regBubbleGrad)"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinejoin="round"
          />

          {/* Subtle curved inner glossy sheen */}
          <ellipse
            cx="94"
            cy="52"
            rx="56"
            ry="24"
            transform="rotate(-12 94 52)"
            fill="url(#regBubbleGloss)"
          />
        </svg>

        {/* Crisp Stacked Typography + Animated Thinking Face SVG */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pl-2 pb-1 text-center">
          <span className="font-[family-name:var(--font-heading)] text-[18px] sm:text-[21px] lg:text-[20px] xl:text-[23px] font-black uppercase tracking-[-0.02em] leading-[1.06] text-white drop-shadow-[0_2px_6px_rgba(3,105,161,0.35)]">
            {locale === "id" ? "TAHUKAH" : "DID YOU"}
          </span>
          <div className="mt-0.5 flex items-center justify-center gap-1">
            <span className="font-[family-name:var(--font-heading)] text-[19px] sm:text-[22px] lg:text-[21px] xl:text-[24px] font-black uppercase tracking-[-0.02em] leading-none text-white drop-shadow-[0_2px_6px_rgba(3,105,161,0.35)]">
              {locale === "id" ? "KAMU?" : "KNOW?"}
            </span>
            <motion.span
              animate={{ rotate: [0, -10, 8, 0], scale: [1, 1.08, 1] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
              className="inline-flex shrink-0 -mr-1"
            >
              <ThinkingEmojiSvg className="w-[26px] h-[26px] sm:w-[31px] sm:h-[31px] xl:w-[35px] xl:h-[35px] drop-shadow-[0_3px_5px_rgba(0,0,0,0.2)]" />
            </motion.span>
          </div>
        </div>

        {/* Twinkling micro-sparkle accents around bubble */}
        <svg
          viewBox="0 0 24 24"
          className="reg-sparkle pointer-events-none absolute -top-2.5 right-3 w-4 h-4 sm:w-5 sm:h-5 text-brand-sky-bright"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          style={{ animationDelay: "1.4s" }}
          className="reg-sparkle pointer-events-none absolute bottom-3 -right-2 w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-azure/80"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/**
 * Redesigned Interactive 2026 Mandatory Halal Teaser Section
 * - Left: Hero consultant cutout portrait anchored over animated layered brand arches + floating speech bubble
 * - Right: Editorial headline + 6 illustrated elevated category cards + vibrant pill CTA to /regulasi
 * - Fully code-built (zero raster cards/icons), theme-aware (Sky-Blue & Royal Purple), bilingual (ID / EN)
 */
export function RegulatoryTeaserSection() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const previewItems = REGULATORY_CATEGORIES_2026.slice(0, 6);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle depth parallax (bottom-anchored elements stay grounded flush at bottom edge)
  const orbY = useTransform(scrollYProgress, [0, 1], [-20, 24]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const archBackY = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const archFrontY = useTransform(scrollYProgress, [0, 1], [30, 0]);

  return (
    <section
      ref={sectionRef}
      id="regulasi"
      style={{
        background:
          "linear-gradient(155deg, var(--reg-bg-from) 0%, var(--reg-bg-mid) 50%, var(--reg-bg-to) 100%)",
      }}
      className="relative overflow-hidden border-b border-slate-200/75 scroll-mt-20 transition-colors duration-300"
    >
      {/* Ambient Soft Radial Glows */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 84% 16%, var(--reg-glow-top) 0%, transparent 46%), radial-gradient(circle at 14% 84%, var(--reg-glow-bottom) 0%, transparent 48%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Top-Right Layered Geometric Gradient Orb & Concentric Ring (100% SVG/Code) */}
      <motion.div
        style={{ y: orbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 sm:-top-24 sm:-right-20 lg:-top-28 lg:-right-20 w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lg:w-[390px] lg:h-[390px] z-0"
      >
        <svg
          viewBox="0 0 360 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full reg-orb-float"
        >
          <defs>
            <linearGradient id="regTopOrbGrad" x1="15%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" style={{ stopColor: "var(--reg-orb-start)" }} />
              <stop offset="100%" style={{ stopColor: "var(--reg-orb-end)" }} />
            </linearGradient>
          </defs>
          {/* Outer soft translucent ring */}
          <circle
            cx="195"
            cy="155"
            r="142"
            style={{ stroke: "var(--reg-orb-ring)" }}
            strokeWidth="22"
            fill="none"
          />
          {/* Inner vivid gradient orb */}
          <circle cx="204" cy="146" r="112" fill="url(#regTopOrbGrad)" opacity="0.92" />
        </svg>
      </motion.div>

      {/* Main Responsive Layout Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-18 pb-12 sm:pb-16 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 xl:gap-8 items-end">
          {/* LEFT STAGE: Hero Consultant Portrait + Animated Arches + Floating Speech Bubble */}
          <div className="lg:col-span-5 xl:col-span-5 relative flex items-end justify-center lg:justify-start self-end">
            <div className="relative w-full max-w-[355px] sm:max-w-[415px] lg:max-w-none lg:w-[110%] lg:-ml-6 xl:w-[106%] xl:-ml-5 pt-4 sm:pt-6 lg:pt-4">
              {/* Two Layered Architectural Vertical Arches Behind Consultant */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] z-0 overflow-hidden"
              >
                {/* Back Taller Ocean-Blue Rounded Arch */}
                <motion.div
                  style={{ y: archBackY }}
                  initial={{ opacity: 0, y: 70, scaleY: 0.85 }}
                  whileInView={{ opacity: 1, y: 0, scaleY: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.72, ease: CORPORATE_EASE }}
                  className="absolute -bottom-6 left-[3%] sm:left-[4%] lg:left-[1%] w-[44%] h-[82%] origin-bottom"
                >
                  <div
                    style={{
                      background:
                        "linear-gradient(180deg, var(--reg-arch-back-start) 0%, var(--reg-arch-back-end) 100%)",
                    }}
                    className="w-full h-full rounded-t-full shadow-[0_12px_36px_rgba(2,132,199,0.22)] opacity-95"
                  />
                </motion.div>

                {/* Front Overlapping Bright Cyan-Teal Rounded Arch */}
                <motion.div
                  style={{ y: archFrontY }}
                  initial={{ opacity: 0, y: 80, scaleY: 0.82 }}
                  whileInView={{ opacity: 1, y: 0, scaleY: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.78, delay: 0.1, ease: CORPORATE_EASE }}
                  className="absolute -bottom-6 left-[34%] sm:left-[35%] lg:left-[32%] w-[37%] h-[66%] origin-bottom"
                >
                  <div
                    style={{
                      background:
                        "linear-gradient(180deg, var(--reg-arch-front-start) 0%, var(--reg-arch-front-end) 100%)",
                    }}
                    className="w-full h-full rounded-t-full opacity-85"
                  />
                </motion.div>
              </div>

              {/* Floating "TAHUKAH KAMU? 🤔" Speech Bubble nestled cleanly beside her head & above her hand */}
              <div className="absolute top-[1%] left-[48%] sm:top-[2%] sm:left-[49%] lg:top-[1%] lg:left-[46%] xl:top-[2%] xl:left-[47%] z-20">
                <DidYouKnowBubble locale={locale} />
              </div>

              {/* Hero Consultant Transparent Cutout Portrait (same model as HeroGateway) */}
              <motion.div
                style={{ y: portraitY }}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.68, ease: CORPORATE_EASE }}
                className="relative z-10 w-full flex justify-center lg:justify-start -mb-0.5"
              >
                <Image
                  src="/images/regulatory-consultant.webp"
                  alt={
                    locale === "id"
                      ? "Konsultan Sertifikasi Halal PT Halal Lifestyle Indonesia mempresentasikan kategori wajib halal 2026"
                      : "PT Halal Lifestyle Indonesia consultant presenting 2026 mandatory halal categories"
                  }
                  width={790}
                  height={1005}
                  loading="eager"
                  sizes="(max-width: 640px) 360px, (max-width: 1024px) 420px, 520px"
                  className="w-[88%] sm:w-[86%] lg:w-full h-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)] select-none pointer-events-none"
                />
              </motion.div>

              {/* Mobile-only clean baseline divider right under waist */}
              <div
                aria-hidden="true"
                className="lg:hidden relative z-20 h-[2px] w-full bg-gradient-to-r from-transparent via-brand-sky-bright/55 to-transparent"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Masthead + 2x3 Illustrated Card Grid + CTA Bar */}
          <div className="lg:col-span-7 xl:col-span-7 lg:pb-14 xl:pb-18">
            {/* Eyebrow & Crisp Multi-Line Headline */}
            <div className="space-y-2.5 text-center lg:text-left">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, ease: CORPORATE_EASE }}
                className="hidden lg:inline-flex items-center gap-2 text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.2em] text-brand-azure"
              >
                <span className="w-2 h-2 rounded-full bg-brand-azure animate-pulse" />
                <span>
                  {locale === "id"
                    ? "Kewajiban Regulasi Nasional 2026"
                    : "2026 National Halal Mandate"}
                </span>
              </motion.p>

              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] xl:text-[46px] font-extrabold text-[#0F172A] leading-[1.09] tracking-[-0.03em]">
                <span className="block overflow-hidden pb-0.5">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.54, delay: 0.06, ease: CORPORATE_EASE }}
                    className="block"
                  >
                    {locale === "id"
                      ? "Seluruh Produk Wajib"
                      : "All Products Must Hold"}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.56, delay: 0.14, ease: CORPORATE_EASE }}
                    className="block"
                  >
                    {locale === "id"
                      ? "Bersertifikat Halal!"
                      : "Official Halal Certification!"}
                  </motion.span>
                </span>
              </h2>
            </div>

            {/* Mobile (< sm): 2 Kotak 2 Kotak Auto-Sliding Carousel */}
            <MobilePairedSlider
              items={previewItems}
              getKey={(cat) => cat.id}
              intervalMs={3800}
              ariaLabel={
                locale === "id"
                  ? "Kategori Wajib Sertifikat Halal 2026"
                  : "2026 Mandatory Halal Categories"
              }
              className="sm:hidden mt-6"
              renderCard={(cat) => (
                <Link
                  href="/regulasi"
                  style={{
                    boxShadow:
                      "0 8px 22px -6px var(--reg-card-shadow), 0 2px 6px -1px rgba(15, 23, 42, 0.04)",
                  }}
                  className="group relative h-full flex flex-col justify-between rounded-2xl bg-white/95 backdrop-blur-sm border border-white ring-1 ring-slate-200/75 p-3.5 active:scale-[0.985] transition-transform overflow-hidden"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="font-[family-name:var(--font-heading)] text-[18px] font-extrabold text-brand-azure tabular-nums leading-none pt-0.5">
                        {cat.number}
                      </span>
                      <RegulatoryCategoryIllustration
                        categoryId={cat.id}
                        className="w-[46px] h-[46px] shrink-0"
                      />
                    </div>
                    <h3 className="mt-2 text-[13px] font-extrabold text-[#0F172A] leading-[1.24] tracking-[-0.015em]">
                      {cat.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-[#475569] leading-[1.42] line-clamp-3">
                      {cat.subtitle[locale]}
                    </p>
                  </div>
                </Link>
              )}
            />

            {/* Tablet & Desktop (>= sm): 6 Elevated Illustrated Category Cards (2x3 Grid) */}
            <div className="hidden sm:grid sm:grid-cols-2 mt-7 gap-4 lg:gap-[16px] xl:gap-[18px]">
              {previewItems.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.48,
                    delay: 0.1 + idx * 0.065,
                    ease: CORPORATE_EASE,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { type: "spring", stiffness: 360, damping: 24 },
                  }}
                >
                  <Link
                    href="/regulasi"
                    style={{
                      boxShadow:
                        "0 10px 26px -6px var(--reg-card-shadow), 0 2px 6px -1px rgba(15, 23, 42, 0.04)",
                    }}
                    className="group relative h-full flex items-center justify-between gap-2.5 sm:gap-3 lg:gap-2 xl:gap-3 rounded-2xl bg-white/95 backdrop-blur-sm border border-white ring-1 ring-slate-200/70 hover:ring-brand-azure/45 px-4 py-4 sm:px-4.5 sm:py-4.5 lg:px-3.5 lg:py-3.5 xl:px-4.5 xl:py-4.5 transition-all duration-300 overflow-hidden"
                  >
                    {/* Animated Left Accent Bar on Hover */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-brand-azure scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300 ease-out"
                    />

                    {/* Subtle Diagonal Gloss Sweep on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-brand-tint-100/45 to-transparent skew-x-[-18deg]"
                    />

                    {/* Number + Title + Description */}
                    <div className="relative z-10 flex items-start gap-2.5 sm:gap-3 flex-1 min-w-0">
                      <span className="font-[family-name:var(--font-heading)] text-[20px] sm:text-[22px] font-extrabold text-brand-azure group-hover:text-brand-sky-deep tabular-nums leading-none pt-0.5 shrink-0 transition-colors duration-200">
                        {cat.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[14.5px] sm:text-[15px] font-extrabold text-[#0F172A] group-hover:text-brand-sky-deep leading-[1.24] tracking-[-0.015em] transition-colors duration-200">
                          {cat.title[locale]}
                        </h3>
                        <p className="mt-1.5 text-[12px] sm:text-[12.5px] text-[#475569] leading-[1.45]">
                          {cat.subtitle[locale]}
                        </p>
                      </div>
                    </div>

                    {/* Bespoke Colorful Editorial SVG Illustration */}
                    <div className="relative z-10 shrink-0 flex items-center justify-center">
                      <RegulatoryCategoryIllustration
                        categoryId={cat.id}
                        className="w-[60px] h-[60px] sm:w-[64px] sm:h-[64px] lg:w-[58px] lg:h-[58px] xl:w-[68px] xl:h-[68px] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Summary Note + Vibrant Pill CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.36, ease: CORPORATE_EASE }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1"
            >
              <p className="text-[13px] sm:text-[13.5px] text-[#475569] leading-relaxed max-w-[390px] text-center sm:text-left mx-auto sm:mx-0">
                {locale === "id"
                  ? "Masih ada 6 kategori wajib lainnya termasuk jasa logistik, pengemasan, barang gunaan, hingga produk impor."
                  : "Includes 6 additional mandatory categories covering logistics, packaging, consumer goods, and imported products."}
              </p>

              <Link
                href="/regulasi"
                style={{
                  background:
                    "linear-gradient(135deg, var(--brand-grad-mid) 0%, var(--brand-grad-end) 100%)",
                }}
                className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-full text-white text-[13.5px] sm:text-sm font-bold tracking-tight shadow-[0_10px_24px_-6px_rgba(2,132,199,0.5)] hover:shadow-[0_14px_30px_-6px_rgba(2,132,199,0.62)] hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-200 overflow-hidden shrink-0"
              >
                {/* Continuous subtle glossy sheen */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
                />
                <span className="relative z-10">
                  {locale === "id"
                    ? "Lihat Daftar Lengkap & Analisis Risiko"
                    : "View Full Index & Risk Brief"}
                </span>
                <ArrowRight
                  className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.25}
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
