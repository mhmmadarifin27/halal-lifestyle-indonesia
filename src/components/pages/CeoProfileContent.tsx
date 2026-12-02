"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ArrowRight,
  Scale,
  ClipboardCheck,
  ShieldCheck,
  Globe2,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CEO_BIOGRAPHY } from "@/data/companyData";
import { COMPANY_CONTACT, buildWhatsAppUrl } from "@/data/siteConfig";
import {
  VIEWPORT_CONFIG,
  cardRevealVariant,
  slideFromLeftVariant,
  slideFromRightVariant,
  staggerContainerVariant,
} from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

export function CeoProfileContent() {
  const { locale } = useLanguage();

  const competencies = [
    {
      icon: Scale,
      title: { id: "Latar Belakang Hukum & Regulasi", en: "Legal & Regulatory Mastery" },
      desc: {
        id: "Pemahaman mendalam terhadap UU Jaminan Produk Halal & regulasi BPJPH nasional untuk kepatuhan legal usaha.",
        en: "Deep expertise in Indonesia's Halal Product Assurance Law and national BPJPH governance.",
      },
    },
    {
      icon: ClipboardCheck,
      title: { id: "Analisis Bahan & Proses Produksi", en: "Material & Production Screening" },
      desc: {
        id: "Meninjau titik kritis bahan baku, pemasok, dan alur produksi di sektor F&B, restoran, UMKM hingga manufaktur.",
        en: "Critical-point screening of ingredients, suppliers, and workflows across F&B, MSMEs, and industry.",
      },
    },
    {
      icon: ShieldCheck,
      title: { id: "Penyusunan SJPH & Audit Halal", en: "SJPH Architecture & Audit Leadership" },
      desc: {
        id: "Merancang Sistem Jaminan Produk Halal terstruktur serta mendampingi langsung pemeriksaan audit LPH.",
        en: "Designing structured Halal Product Assurance Systems and leading clients through LPH audits.",
      },
    },
    {
      icon: Globe2,
      title: { id: "Visi Produsen Halal Global", en: "Global Halal Producer Vision" },
      desc: {
        id: "Mendorong budaya halal berkelanjutan dan meningkatkan daya saing produk Indonesia di pasar internasional.",
        en: "Cultivating sustainable halal culture and lifting Indonesian product competitiveness globally.",
      },
    },
  ];

  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo Muhammad Bobby, M.H / PT Halal Lifestyle Indonesia, saya ingin menjadwalkan konsultasi sertifikasi halal."
      : "Hello Muhammad Bobby, M.H / PT Halal Lifestyle Indonesia, I would like to schedule a halal certification consultation."
  );

  return (
    <>
      <PageHeaderBanner
        breadcrumbs={[
          { label: locale === "id" ? "Beranda" : "Home", href: "/" },
          { label: locale === "id" ? "Profil" : "Profile" },
          { label: locale === "id" ? "Profil CEO" : "CEO Profile" },
        ]}
        title={CEO_BIOGRAPHY.name}
        subtitle={`${CEO_BIOGRAPHY.role[locale]} — ${COMPANY_CONTACT.name}`}
      />

      {/* Main CEO Biography Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Editorial Portrait */}
            <motion.div
              variants={slideFromLeftVariant}
              initial="hidden"
              animate="visible"
              className="lg:col-span-5"
            >
              <div className="relative rounded-none overflow-hidden shadow-[0_20px_50px_rgba(2,132,199,0.14)] border border-slate-200 aspect-[4/4.5] bg-[#0284C7]">
                <Image
                  src={CEO_BIOGRAPHY.editorialImage}
                  alt={CEO_BIOGRAPHY.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-sky-deep/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-sky">
                    {CEO_BIOGRAPHY.credential[locale]}
                  </p>
                  <p className="text-xl font-bold text-white mt-0.5">
                    {CEO_BIOGRAPHY.name}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Complete Authentic Biography */}
            <motion.div
              variants={slideFromRightVariant}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-6"
            >
              <Badge variant="sky">
                <Award className="w-3.5 h-3.5 text-brand-azure" />
                <span>
                  {locale === "id"
                    ? "Konsultan Sertifikasi Halal Profesional"
                    : "Professional Halal Certification Consultant"}
                </span>
              </Badge>

              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#1E293B] leading-tight">
                {CEO_BIOGRAPHY.name}
              </h2>

              <div className="space-y-4 text-[16px] text-[#334155] leading-[1.75]">
                {CEO_BIOGRAPHY.paragraphs[locale].map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-3.5">
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  <Button pill size="lg">
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {locale === "id"
                        ? "Konsultasi Bersama Tim Kami"
                        : "Consult With Our Team"}
                    </span>
                  </Button>
                </a>
                <Link href="/profil/tim">
                  <Button variant="outline" pill size="lg">
                    <span>
                      {locale === "id" ? "Lihat Struktur Tim Halal" : "View Halal Expert Team"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* 4 Competency Highlights */}
          <div className="pt-12 border-t border-slate-200/80">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-7">
              {locale === "id"
                ? "Fokus Kompetensi & Pendampingan"
                : "Core Competencies & Advisory Focus"}
            </h3>
            <motion.div
              variants={staggerContainerVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {competencies.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title.id}
                    variants={cardRevealVariant}
                    whileHover={{ y: -4 }}
                    className="rounded-none bg-brand-sky-mist border border-brand-sky/50 p-6 space-y-3 transition-colors duration-300"
                  >
                    <div className="w-11 h-11 rounded-none bg-brand-azure text-brand-sky flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="text-[16px] font-bold text-[#1E293B] leading-snug">
                      {item.title[locale]}
                    </h4>
                    <p className="text-xs text-[#334155] leading-relaxed">
                      {item.desc[locale]}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
