"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Loader2,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { REGULATORY_CATEGORIES_2026 } from "@/data/categories2026";
import { COMPANY_CONTACT, buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE, VIEWPORT_CONFIG, fadeUpVariant } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ConversionSection() {
  const { locale } = useLanguage();
  const [name, setName] = useState("");
  const [scale, setScale] = useState("UMKM");
  const [category, setCategory] = useState(REGULATORY_CATEGORIES_2026[0].title.id);
  const [contact, setContact] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [waLink, setWaLink] = useState("");

  const scaleOptions =
    locale === "id"
      ? ["UMKM", "Restoran / Kafe / Katering", "Perusahaan Besar", "Distributor / Logistik", "Importir"]
      : ["MSME", "Restaurant / Cafe / Catering", "Large Enterprise", "Distributor / Logistics", "Importer"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !contact.trim()) {
      setErrorMsg(
        locale === "id"
          ? "Mohon lengkapi nama/perusahaan dan nomor WhatsApp atau email Anda."
          : "Please enter your name/company and WhatsApp number or email."
      );
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/konsultasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          scale,
          category,
          contact: contact.trim(),
          companyWebsite: honeypot,
          locale,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan.");
      }

      const generatedWa =
        data.whatsappUrl ||
        buildWhatsAppUrl(
          `Halo PT Halal Lifestyle Indonesia, saya ${name.trim()} (${scale}). Saya ingin Konsultasi Awal Gratis untuk kategori: ${category}. Kontak saya: ${contact.trim()}.`
        );

      setWaLink(generatedWa);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : locale === "id"
          ? "Gagal mengirim formulir. Silakan hubungi langsung via WhatsApp."
          : "Submission failed. Please connect directly via WhatsApp."
      );
    }
  };

  const directWa = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin Konsultasi Awal Gratis mengenai kesiapan Sertifikasi Halal 2026."
      : "Hello PT Halal Lifestyle Indonesia, I would like a Free Initial Consultation for 2026 Halal Certification readiness."
  );

  return (
    <section id="konsultasi" className="scroll-mt-20">
      {/* Pre-Footer Conversion Box */}
      <div className="bg-brand-sky-mist bg-topo-sky py-14 sm:py-20 lg:py-24 border-t border-slate-200/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center shadow-lg"
          >
            {/* Left Copy & Direct Contact */}
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="sky">
                <Clock className="w-3.5 h-3.5 text-brand-azure" />
                <span>
                  {locale === "id" ? "Konsultasi Awal Gratis" : "Free Initial Consultation"}
                </span>
              </Badge>

              <h2 className="text-[28px] sm:text-[34px] font-bold text-[#1E293B] leading-tight">
                {locale === "id"
                  ? "Siap Sertifikasi Halal Sebelum 2026? Kami Siap Membantu!"
                  : "Ready for Halal Certification Before 2026? We Are Here to Help!"}
              </h2>

              <p className="text-[15px] text-[#334155] leading-relaxed">
                {locale === "id"
                  ? "Dapatkan konsultasi awal gratis untuk mengetahui kesiapan bisnis Anda. Hubungi kami sekarang dan pastikan produk Anda aman, halal, dan siap bersaing di pasar global."
                  : "Claim a complimentary initial assessment to evaluate your business readiness. Connect today to ensure your products are safe, halal, and globally competitive."}
              </p>

              <div className="pt-2 space-y-2.5 text-sm text-[#334155]">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-brand-azure shrink-0" />
                  <span>
                    {locale === "id"
                      ? "Tinjauan awal bahan baku, fasilitas & kategori 2026"
                      : "Baseline screening of materials, facilities & 2026 scope"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-azure shrink-0" />
                  <span>
                    {locale === "id"
                      ? "Ditangani langsung oleh Konsultan Penyelia Halal BNSP"
                      : "Handled directly by BNSP-certified Halal Consultants"}
                  </span>
                </div>
              </div>

              <div className="pt-3">
                <a href={directWa} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" pill size="md">
                    <MessageCircle className="w-4 h-4 text-brand-azure" />
                    <span>WhatsApp: {COMPANY_CONTACT.whatsappDisplay}</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Interactive Lead Capture Form */}
            <div className="lg:col-span-7">
              <div className="bg-brand-sky-mist/65 rounded-2xl border border-brand-sky/55 p-6 sm:p-8 transition-colors duration-300">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: CORPORATE_EASE }}
                    className="py-6 text-center space-y-5"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-white border border-brand-sky shadow-xs flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" className="w-9 h-9">
                        <motion.path
                          d="M5 13l4 4L19 7"
                          style={{ stroke: "var(--brand-azure)" }}
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, ease: CORPORATE_EASE }}
                        />
                      </svg>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-bold text-[#1E293B]">
                        {locale === "id"
                          ? "Permintaan Konsultasi Siap Dikirim!"
                          : "Consultation Request Ready!"}
                      </h3>
                      <p className="text-sm text-[#64748B] max-w-md mx-auto">
                        {locale === "id"
                          ? "Data Anda telah tervalidasi. Lanjutkan langsung ke WhatsApp resmi kami agar tim konsultan segera merespons."
                          : "Your details are validated. Continue directly to our official WhatsApp channel for immediate advisor response."}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a href={waLink} target="_blank" rel="noopener noreferrer">
                        <Button variant="ocean" pill size="lg">
                          <MessageCircle className="w-5 h-5" />
                          <span>
                            {locale === "id"
                              ? "Lanjutkan ke WhatsApp Konsultan"
                              : "Open WhatsApp With Advisor"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => {
                          setStatus("idle");
                          setName("");
                          setContact("");
                        }}
                      >
                        {locale === "id" ? "Isi Ulang Form" : "Submit Another"}
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">Website</label>
                      <input
                        id="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="lead-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]"
                        >
                          {locale === "id" ? "Nama / Perusahaan *" : "Name / Company *"}
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={
                            locale === "id"
                              ? "cth. Budi Santoso / PT Maju Kuliner"
                              : "e.g. Budi Santoso / PT Global Foods"
                          }
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-brand-azure focus:ring-3 focus:ring-brand-sky/45 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="lead-scale"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]"
                        >
                          {locale === "id" ? "Skala Usaha" : "Business Scale"}
                        </label>
                        <select
                          id="lead-scale"
                          value={scale}
                          onChange={(e) => setScale(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-base sm:text-sm text-[#0F172A] focus:outline-none focus:border-brand-azure focus:ring-3 focus:ring-brand-sky/45 transition-all"
                        >
                          {scaleOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="lead-category"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]"
                        >
                          {locale === "id"
                            ? "Kategori Produk / Jasa (12 Sektor)"
                            : "Product / Service Category"}
                        </label>
                        <select
                          id="lead-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-base sm:text-sm text-[#0F172A] focus:outline-none focus:border-brand-azure focus:ring-3 focus:ring-brand-sky/45 transition-all"
                        >
                          {REGULATORY_CATEGORIES_2026.map((cat) => (
                            <option key={cat.id} value={cat.title[locale]}>
                              {cat.number}. {cat.title[locale]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="lead-contact"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]"
                        >
                          {locale === "id"
                            ? "Nomor WhatsApp / Email *"
                            : "WhatsApp Number / Email *"}
                        </label>
                        <input
                          id="lead-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="08xx-xxxx-xxxx / email@perusahaan.com"
                          className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-brand-azure focus:ring-3 focus:ring-brand-sky/45 transition-all"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#B45309] bg-[#FFFBEB] border border-amber-200 rounded-lg px-3.5 py-2.5"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2">
                      <Button
                        type="submit"
                        pill
                        size="lg"
                        disabled={status === "submitting"}
                        className="w-full"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{locale === "id" ? "Memproses..." : "Submitting..."}</span>
                          </>
                        ) : (
                          <>
                            <PhoneCall className="w-4 h-4" />
                            <span>
                              {locale === "id"
                                ? "Dapatkan Konsultasi Awal Gratis"
                                : "Claim Free Initial Consultation"}
                            </span>
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Brand Statement Strip with Animated Sheen & HL Monogram Watermark */}
      <div className="bg-brand-sky-soft bg-topo-sky text-[#1E293B] border-t border-brand-sky/55 py-14 sm:py-16 relative overflow-hidden transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-sheen"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 w-28 h-28 opacity-[0.06] brightness-0"
        >
          <Image
            src="/images/brand/logo-white.png"
            alt=""
            fill
            sizes="112px"
            className="object-contain"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p className="text-[24px] sm:text-[32px] lg:text-[38px] font-bold tracking-tight text-[#1E293B] leading-tight max-w-4xl font-[family-name:var(--font-heading)]">
            {locale === "id"
              ? "“Mitra Strategis Anda Menuju Keunggulan Halal Global.”"
              : "“Your Strategic Partner Toward Global Halal Excellence.”"}
          </p>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-azure shrink-0">
            AMAN • HALAL • GLOBAL
          </span>
        </div>
      </div>
    </section>
  );
}
