"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, ShieldCheck, Building2, Globe2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";

const SERVICE_HUB_CARDS = [
  {
    icon: ClipboardCheck,
    title: { id: "Pendampingan SIHALAL BPJPH", en: "SIHALAL BPJPH Accompaniment" },
    desc: {
      id: "Pengelolaan menyeluruh pendaftaran akun, unggah dokumen, hingga terbitnya Sertifikat Halal resmi.",
      en: "End-to-end management of account setup, document uploads, and official Halal Certificate issuance.",
    },
    href: "/layanan/sihalal",
  },
  {
    icon: ShieldCheck,
    title: { id: "Konsultasi, SJPH & Audit", en: "Advisory, SJPH & Audit" },
    desc: {
      id: "Penyusunan Manual SJPH, pelatihan Penyelia Halal & karyawan, serta simulasi audit lapangan LPH.",
      en: "Drafting SJPH Manuals, training Halal Supervisors & staff, and conducting LPH field pre-audits.",
    },
    href: "/layanan/sjph-audit",
  },
  {
    icon: Building2,
    title: { id: "Pelaku Usaha Nasional", en: "Indonesian Businesses" },
    desc: {
      id: "Pendampingan khusus bagi UMKM, restoran, katering, institusi, dan korporasi di seluruh Indonesia.",
      en: "Dedicated guidance for MSMEs, restaurants, catering, institutions, and enterprises nationwide.",
    },
    href: "/layanan/usaha-nasional",
  },
  {
    icon: Globe2,
    title: { id: "Importir & Produk Global", en: "Importers & Global Goods" },
    desc: {
      id: "Registrasi sertifikat halal luar negeri, review bahan baku, serta pemetaan kepatuhan impor menuju Wajib Halal Tahun 2028.",
      en: "Foreign halal certificate registration, material screening, and 2028 import compliance mapping.",
    },
    href: "/layanan/importir-global",
  },
];

export function ServicesHubContent() {
  const { locale } = useLanguage();

  return (
    <>
      <PageHeaderBanner
        breadcrumbs={[
          { label: locale === "id" ? "Beranda" : "Home", href: "/" },
          { label: locale === "id" ? "Layanan" : "Services" },
        ]}
        title={
          locale === "id"
            ? "Layanan Pendampingan Sertifikasi Halal BPJPH"
            : "BPJPH Halal Certification Advisory Services"
        }
        subtitle={
          locale === "id"
            ? "Pilih jalur pendampingan yang sesuai dengan kebutuhan bisnis Anda — dari pengajuan SIHALAL, penyusunan SJPH, hingga kepatuhan produk nasional dan impor."
            : "Choose the advisory pathway tailored to your business — from SIHALAL registration and SJPH drafting to domestic and import compliance."
        }
      />

      {/* 4 Dedicated Service Navigation Hub */}
      <section className="py-16 lg:py-20 bg-brand-sky-mist bg-topo-sky border-b border-slate-200/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_HUB_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group rounded-none bg-white border border-slate-200/90 hover:border-brand-azure p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3.5">
                    <div className="w-11 h-11 rounded-none bg-brand-sky-soft text-brand-azure flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>
                    <h2 className="text-[18px] font-bold text-[#1E293B] group-hover:text-brand-azure transition-colors">
                      {card.title[locale]}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {card.desc[locale]}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-azure">
                    <span>{locale === "id" ? "Selengkapnya" : "Learn More"}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ServicesShowcase />
    </>
  );
}
