"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ClipboardCheck,
  FileSpreadsheet,
  Users,
  Award,
  SearchCheck,
  ShieldCheck,
  GraduationCap,
  RefreshCw,
  ChevronDown,
  Check,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  SERVICE_TABS,
  type AccordionStage,
  type ServiceTabId,
} from "@/data/servicesData";
import {
  CORPORATE_EASE,
  TAB_SPRING,
  VIEWPORT_CONFIG,
  fadeUpVariant,
} from "@/lib/motion";
import { Button } from "@/components/ui/button";

const ICON_MAP: Record<AccordionStage["iconKey"], React.ElementType> = {
  clipboardCheck: ClipboardCheck,
  fileSpreadsheet: FileSpreadsheet,
  users: Users,
  award: Award,
  searchCheck: SearchCheck,
  shieldCheck: ShieldCheck,
  graduationCap: GraduationCap,
  refreshCw: RefreshCw,
};

export function ServicesShowcase() {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<ServiceTabId>("sihalal");
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const tabOrder: ServiceTabId[] = ["sihalal", "corporate"];
  const currentTab = SERVICE_TABS[activeTab];
  const currentStage = currentTab.stages[activeStageIdx] ?? currentTab.stages[0];
  const progressPercent = ((activeStageIdx + 1) / currentTab.stages.length) * 100;

  const handleTabSwitch = (tabId: ServiceTabId) => {
    setActiveTab(tabId);
    setActiveStageIdx(0);
  };

  return (
    <section id="layanan" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200/80"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#1E293B] leading-[1.15]">
              {locale === "id"
                ? "Layanan Terstruktur dari Analisis Awal Hingga Sertifikat Terbit"
                : "Structured Services From Baseline Audit to Official Certificate"}
            </h2>
            <p className="text-[15.5px] text-[#475569] leading-relaxed">
              {locale === "id"
                ? "Pendampingan lengkap bagi pelaku usaha nasional dan importir untuk lulus sertifikasi halal secara cepat, tepat, dan sesuai regulasi."
                : "Complete guidance for Indonesian businesses and global importers to achieve BPJPH halal certification smoothly and accurately."}
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl sm:rounded-full bg-brand-sky-mist border border-brand-sky/70 shrink-0 self-start lg:self-end">
            {tabOrder.map((tabId) => {
              const isSelected = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => handleTabSwitch(tabId)}
                  className={`relative px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-brand-sky-deep"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={TAB_SPRING}
                      className="absolute inset-0 bg-brand-azure rounded-xl sm:rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{SERVICE_TABS[tabId].label[locale]}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Split 2-Column Interactive Stage */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CORPORATE_EASE }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left 55% (7 cols): 100% Unobstructed Clean Photo + Stage Title & Deliverables BELOW */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: CORPORATE_EASE }}
                className="rounded-none bg-white border border-brand-sky/65 overflow-hidden shadow-md"
              >
                {/* 100% Clean Photo — ZERO text or dark gradient covering the image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-sky-mist">
                  <motion.div
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.7, ease: CORPORATE_EASE }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentStage.visualImage}
                      alt={currentStage.visualTitle[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-[50%_20%]"
                    />
                  </motion.div>
                </div>

                {/* Animated Step Progress Line */}
                <div className="h-[3px] w-full bg-brand-sky-soft">
                  <motion.div
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4, ease: CORPORATE_EASE }}
                    className="h-full bg-gradient-to-r from-brand-sky via-brand-sky-bright to-brand-azure"
                  />
                </div>

                {/* Stage Title + Deliverables placed cleanly BELOW the photo */}
                <div className="p-6 bg-white space-y-4">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-azure">
                      {locale === "id"
                        ? `Tahap ${currentStage.stepCode}`
                        : `Stage ${currentStage.stepCode}`}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mt-1 leading-snug">
                      {currentStage.visualTitle[locale]}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#64748B] mb-3">
                      {locale === "id" ? "Cakupan Pendampingan" : "Scope of Assistance"}
                    </p>
                    <ul className="space-y-2.5">
                      {currentStage.deliverables[locale].map((point, pIdx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: pIdx * 0.06,
                            ease: CORPORATE_EASE,
                          }}
                          className="flex items-start gap-3 text-[14.5px] text-[#475569]"
                        >
                          <span className="w-5 h-5 rounded-full bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" strokeWidth={2.6} />
                          </span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 45% (5 cols): Minimalist Icon Accordion */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-slate-200/90 border-t border-b border-slate-200/90">
              {currentTab.stages.map((stage, idx) => {
                const Icon = ICON_MAP[stage.iconKey];
                const isOpen = activeStageIdx === idx;

                return (
                  <div
                    key={stage.id}
                    className={`relative transition-colors duration-200 ${
                      isOpen ? "bg-brand-sky-mist" : "bg-white hover:bg-brand-sky-mist/45"
                    }`}
                  >
                    <motion.span
                      initial={false}
                      animate={{ scaleY: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: CORPORATE_EASE }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-azure origin-top"
                    />

                    <button
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left px-5 py-5 flex items-center gap-4 cursor-pointer"
                    >
                      <div
                        className={`w-10 h-10 rounded-none flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? "bg-brand-azure text-white scale-105 shadow-xs"
                            : "bg-brand-sky-soft text-brand-sky-deep"
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-azure">
                          {stage.stepCode}
                        </span>
                        <h3 className="text-[16.5px] sm:text-[17.5px] font-bold text-[#1E293B] leading-snug mt-0.5">
                          {stage.title[locale]}
                        </h3>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-brand-azure" : "text-slate-400"
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: CORPORATE_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pl-[76px]">
                            <p className="text-[14.5px] text-[#475569] leading-relaxed">
                              {stage.summary[locale]}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <a href="#konsultasi">
                <Button pill size="lg" className="w-full">
                  <span>
                    {locale === "id"
                      ? "Mulai Pendampingan Sertifikasi Halal"
                      : "Start Your Halal Certification Journey"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
