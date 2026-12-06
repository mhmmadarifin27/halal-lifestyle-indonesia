"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_CONTACT, buildWhatsAppUrl } from "@/data/siteConfig";
import { CORPORATE_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const MAPS_QUERY = encodeURIComponent(COMPANY_CONTACT.address);
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

/**
 * Dedicated Contact Page Content (/kontak)
 * Combines direct consultation contact channels with an embedded interactive Google Map.
 */
export function ContactPageContent() {
  const { locale } = useLanguage();
  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin berkonsultasi mengenai Sertifikasi Halal BPJPH."
      : "Hello PT Halal Lifestyle Indonesia, I would like to consult regarding BPJPH Halal Certification."
  );

  return (
    <>
      <PageHeaderBanner
        breadcrumbs={[
          { label: locale === "id" ? "Beranda" : "Home", href: "/" },
          { label: locale === "id" ? "Kontak" : "Contact" },
        ]}
        title={
          locale === "id"
            ? "Hubungi PT Halal Lifestyle Indonesia"
            : "Contact PT Halal Lifestyle Indonesia"
        }
        subtitle={
          locale === "id"
            ? "Diskusikan kebutuhan sertifikasi halal BPJPH, penyusunan SJPH, maupun kepatuhan produk impor menuju Wajib Halal Tahun 2028 langsung bersama tim konsultan kami."
            : "Discuss your BPJPH halal certification, SJPH manual, or 2028 import compliance needs directly with our advisory team."
        }
      />

      {/* Contact Channels + Embedded Interactive Google Map */}
      <section className="py-12 sm:py-18 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease: CORPORATE_EASE }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
                  {locale === "id" ? "Informasi Kantor & Kontak" : "Office & Direct Contact"}
                </p>
                <h2 className="text-[24px] sm:text-[32px] font-extrabold text-[#1E293B] leading-tight tracking-[-0.02em]">
                  {locale === "id"
                    ? "Siap Mendampingi Usaha Anda di Seluruh Indonesia."
                    : "Ready to Assist Your Business Nationwide."}
                </h2>
              </div>

              <div className="border-t border-slate-200 divide-y divide-slate-200">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-start gap-4 hover:bg-brand-sky-mist -mx-3 px-3 rounded-none transition-colors"
                >
                  <span className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      WhatsApp & Telepon
                    </p>
                    <p className="text-[15px] font-bold text-[#1E293B] group-hover:text-brand-azure mt-0.5">
                      {COMPANY_CONTACT.whatsappDisplay}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {COMPANY_CONTACT.contactPerson}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="group py-4 flex items-start gap-4 hover:bg-brand-sky-mist -mx-3 px-3 rounded-none transition-colors"
                >
                  <span className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Email Resmi
                    </p>
                    <p className="text-[15px] font-bold text-[#1E293B] group-hover:text-brand-azure mt-0.5 break-all">
                      {COMPANY_CONTACT.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-start gap-4 hover:bg-brand-sky-mist -mx-3 px-3 rounded-none transition-colors"
                >
                  <span className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Instagram
                    </p>
                    <p className="text-[15px] font-bold text-[#1E293B] group-hover:text-brand-azure mt-0.5">
                      {COMPANY_CONTACT.instagramHandle}
                    </p>
                  </div>
                </a>

                <div className="py-4 flex items-start gap-4">
                  <span className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      {locale === "id" ? "Alamat Kantor" : "Office Address"}
                    </p>
                    <p className="text-sm font-medium text-[#334155] mt-1 leading-relaxed">
                      {COMPANY_CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <span className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      {locale === "id" ? "Jam Layanan" : "Service Hours"}
                    </p>
                    <p className="text-sm font-medium text-[#334155] mt-1">
                      {locale === "id"
                        ? "Senin – Sabtu, 08.00 – 17.00 WIB"
                        : "Monday – Saturday, 08:00 – 17:00 WIB"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-brand-azure hover:bg-brand-sky-deep text-white text-sm font-semibold transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{locale === "id" ? "Chat WhatsApp Sekarang" : "Chat on WhatsApp"}</span>
                </a>
                <a
                  href="#konsultasi"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full border border-slate-300 hover:border-brand-azure text-[#1E293B] hover:text-brand-azure text-sm font-semibold transition-colors"
                >
                  <span>{locale === "id" ? "Isi Formulir Konsultasi" : "Fill Consultation Form"}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Interactive Google Map Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, ease: CORPORATE_EASE }}
              className="lg:col-span-7 space-y-4"
            >
              <div className="rounded-none overflow-hidden border border-slate-200/90 shadow-md bg-brand-sky-mist">
                <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[470px]">
                  <iframe
                    title="Lokasi Kantor PT Halal Lifestyle Indonesia Palembang"
                    src={MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                    <ShieldCheck className="w-4 h-4 text-brand-azure shrink-0 mt-0.5" />
                    <span className="font-medium">{COMPANY_CONTACT.address}</span>
                  </div>
                  <a
                    href={MAPS_OPEN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-brand-sky-soft hover:bg-brand-azure text-brand-sky-deep hover:text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    <span>{locale === "id" ? "Buka di Google Maps" : "Open in Google Maps"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
