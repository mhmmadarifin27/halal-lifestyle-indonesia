"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CORPORATE_EASE } from "@/lib/motion";
import { MobilePairedSlider } from "@/components/ui/MobilePairedSlider";
import { ImporterScopeIllustration } from "@/components/sections/ImporterScopeIcons";

interface ScopeLedgerItem {
  id?: string;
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeImporterStep, setActiveImporterStep] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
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
            label: "Pendampingan SIHALAL BPJPH",
            desc: "Pendaftaran akun, verifikasi legalitas & bahan baku, hingga sertifikat resmi terbit.",
            href: "/layanan/sihalal",
          },
          {
            label: "Penyusunan SJPH Terintegrasi",
            desc: "Manual SJPH, daftar bahan tersertifikasi, dan SOP produksi yang siap diaudit.",
            href: "/layanan/sjph-audit",
          },
          {
            label: "Pelatihan Halal Tim & Karyawan",
            desc: "Pembekalan penyelia halal serta staf produksi agar standar halal terjaga konsisten.",
            href: "/layanan/sjph-audit",
          },
          {
            label: "Audit Internal & Perpanjangan",
            desc: "Simulasi pemeriksaan lapangan LPH sekaligus pemeliharaan sertifikat berkala.",
            href: "/layanan/usaha-nasional",
          },
        ]
      : [
          {
            label: "SIHALAL BPJPH Accompaniment",
            desc: "Account registration, legality & ingredient checks through official certificate issuance.",
            href: "/layanan/sihalal",
          },
          {
            label: "Integrated SJPH Design",
            desc: "SJPH Manual, verified ingredient matrices, and audit-ready production SOPs.",
            href: "/layanan/sjph-audit",
          },
          {
            label: "Team & Staff Halal Training",
            desc: "Halal supervisor and operational staff training for consistent compliance.",
            href: "/layanan/sjph-audit",
          },
          {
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
      {/* Block 1: Usaha Nasional — Mobile: Intro → Video → 2x2 Slider | Desktop: Ledger Left, Video Right */}
      <div
        id="pelaku-usaha-card"
        className="py-12 sm:py-18 lg:py-24 scroll-mt-20 border-b border-slate-200/75"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-6 lg:gap-y-6 lg:gap-x-14 items-start">
            {/* 1. Editorial Intro (Top on Mobile, Top-Left on Desktop) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
                {locale === "id" ? "Usaha Nasional" : "Domestic Business"}
              </p>
              <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#1E293B] leading-[1.12] tracking-[-0.025em]">
                {locale === "id"
                  ? "Untuk Pelaku Usaha Nasional."
                  : "For Indonesian Businesses."}
              </h2>
              <p className="text-[15.5px] text-[#475569] leading-relaxed max-w-2xl">
                {locale === "id"
                  ? "Pendampingan menyeluruh bagi UMKM, restoran, distributor, hingga perusahaan skala besar di seluruh Indonesia sampai Sertifikat Halal BPJPH terbit."
                  : "End-to-end guidance for MSMEs, restaurants, distributors, and major corporations nationwide until official BPJPH certification is granted."}
              </p>
            </div>

            {/* 2. Continuous Field Video Player (Directly below intro on Mobile, Right Column on Desktop) */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col items-center lg:items-end py-1 lg:py-0">
              <div className="w-full max-w-[300px] sm:max-w-[330px]">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-[9/14.5] shadow-[0_18px_44px_rgba(2,132,199,0.18)] ring-1 ring-slate-200">
                  <video
                    ref={videoRef}
                    src="/videos/halal-lifestyle-full.mp4"
                    poster="/videos/video-thumb-1.jpg"
                    preload="none"
                    playsInline
                    muted={isMuted}
                    controls={isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    className="w-full h-full object-cover"
                  />

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={locale === "id" ? "Putar video pendampingan" : "Play advisory video"}
                      className="group absolute inset-0 bg-slate-950/20 hover:bg-slate-950/30 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <span className="w-16 h-16 rounded-full bg-white text-brand-azure flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.3)] group-hover:scale-108 transition-transform duration-200">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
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

                <p className="mt-3 text-xs text-[#64748B] text-center leading-relaxed">
                  {locale === "id"
                    ? "Dokumentasi video pendampingan SJPH dan audit lapangan tim PT Halal Lifestyle Indonesia."
                    : "On-site SJPH and LPH field audit video documentation by PT Halal Lifestyle Indonesia."}
                </p>
              </div>
            </div>

            {/* 3. Mobile 2x2 Auto-Slider + Desktop Hairline Ledger + Detail CTA */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 space-y-6">
              {/* Mobile (< sm): 2 Kotak 2 Kotak Auto-Sliding Service Cards */}
              <MobilePairedSlider
                items={domesticItems}
                getKey={(item) => item.label}
                intervalMs={4000}
                ariaLabel={
                  locale === "id"
                    ? "Layanan Pelaku Usaha Nasional"
                    : "Indonesian Business Services"
                }
                className="sm:hidden"
                renderCard={(item, idx) => (
                  <Link
                    href={item.href}
                    className="group h-full flex flex-col justify-between gap-2.5 rounded-2xl bg-brand-sky-mist/60 border border-slate-200/90 hover:border-brand-azure/45 p-3.5 shadow-2xs active:scale-[0.985] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center justify-center text-[11px] font-extrabold tracking-wider text-brand-azure bg-white border border-brand-sky/60 px-2 py-0.5 rounded-md tabular-nums">
                          0{idx + 1}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-azure shrink-0 opacity-75" />
                      </div>
                      <h3 className="mt-2.5 text-[13px] font-bold text-brand-sky-deep leading-[1.28]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] text-[#475569] leading-[1.42]">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                )}
              />

              {/* Tablet & Desktop (>= sm): Editorial Hairline Ledger */}
              <div className="hidden sm:block border-t border-slate-200/90 divide-y divide-slate-200/90">
                {domesticItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline hover:bg-brand-sky-mist/70 transition-colors -mx-3 px-3 rounded-lg"
                  >
                    <span className="sm:col-span-5 text-[14.5px] font-bold text-brand-sky-deep group-hover:text-brand-azure flex items-center gap-1.5">
                      <span>{item.label}</span>
                    </span>
                    <span className="sm:col-span-7 text-[14px] text-[#475569] leading-relaxed flex items-center justify-between gap-3">
                      <span>{item.desc}</span>
                      <ArrowRight className="w-4 h-4 text-brand-azure shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  href="/layanan/usaha-nasional"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-brand-azure hover:text-brand-sky-deep transition-colors"
                >
                  <span className="link-underline">
                    {locale === "id"
                      ? "Lihat Detail Layanan Usaha Nasional"
                      : "Explore Domestic Business Services"}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] xl:aspect-[2/1] sm:rounded-2xl lg:rounded-3xl overflow-hidden bg-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.14)] ring-1 ring-slate-200/80">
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
                    {/* Illustrated circular milestone node */}
                    <button
                      type="button"
                      onClick={() => setActiveImporterStep(idx)}
                      aria-expanded={isOpen}
                      aria-label={item.label}
                      className={`absolute left-0 ${
                        idx === 0 ? "top-0.5" : "top-3.5"
                      } w-11 h-11 rounded-full bg-white flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        isOpen
                          ? "ring-2 ring-brand-azure shadow-md scale-105"
                          : "ring-1 ring-slate-200/90 opacity-85 hover:opacity-100"
                      }`}
                    >
                      <ImporterScopeIllustration
                        scopeId={item.id ?? ""}
                        className="w-9 h-9"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveImporterStep(idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-3 py-1.5 cursor-pointer"
                    >
                      <h3
                        className={`text-[15.5px] font-bold leading-snug transition-colors ${
                          isOpen ? "text-brand-sky-deep" : "text-[#1E293B]"
                        }`}
                      >
                        {item.label}
                      </h3>
                      <ChevronDown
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
                className="group rounded-2xl bg-white border border-slate-200/85 hover:border-brand-azure/40 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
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
