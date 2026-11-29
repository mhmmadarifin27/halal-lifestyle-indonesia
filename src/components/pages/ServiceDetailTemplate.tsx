import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactTab } from "@/components/ui/FloatingContactTab";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { ConversionSection } from "@/components/sections/ConversionSection";

export interface ScopeRow {
  label: string;
  detail: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface RelatedServiceLink {
  label: string;
  href: string;
}

interface ServiceDetailTemplateProps {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  bgImage?: string;
  bgPosition?: string;
  featuredImage: string;
  featuredCaption: string;
  scopeHeading: string;
  scopeIntro: string;
  scopeRows: ScopeRow[];
  processHeading: string;
  processSteps: ProcessStep[];
  deliverables: string[];
  relatedServices: RelatedServiceLink[];
}

/**
 * Reusable Editorial Service Page Template for all 4 dedicated /layanan/* routes.
 */
export function ServiceDetailTemplate({
  breadcrumbLabel,
  title,
  subtitle,
  featuredImage,
  featuredCaption,
  scopeHeading,
  scopeIntro,
  scopeRows,
  processHeading,
  processSteps,
  deliverables,
  relatedServices,
}: ServiceDetailTemplateProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <FloatingContactTab />

      <main className="flex-1">
        <PageHeaderBanner
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Layanan", href: "/layanan" },
            { label: breadcrumbLabel },
          ]}
          title={title}
          subtitle={subtitle}
        />

        {/* Editorial Scope Split (Matching clean hairline definition ledger aesthetic) */}
        <section className="py-12 sm:py-18 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-brand-sky-mist shadow-md">
                  <Image
                    src={featuredImage}
                    alt={featuredCaption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <p className="mt-3 text-xs text-[#64748B]">{featuredCaption}</p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-[28px] sm:text-[36px] font-bold text-[#1E293B] leading-[1.14] tracking-[-0.02em]">
                    {scopeHeading}
                  </h2>
                  <p className="text-[15.5px] text-[#475569] leading-relaxed">
                    {scopeIntro}
                  </p>
                </div>

                <div className="border-t border-slate-200 divide-y divide-slate-200">
                  {scopeRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                    >
                      <h3 className="sm:col-span-4 text-[14.5px] font-bold text-brand-sky-deep">
                        {row.label}
                      </h3>
                      <p className="sm:col-span-8 text-[14.5px] text-[#475569] leading-relaxed">
                        {row.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Structured Process Roadmap + Deliverables */}
        <section className="py-18 lg:py-24 bg-brand-sky-mist bg-topo-sky border-t border-slate-200/80 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-azure">
                Alur Pendampingan
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-bold text-[#1E293B] leading-tight">
                {processHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs space-y-3"
                >
                  <span className="inline-block text-xs font-extrabold tracking-widest text-brand-azure bg-brand-sky-soft px-2.5 py-1 rounded-md">
                    {item.step}
                  </span>
                  <h3 className="text-[17px] font-bold text-[#1E293B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Deliverables & Cross-Links */}
            <div className="rounded-2xl bg-white border border-slate-200/85 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-lg font-bold text-[#1E293B]">
                  Hasil Utama Pendampingan
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#334155]">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-azure shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-sky-deep">
                  Layanan Terkait Lainnya
                </h3>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.href}
                      href={rel.href}
                      className="group flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0 text-sm font-semibold text-[#1E293B] hover:text-brand-azure transition-colors"
                    >
                      <span>{rel.label}</span>
                      <ArrowRight className="w-4 h-4 text-brand-azure transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
