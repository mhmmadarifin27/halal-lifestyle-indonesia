"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_CONTACT, buildWhatsAppUrl } from "@/data/siteConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";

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

/**
 * Two-Tone Editorial Split Footer
 * Top Brand & Mission Band: Distinct Soft Sky-Ice (#E5F5FA) with contour texture
 * Bottom Navigation & Action Pills Band: Deep Logo Sky-Blue (#0369A1) with contour texture
 */
export function Footer() {
  const { locale } = useLanguage();
  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin konsultasi sertifikasi halal BPJPH."
      : "Hello PT Halal Lifestyle Indonesia, I would like to inquire about BPJPH halal certification."
  );

  return (
    <footer className="bg-[#0369A1] bg-topo-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        {/* Top Row: Logo + Company Mission Statement */}
        <div className="pb-10 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <Link href="/" className="inline-block group shrink-0">
            <BrandLogo inverted />
          </Link>

          <p className="text-sm sm:text-[15.5px] text-sky-50/90 font-medium leading-relaxed max-w-xl">
            {locale === "id"
              ? "PT Halal Lifestyle Indonesia adalah mitra strategis pendampingan Sertifikasi Halal BPJPH bagi UMKM, restoran, korporasi nasional, hingga importir menuju ekosistem halal global."
              : "PT Halal Lifestyle Indonesia is your strategic BPJPH Halal Certification partner for MSMEs, restaurants, national enterprises, and global importers."}
          </p>
        </div>

        {/* Middle Row: Links & Action Pills */}
        <div className="py-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Col 1: Layanan */}
            <div className="lg:col-span-3 space-y-3.5">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {locale === "id" ? "Layanan" : "Services"}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-sky-100/80">
                <li>
                  <Link href="/layanan/sihalal" className="hover:text-white transition-colors">
                    {locale === "id" ? "Pendampingan SIHALAL BPJPH" : "SIHALAL BPJPH Accompaniment"}
                  </Link>
                </li>
                <li>
                  <Link href="/layanan/sjph-audit" className="hover:text-white transition-colors">
                    {locale === "id" ? "Konsultasi, SJPH & Audit" : "Advisory, SJPH & Audit"}
                  </Link>
                </li>
                <li>
                  <Link href="/layanan/usaha-nasional" className="hover:text-white transition-colors">
                    {locale === "id" ? "Pelaku Usaha Nasional" : "Indonesian Businesses"}
                  </Link>
                </li>
                <li>
                  <Link href="/layanan/importir-global" className="hover:text-white transition-colors">
                    {locale === "id" ? "Importir & Produk Global" : "Importers & Global Goods"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 2: Regulasi */}
            <div className="lg:col-span-2 space-y-3.5">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {locale === "id" ? "Regulasi" : "Regulation"}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-sky-100/80">
                <li>
                  <Link href="/regulasi" className="hover:text-white transition-colors">
                    {locale === "id" ? "Wajib Halal 2026" : "2026 Mandate"}
                  </Link>
                </li>
                <li>
                  <Link href="/regulasi#regulasi" className="hover:text-white transition-colors">
                    {locale === "id" ? "12 Kategori Produk" : "12 Categories"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Profil */}
            <div className="lg:col-span-2 space-y-3.5">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {locale === "id" ? "Profil" : "Profile"}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-sky-100/80">
                <li>
                  <Link href="/profil/tentang" className="hover:text-white transition-colors">
                    {locale === "id" ? "Tentang Kami" : "About Us"}
                  </Link>
                </li>
                <li>
                  <Link href="/profil/ceo" className="hover:text-white transition-colors">
                    {locale === "id" ? "Profil CEO" : "CEO Profile"}
                  </Link>
                </li>
                <li>
                  <Link href="/profil/tim" className="hover:text-white transition-colors">
                    {locale === "id" ? "Tim Halal" : "Halal Team"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Kontak */}
            <div className="lg:col-span-2 space-y-3.5">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {locale === "id" ? "Kontak Kami" : "Contact Us"}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-sky-100/80">
                <li>
                  <Link href="/kontak" className="hover:text-white transition-colors font-medium text-white">
                    {locale === "id" ? "Halaman Kontak & Peta" : "Contact & Map"}
                  </Link>
                </li>
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: 2 Stacked Pill CTAs + Centered Social Icons */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-3 flex flex-col items-stretch sm:items-end space-y-3 pt-2 lg:pt-0">
              <Link
                href="/#konsultasi"
                className="w-full sm:w-52 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-[#0369A1] hover:bg-[#E5F5FA] text-sm font-bold transition-colors shadow-xs"
              >
                {locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-52 inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-white/85 text-white hover:bg-white/12 text-sm font-semibold transition-colors"
              >
                {locale === "id" ? "Hubungi WhatsApp" : "Chat on WhatsApp"}
              </a>

              <div className="w-full sm:w-52 flex items-center justify-center gap-5 pt-2 text-white/90">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="hover:text-[#98D4E4] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.85} />
                </a>
                <a
                  href={COMPANY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#98D4E4] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  aria-label="Email"
                  className="hover:text-[#98D4E4] transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.85} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-100/75">
            <p>© 2026 PT Halal Lifestyle Indonesia. All rights reserved.</p>
            <p>{COMPANY_CONTACT.instagramHandle}</p>
          </div>
      </div>
    </footer>
  );
}
