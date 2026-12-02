"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CORPORATE_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { MobilePairedSlider } from "@/components/ui/MobilePairedSlider";
import { ImporterScopeIllustration } from "@/components/sections/ImporterScopeIcons";

interface ScopeLedgerItem {
  id?: string;
  image?: string;
  imagePosition?: string;
  label: string;
  desc: string;
  href: string;
}

/**
 * Alternating Editorial Section
 * Block 1 (Usaha Nasional): Content & Hairline Ledger on Left, Live Field Video on Right
 * Block 2 (Importir & Global): Editorial Header, Full-Width Documentation Showcase Photo & 3-Column Scope Grid
 */
export function AudienceScopeSection() {
  const { locale } = useLanguage();
  const [hasStartedVideo, setHasStartedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeImporterStep, setActiveImporterStep] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!hasStartedVideo) {
      setHasStartedVideo(true);
      setIsPlaying(true);
      return;
    }
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const domesticItems: ScopeLedgerItem[] =
    locale === "id"
      ? [
          {
            id: "sihalal",
            image: "/images/documentation/gedung-bpjph.jpg",
            imagePosition: "object-[center_35%]",
            label: "Pendampingan SIHALAL BPJPH",
            desc: "Pendaftaran akun, verifikasi legalitas & bahan baku, hingga sertifikat resmi terbit.",
            href: "/layanan/sihalal",
          },
          {
            id: "sjph",
            image: "/images/documentation/konsultasi-sjph.jpg",
            imagePosition: "object-[center_55%]",
            label: "Penyusunan SJPH Terintegrasi",
            desc: "Manual SJPH, daftar bahan tersertifikasi, dan SOP produksi yang siap diaudit.",
            href: "/layanan/sjph-audit",
          },
          {
            id: "pelatihan",
            image: "/images/documentation/pendampingan-umkm.jpg",
            imagePosition: "object-[center_35%]",
            label: "Pelatihan Halal Tim & Karyawan",
            desc: "Pembekalan penyelia halal serta staf produksi agar standar halal terjaga konsisten.",
            href: "/layanan/sjph-audit",
          },
          {
            id: "audit",
            image: "/images/documentation/audit-resto-kayu-manis.jpg",
            imagePosition: "object-[center_55%]",
            label: "Audit Internal & Perpanjangan",
            desc: "Simulasi pemeriksaan lapangan LPH sekaligus pemeliharaan sertifikat berkala.",
            href: "/layanan/usaha-nasional",
          },
        ]
      : [
          {
            id: "sihalal",
            image: "/images/documentation/gedung-bpjph.jpg",
            imagePosition: "object-[center_35%]",
            label: "SIHALAL BPJPH Accompaniment",
            desc: "Account registration, legality & ingredient checks through official certificate issuance.",
            href: "/layanan/sihalal",
          },
          {
            id: "sjph",
            image: "/images/documentation/konsultasi-sjph.jpg",
            imagePosition: "object-[center_55%]",
            label: "Integrated SJPH Design",
            desc: "SJPH Manual, verified ingredient matrices, and audit-ready production SOPs.",
            href: "/layanan/sjph-audit",
          },
          {
            id: "pelatihan",
            image: "/images/documentation/pendampingan-umkm.jpg",
            imagePosition: "object-[center_35%]",
            label: "Team & Staff Halal Training",
            desc: "Halal supervisor and operational staff training for consistent compliance.",
            href: "/layanan/sjph-audit",
          },
          {
            id: "audit",
            image: "/images/documentation/audit-resto-kayu-manis.jpg",
            imagePosition: "object-[center_55%]",
            label: "Internal Audit & Renewal",
            desc: "LPH pre-audit simulation and ongoing certificate renewal management.",
            href: "/layanan/usaha-nasional",
          },
        ];

  const importerItems: ScopeLedgerItem[] =
    locale === "id"
      ? [
          {
            id: "review-bahan-fasilitas",
            label: "Review Bahan Baku & Fasilitas",
            desc: "Evaluasi komposisi, dokumen pemasok luar negeri, dan standar fasilitas pabrik asal.",
            href: "/layanan/importir-global",
          },
          {
            id: "supply-chain-risiko",
            label: "Analisis Risiko & Supply Chain",
            desc: "Pemetaan titik kritis rantai pasok, penyimpanan gudang importir, hingga distribusi.",
            href: "/layanan/importir-global",
          },
          {
            id: "kategori-impor-2026",
            label: "Kategori Produk Impor Wajib 2026",
            desc: "Pemetaan kewajiban sertifikasi & registrasi sertifikat halal luar negeri di BPJPH.",
            href: "/regulasi",
          },
        ]
      : [
          {
            id: "review-bahan-fasilitas",
            label: "Material & Facility Review",
            desc: "Screening of ingredients, overseas supplier certificates, and origin plant standards.",
            href: "/layanan/importir-global",
          },
          {
            id: "supply-chain-risiko",
            label: "Supply Chain Risk Analysis",
            desc: "Mapping critical control points across cross-border shipping, storage, and logistics.",
            href: "/layanan/importir-global",
          },
          {
            id: "kategori-impor-2026",
            label: "2026 Mandatory Import Scope",
            desc: "Mapping mandatory product categories and overseas halal certificate registration.",
            href: "/regulasi",
          },
        ];

  return (
    <section className="bg-white">
      {/* Block 1: Usaha Nasional — Real-Photo Editorial Showcase + Clean Field Video */}
      <div
        id="pelaku-usaha-card"
        className="relative overflow-hidden py-14 sm:py-20 lg:py-24 scroll-mt-20 border-b border-slate-200/75 bg-white"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-7 lg:gap-y-7 lg:gap-x-12 xl:gap-x-14 items-start">
            {/* 1. Clean Editorial Headline & Intro */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.48, ease: CORPORATE_EASE }}
              className="lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-3"
            >
              <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#0F172A] leading-[1.1] tracking-[-0.03em]">
                {locale === "id" ? (
                  <>
                    Untuk Pelaku{" "}
                    <span className="relative inline-block">
                      <span className="relative z-10">Usaha Nasional.</span>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-1 h-2.5 bg-brand-sky/45 -z-0 rounded-sm"
                      />
                    </span>
                  </>
                ) : (
                  <>
                    For Indonesian{" "}
                    <span className="relative inline-block">
                      <span className="relative z-10">Businesses.</span>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-1 h-2.5 bg-brand-sky/45 -z-0 rounded-sm"
                      />
                    </span>
                  </>
                )}
              </h2>

              <p className="text-[15px] sm:text-[15.5px] text-[#475569] leading-relaxed max-w-2xl">
                {locale === "id"
                  ? "Pendampingan menyeluruh bagi UMKM, restoran, distributor, hingga perusahaan skala besar di seluruh Indonesia sampai Sertifikat Halal BPJPH terbit."
                  : "End-to-end guidance for MSMEs, restaurants, distributors, and major corporations nationwide until official BPJPH certification is granted."}
              </p>
            </motion.div>

            {/* 2. Pure Clean Field Video Stage (Directly below intro on Mobile, Right Column on Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.56, ease: CORPORATE_EASE }}
              className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col items-center lg:items-end py-1 lg:py-0"
            >
              <div className="relative w-full max-w-[308px] sm:max-w-[345px]">
                {/* Subtle Architectural Offset Frame Behind Video */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(145deg, var(--reg-arch-back-start) 0%, var(--reg-arch-front-start) 100%)",
                  }}
                  className="pointer-events-none absolute -inset-2 translate-x-2 translate-y-2 rounded-none opacity-18"
                />

                {/* Clean Full-Bleed Vertical Video Frame (Optimized Image Facade until Play) */}
                <div className="relative rounded-none overflow-hidden bg-slate-950 aspect-[9/14.5] shadow-[0_22px_48px_-12px_rgba(2,132,199,0.25)] ring-1 ring-slate-200">
                  {hasStartedVideo ? (
                    <video
                      ref={videoRef}
                      src="/videos/halal-lifestyle-full.mp4"
                      autoPlay
                      playsInline
                      muted={isMuted}
                      controls={isPlaying}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src="/videos/video-thumb-1.jpg"
                      alt={
                        locale === "id"
                          ? "Cuplikan video pendampingan lapangan PT Halal Lifestyle Indonesia"
                          : "Preview of PT Halal Lifestyle Indonesia on-site advisory video"
                      }
                      fill
                      sizes="(max-width: 640px) 308px, 345px"
                      className="object-cover"
                    />
                  )}

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={locale === "id" ? "Putar video pendampingan" : "Play advisory video"}
                      className="group absolute inset-0 bg-slate-950/15 hover:bg-slate-950/25 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <span className="relative flex items-center justify-center">
                        <span className="absolute -inset-3 rounded-full bg-white/25 group-hover:scale-115 transition-transform duration-300" />
                        <span className="relative w-16 h-16 rounded-full bg-white text-brand-azure flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.32)] group-hover:scale-108 transition-transform duration-200">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </span>
                    </button>
                  )}

                  {isPlaying && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Pause"
                        className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                      >
                        <Pause className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* 3. Authentic Real-Photography 4-Stage Editorial Grid (Zero Emojis!) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 space-y-6">
              {/* Mobile (< sm): 2 Kotak 2 Kotak Real-Photo Auto-Slider */}
              <MobilePairedSlider
                items={domesticItems}
                getKey={(item) => item.label}
                intervalMs={4200}
                ariaLabel={
                  locale === "id"
                    ? "Layanan Pelaku Usaha Nasional"
                    : "Indonesian Business Services"
                }
                className="sm:hidden"
                renderCard={(item, idx) => (
                  <Link
                    href={item.href}
                    className="group h-full flex flex-col rounded-none bg-white border border-slate-200/90 shadow-xs overflow-hidden active:scale-[0.985] transition-transform"
                  >
                    <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden shrink-0">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.label}
                          fill
                          sizes="180px"
                          className={`object-cover ${item.imagePosition ?? "object-center"}`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                      <span className="absolute top-0 left-0 px-2 py-0.5 bg-slate-950/75 backdrop-blur-xs text-[10px] font-extrabold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[12.5px] font-extrabold text-[#0F172A] leading-[1.26]">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-[11px] text-[#475569] leading-[1.4] line-clamp-3">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Link>
                )}
              />

              {/* Tablet & Desktop (>= sm): 2x2 Real-Photography Editorial Cards */}
              <div className="hidden sm:grid sm:grid-cols-2 gap-4">
                {domesticItems.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.45,
                      delay: 0.06 * idx,
                      ease: CORPORATE_EASE,
                    }}
                    whileHover={{
                      y: -4,
                      transition: { type: "spring", stiffness: 360, damping: 24 },
                    }}
                  >
                    <Link
                      href={item.href}
                      className="group h-full flex flex-col rounded-none bg-white border border-slate-200/90 hover:border-brand-azure/60 shadow-2xs hover:shadow-[0_16px_34px_-10px_var(--reg-card-shadow)] transition-all duration-300 overflow-hidden"
                    >
                      {/* Authentic Field Documentation Photo Header */}
                      <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden shrink-0">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.label}
                            fill
                            sizes="(max-width: 1024px) 50vw, 340px"
                            className={`object-cover ${item.imagePosition ?? "object-center"} transition-transform duration-500 ease-out group-hover:scale-106`}
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                        <span className="absolute top-0 left-0 px-2.5 py-1 bg-slate-950/75 backdrop-blur-xs text-[11px] font-extrabold text-white tabular-nums tracking-wider">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Clean Editorial Copy */}
                      <div className="p-4.5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <h3 className="text-[15.5px] font-extrabold text-[#0F172A] group-hover:text-brand-sky-deep leading-snug transition-colors">
                            {item.label}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-[#475569] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold text-brand-azure group-hover:text-brand-sky-deep">
                          <span>{locale === "id" ? "Selengkapnya" : "Learn more"}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Clean Pill CTA */}
              <div className="pt-1 flex justify-center sm:justify-start">
                <Link
                  href="/layanan/usaha-nasional"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand-grad-mid) 0%, var(--brand-grad-end) 100%)",
                  }}
                  className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-full text-white text-sm font-bold tracking-tight shadow-[0_10px_24px_-6px_rgba(2,132,199,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(2,132,199,0.58)] hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-200 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
                  />
                  <span className="relative z-10">
                    {locale === "id"
                      ? "Lihat Detail Layanan Usaha Nasional"
                      : "Explore Domestic Business Services"}
                  </span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: Importir & Global — Editorial Header, Full-Width Photo Showcase & 3-Column Scope Grid */}
      <div
        id="importir-card"
        className="py-12 sm:py-18 lg:py-24 scroll-mt-20 bg-slate-50/80 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
                {locale === "id" ? "Importir & Global" : "Import & Global"}
              </p>
              <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#1E293B] leading-[1.12] tracking-[-0.025em]">
                {locale === "id"
                  ? "Untuk Importir & Produk Global."
                  : "For Importers & Global Goods."}
              </h2>
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                {locale === "id"
                  ? "Solusi kepatuhan bagi setiap produk impor yang masuk ke pasar Indonesia sesuai regulasi nasional 2026, review rantai pasok, dan standar internasional."
                  : "Dedicated compliance solutions for imported products entering Indonesia aligned with 2026 regulations, supply chain audits, and global benchmarks."}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/layanan/importir-global"
                className="group inline-flex items-center gap-2 text-sm font-bold text-brand-azure hover:text-brand-sky-deep transition-colors"
              >
                <span className="link-underline">
                  {locale === "id"
                    ? "Lihat Detail Layanan Importir & Global"
                    : "Explore Importer & Global Services"}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Full-Section Documentation Photo Showcase */}
          <div className="-mx-4 sm:mx-0">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] xl:aspect-[2/1] rounded-none overflow-hidden bg-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.14)] ring-1 ring-slate-200/80">
              <Image
                src="/images/certificates/lapas-banyuasin.jpg"
                alt={
                  locale === "id"
                    ? "Dokumentasi penyerahan Sertifikat Halal BPJPH bersama tim PT Halal Lifestyle Indonesia"
                    : "Official BPJPH Halal Certificate handover documentation with PT Halal Lifestyle Indonesia"
                }
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-[center_65%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent pointer-events-none" />
              <p className="absolute bottom-3.5 sm:bottom-5 left-4 sm:left-6 right-4 sm:right-6 text-xs sm:text-sm font-semibold text-white/95 tracking-wide drop-shadow-xs">
                {locale === "id"
                  ? "Dokumentasi pendampingan hingga penyerahan Sertifikat Halal resmi BPJPH."
                  : "Documentation from compliance accompaniment through official BPJPH Halal Certificate handover."}
              </p>
            </div>
          </div>

          {/* Mobile (< md): Non-Boxy Interactive Vertical Timeline Stepper with Illustrations */}
          <div className="md:hidden relative pl-1">
            {/* Continuous vertical timeline rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[22px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-brand-azure via-brand-sky to-brand-sky/25 rounded-full"
            />

            <div className="divide-y divide-slate-200/80">
              {importerItems.map((item, idx) => {
                const isOpen = activeImporterStep === idx;
                return (
                  <div key={item.label} className="relative pl-14 py-4 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setActiveImporterStep(idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-3 py-1.5 cursor-pointer"
                    >
                      {/* Illustrated circular milestone node */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 ${
                          idx === 0 ? "top-0.5" : "top-3.5"
                        } w-11 h-11 rounded-full bg-white flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "ring-2 ring-brand-azure shadow-md scale-105"
                            : "ring-1 ring-slate-200/90 opacity-85"
                        }`}
                      >
                        <ImporterScopeIllustration
                          scopeId={item.id ?? ""}
                          className="w-9 h-9"
                        />
                      </span>

                      <h3
                        className={`text-[15.5px] font-bold leading-snug transition-colors ${
                          isOpen ? "text-brand-sky-deep" : "text-[#1E293B]"
                        }`}
                      >
                        {item.label}
                      </h3>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 text-brand-azure shrink-0 transition-transform duration-250 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: CORPORATE_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2 pb-1 space-y-2.5">
                            <p className="text-[13.5px] text-[#475569] leading-relaxed">
                              {item.desc}
                            </p>
                            <Link
                              href={item.href}
                              className="group inline-flex items-center gap-1.5 text-xs font-bold text-brand-azure hover:text-brand-sky-deep"
                            >
                              <span className="link-underline">
                                {locale === "id" ? "Pelajari Selengkapnya" : "Learn more"}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tablet & Desktop (>= md): 3-Column Illustrated Scope Cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-4 sm:gap-6">
            {importerItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group rounded-none bg-white border border-slate-200/90 hover:border-brand-azure/60 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <ImporterScopeIllustration
                    scopeId={item.id ?? ""}
                    className="w-14 h-14 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                  />
                  <h3 className="text-[16px] font-bold text-brand-sky-deep group-hover:text-brand-azure transition-colors leading-snug">
                    {item.label}
                  </h3>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-azure group-hover:text-brand-sky-deep">
                  <span>{locale === "id" ? "Selengkapnya" : "Learn more"}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
