import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderBannerProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

/**
 * Clean Logo Sky-Blue Patterned Editorial Page Header Banner
 * Uses the signature sky-blue gradient + subtle topographic contour pattern (no distracting photo).
 */
export function PageHeaderBanner({
  breadcrumbs,
  title,
  subtitle,
  children,
}: PageHeaderBannerProps) {
  return (
    <section className="relative overflow-hidden bg-topo-blue-gradient pt-28 pb-12 sm:pt-36 sm:pb-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-brand-sky/25 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -bottom-24 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-brand-sky-deep/40 blur-[80px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5 sm:space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-brand-sky-soft/90"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-75" />}
                {crumb.href && !isLast ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-white font-semibold" : ""}>
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <h1 className="text-[26px] sm:text-[40px] lg:text-[46px] font-extrabold text-white tracking-[-0.025em] leading-[1.12] max-w-3xl">
          {title}
        </h1>

        <p className="text-[14.5px] sm:text-[17px] text-white/90 font-medium leading-relaxed max-w-2xl">
          {subtitle}
        </p>

        {children && <div className="pt-2">{children}</div>}
      </div>
    </section>
  );
}
