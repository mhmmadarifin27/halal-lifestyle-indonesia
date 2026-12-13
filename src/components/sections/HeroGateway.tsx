"use client";

import React, { useRef } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRUSTED_CLIENT_LOGOS } from "@/data/companyData";
import { HeroBlueWaves, HeroMobileWaves } from "@/components/sections/HeroBlueWaves";

export function HeroGateway() {
  const { locale } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  const marqueeGroups = [0, 1, 2, 3];

  const heroAlt = "Konsultan Sertifikasi Halal PT Halal Lifestyle Indonesia";
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/images/hero-bg-v2.webp",
    alt: heroAlt,
    fill: true,
    quality: 88,
    sizes: "100vw",
  });
  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    src: "/images/hero-bg-mobile-v2.webp",
    alt: heroAlt,
    fill: true,
    quality: 88,
    sizes: "100vw",
  });

  const headlineLines =
    locale === "id"
      ? ["Mendorong", "Indonesia Menjadi", "Produsen Halal Dunia"]
      : ["Driving", "Indonesia to Become", "Global Halal Producer"];

  return (
    <section className="relative w-full">
      {/* Full-Bleed Architectural Hero */}
      <div
        ref={heroRef}
        className="relative w-full min-h-[100svh] lg:min-h-[650px] lg:h-[92vh] max-h-[880px] flex flex-col justify-end overflow-hidden bg-brand-sky-soft"
      >
        {/* Art-Directed Editorial Hero Photo (Dedicated Portrait 9:16 on Mobile, Landscape 16:9 on Desktop) */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 z-0 hero-bg-zoom"
        >
          <picture>
            <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="100vw" />
            <source media="(max-width: 1023px)" srcSet={mobileSrcSet} sizes="100vw" />
            <img
              {...mobileImgProps}
              alt={heroAlt}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="object-cover object-[center_14%] lg:object-[center_18%]"
            />
          </picture>
        </motion.div>

        {/* Subtle Top Vignette for Navbar Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[5] bg-gradient-to-b from-black/38 via-black/14 to-transparent"
        />

        {/* Responsive Animated Layered Blue Waves */}
        <HeroMobileWaves />
        <HeroBlueWaves scrollProgress={scrollYProgress} />

        {/* Responsive Typography & CTA */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pb-9 lg:pb-20 pt-44 lg:pt-32 text-center lg:text-left">
          <div className="max-w-md lg:max-w-[500px] mx-auto lg:mx-0 space-y-3.5 lg:space-y-5">
            <h1 className="text-[31px] sm:text-[40px] lg:text-[48px] xl:text-[54px] font-extrabold text-white leading-[1.1] tracking-[-0.025em] drop-shadow-[0_2px_14px_rgba(3,105,161,0.32)]">
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-0.5">
                  <span
                    className={`block text-white hero-text-line-${Math.min(i, 2)}`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-fade-sub text-[15.5px] sm:text-[17px] text-white/95 leading-relaxed max-w-md mx-auto lg:mx-0 font-medium drop-shadow-[0_1px_6px_rgba(3,105,161,0.32)]">
              {locale === "id"
                ? "Pendampingan sertifikasi halal terpercaya menuju Wajib Halal Tahun 2028."
                : "Trusted halal certification advisory preparing your business for the 2028 Mandatory Halal mandate."}
            </p>

            <div className="hero-fade-cta pt-2.5 lg:pt-2">
              <Link
                href="/layanan"
                className="group flex lg:inline-flex items-center justify-center gap-2.5 w-full lg:w-auto px-7 py-3.5 lg:py-3 rounded-full border-[1.5px] border-white/95 bg-white/8 hover:bg-white text-white hover:text-[#1E293B] text-[15px] font-semibold tracking-tight backdrop-blur-[2px] transition-all duration-200 active:scale-[0.98] shadow-[0_6px_20px_rgba(3,105,161,0.2)]"
              >
                <span>{locale === "id" ? "Jelajahi Layanan" : "Explore Services"}</span>
                <ArrowRight className="w-4 h-4 hidden lg:block transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Single-Row 2026 Regulatory Notice Strip */}
      <div className="bg-brand-azure bg-topo-blue text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile (< sm): Ultra-clean single-line clickable notice */}
          <Link
            href="/regulasi"
            className="sm:hidden group py-2.5 flex items-center justify-center gap-2 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#FDE047]" strokeWidth={2.2} aria-hidden="true" />
            <span className="text-[12px] leading-none text-white truncate">
              <strong className="font-bold">
                {locale === "id" ? "Wajib Halal Tahun 2028" : "2028 Mandate"}
              </strong>
              <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
              <span className="font-medium text-brand-tint-50">
                {locale === "id"
                  ? "Seluruh produk wajib bersertifikat"
                  : "All products require certification"}
              </span>
            </span>
            <ArrowRight
              className="w-3.5 h-3.5 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </Link>

          {/* Tablet & Desktop (>= sm): Full slim single-row strip */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-3 text-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 bg-white/15 text-white shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 text-[#FDE047]" strokeWidth={2.2} aria-hidden="true" />
              <span>{locale === "id" ? "Wajib Halal Tahun 2028" : "2028 Mandate"}</span>
            </span>

            <p className="text-[13.5px] font-medium text-white leading-snug">
              {locale === "id"
                ? "Seluruh produk beredar, diproduksi, maupun impor di Indonesia wajib bersertifikat halal."
                : "All products distributed, manufactured, or imported in Indonesia must be halal-certified."}
            </p>

            <Link
              href="/regulasi"
              className="group inline-flex items-center gap-1 text-[13px] font-bold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-azure rounded-xs shrink-0 transition-colors"
            >
              <span>{locale === "id" ? "Pelajari Regulasi" : "View Mandate"}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Client Logo Marquee */}
      <div className="bg-white border-b border-slate-200/80 pt-4 pb-5 sm:pt-5 sm:pb-6">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#475569] mb-3.5 sm:mb-4 px-4">
          {locale === "id" ? "Dipercaya oleh" : "Trusted by"}
        </p>
        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
          />
          <div className="animate-marquee items-center gap-12 sm:gap-16 lg:gap-20">
            {marqueeGroups.map((groupIdx) => (
              <div
                key={`marquee-group-${groupIdx}`}
                aria-hidden={groupIdx > 0 || undefined}
                className="flex items-center gap-12 sm:gap-16 lg:gap-20 shrink-0"
              >
                {TRUSTED_CLIENT_LOGOS.map((item) => (
                  <div
                    key={`${item.id}-${groupIdx}`}
                    title={item.client}
                    className="flex items-center justify-center shrink-0 opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-200 px-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.logo}
                      alt={groupIdx === 0 ? `Logo ${item.client}` : ""}
                      width={140}
                      height={52}
                      loading="lazy"
                      decoding="async"
                      className="h-11 sm:h-13 w-auto max-w-[180px] object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
