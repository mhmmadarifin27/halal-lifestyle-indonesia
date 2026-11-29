"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  CalendarCheck2,
  MessageCircle,
  ClipboardList,
  ChevronDown,
  ShieldCheck,
  Phone,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { REGULATORY_CATEGORIES_2026 } from "@/data/categories2026";
import { SERVICE_TABS } from "@/data/servicesData";
import { COMPANY_CONTACT, NAV_ITEMS, buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE, TAB_SPRING } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { locale } = useLanguage();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catMatches = REGULATORY_CATEGORIES_2026.filter((c) => {
      if (!q) return true;
      return (
        c.title[locale].toLowerCase().includes(q) ||
        c.subtitle[locale].toLowerCase().includes(q) ||
        c.tag[locale].toLowerCase().includes(q)
      );
    }).slice(0, 6);

    const allStages = [...SERVICE_TABS.sihalal.stages, ...SERVICE_TABS.corporate.stages];
    const serviceMatches = allStages
      .filter((s) => {
        if (!q) return true;
        return (
          s.title[locale].toLowerCase().includes(q) ||
          s.summary[locale].toLowerCase().includes(q)
        );
      })
      .slice(0, 4);

    return { catMatches, serviceMatches };
  }, [query, locale]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-brand-azure/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: CORPORATE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
              <Search className="w-5 h-5 text-brand-azure shrink-0" strokeWidth={1.75} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "id"
                    ? "Cari kategori wajib 2026 (mis. kosmetik, logistik, impor) atau layanan..."
                    : "Search 2026 mandatory categories (e.g. cosmetics, logistics) or services..."
                }
                className="w-full text-[15px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6 custom-scrollbar">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                  {locale === "id" ? "Kategori Wajib Halal 2026" : "2026 Mandatory Categories"}
                </p>
                {results.catMatches.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {results.catMatches.map((cat) => (
                      <Link
                        key={cat.id}
                        href="/regulasi"
                        onClick={onClose}
                        className="group flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-brand-sky hover:bg-brand-sky-mist transition-colors"
                      >
                        <div className="pr-2">
                          <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1E293B]">
                            {cat.title[locale]}
                          </p>
                          <p className="text-xs text-[#64748B] line-clamp-1">{cat.tag[locale]}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-brand-azure shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#64748B]">
                    {locale === "id" ? "Tidak ada kategori yang cocok." : "No matching categories found."}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                  {locale === "id" ? "Layanan & Pendampingan" : "Advisory & Services"}
                </p>
                <div className="space-y-1.5">
                  {results.serviceMatches.map((srv) => (
                    <Link
                      key={srv.id}
                      href="/layanan"
                      onClick={onClose}
                      className="group flex items-center justify-between p-3 rounded-xl hover:bg-brand-sky-mist transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1E293B]">
                          {srv.title[locale]}
                        </p>
                        <p className="text-xs text-[#64748B] line-clamp-1">{srv.summary[locale]}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-azure shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ActionDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ConsultationActionDrawer({ open, onClose }: ActionDrawerProps) {
  const { locale } = useLanguage();
  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin menjadwalkan Konsultasi Awal Gratis untuk kesiapan Sertifikasi Halal 2026."
      : "Hello PT Halal Lifestyle Indonesia, I would like to schedule a Free Initial Consultation for 2026 Halal Certification readiness."
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[65] bg-brand-azure/30 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={TAB_SPRING}
            aria-label="Portal Akses Cepat Konsultasi"
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-brand-azure text-white">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-brand-sky font-semibold">
                  {locale === "id" ? "Portal Akses Cepat" : "Quick Action Portal"}
                </p>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {locale === "id" ? "Konsultasi Awal Gratis" : "Free Initial Consultation"}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="p-2 rounded-lg text-brand-tint-100 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              <p className="text-sm text-[#334155] leading-relaxed">
                {locale === "id"
                  ? "Pilih jalur tercepat untuk meninjau kesiapan bahan baku, fasilitas, serta dokumen bisnis Anda menuju regulasi Wajib Halal 2026."
                  : "Choose your fastest pathway to evaluate raw materials, facility readiness, and documentation for Indonesia's 2026 Mandatory Halal regulations."}
              </p>

              <Link
                href="/#konsultasi"
                onClick={onClose}
                className="group block p-4 rounded-xl border border-slate-200 hover:border-brand-azure hover:bg-brand-sky-mist transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-brand-azure text-white flex items-center justify-center shrink-0">
                    <CalendarCheck2 className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A] text-[15px]">
                        {locale === "id"
                          ? "Jadwalkan Konsultasi Awal Gratis"
                          : "Book Free Initial Consultation"}
                      </span>
                      <ArrowRight className="w-4 h-4 text-brand-azure transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {locale === "id"
                        ? "Isi formulir profil usaha & kategori produk untuk tinjauan cepat tim konsultan."
                        : "Submit your business scale & product category for rapid advisor screening."}
                    </p>
                  </div>
                </div>
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-4 rounded-xl border border-brand-sky bg-brand-sky-mist hover:border-brand-azure hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-brand-azure text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1E293B] text-[15px]">
                        {locale === "id" ? "WhatsApp Langsung Konsultan" : "Direct WhatsApp Advisor"}
                      </span>
                      <ArrowRight className="w-4 h-4 text-brand-azure transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="text-xs text-[#334155] mt-1">
                      {COMPANY_CONTACT.whatsappDisplay} ({COMPANY_CONTACT.contactPerson})
                    </p>
                  </div>
                </div>
              </a>

              <Link
                href="/regulasi"
                onClick={onClose}
                className="group block p-4 rounded-xl border border-amber-200 bg-[#FFFBEB]/80 hover:border-[#D97706] transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#D97706] text-white flex items-center justify-center shrink-0">
                    <ClipboardList className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A] text-[15px]">
                        {locale === "id"
                          ? "Cek 12 Kategori Wajib Halal 2026"
                          : "Check 12 Mandatory 2026 Categories"}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#B45309] transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {locale === "id"
                        ? "Filter sektor produk, jasa distribusi, hingga barang impor yang wajib bersertifikat."
                        : "Filter products, logistics services, and imported goods subject to the 2026 mandate."}
                    </p>
                  </div>
                </div>
              </Link>

              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5 text-xs text-[#64748B]">
                <div className="flex items-center gap-2 text-[#1E293B] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-brand-azure" />
                  <span>{COMPANY_CONTACT.credential}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-brand-azure" />
                  <span>{COMPANY_CONTACT.whatsappDisplay}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-brand-azure" />
                  <span>{COMPANY_CONTACT.email}</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenConsult: () => void;
}

export function MobileNavDrawer({ open, onClose, onOpenConsult }: MobileDrawerProps) {
  const { locale, setLocale } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>("layanan");
  const items = NAV_ITEMS[locale];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[65] bg-brand-azure/35 backdrop-blur-[2px] lg:hidden"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={TAB_SPRING}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-sm bg-white shadow-2xl flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <BrandLogo compact />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile menu"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1 custom-scrollbar">
              {items.map((nav) => {
                if (!nav.children?.length && nav.href) {
                  return (
                    <Link
                      key={nav.id}
                      href={nav.href}
                      onClick={onClose}
                      className="block py-3 border-b border-slate-100 font-semibold text-[#0F172A] text-[15px] hover:text-brand-azure"
                    >
                      {nav.label}
                    </Link>
                  );
                }

                const isOpen = expandedId === nav.id;
                return (
                  <div key={nav.id} className="border-b border-slate-100 pb-1">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : nav.id)}
                      className="w-full flex items-center justify-between py-3 text-left font-semibold text-[#0F172A] text-[15px] cursor-pointer"
                    >
                      <span>{nav.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-brand-azure transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && nav.children && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: CORPORATE_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pl-2 pb-2.5 space-y-1">
                            {nav.children.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={onClose}
                                className="block py-2 px-3 rounded-lg text-sm font-medium text-[#334155] hover:text-[#1E293B] hover:bg-brand-sky-mist transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {locale === "id" ? "Tema Warna" : "Color Theme"}
                </span>
                <ThemeToggle fullLabel />
              </div>

              <div className="pt-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {locale === "id" ? "Bahasa" : "Language"}
                </span>
                <div className="inline-flex rounded-full border border-slate-200 p-0.5 bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      locale === "id" ? "bg-brand-azure text-white" : "text-slate-600"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      locale === "en" ? "bg-brand-azure text-white" : "text-slate-600"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-200 bg-brand-sky-mist">
              <Button
                pill
                className="w-full"
                onClick={() => {
                  onClose();
                  onOpenConsult();
                }}
              >
                {locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
