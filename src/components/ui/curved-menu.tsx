"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  COMPANY_CONTACT,
  NAV_ITEMS,
  buildWhatsAppUrl,
  type NavItemConfig,
} from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const CURVE_EASE = [0.76, 0, 0.24, 1] as const;

const MENU_SLIDE_ANIMATION: Variants = {
  initial: { x: "calc(100% + 100px)" },
  enter: {
    x: "0%",
    transition: { duration: 0.72, ease: CURVE_EASE },
  },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.65, ease: CURVE_EASE },
  },
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
 * Elastic SVG Left-Edge Curve — bows smoothly during drawer slide-in & slide-out
 */
function Curve() {
  const [viewportH, setViewportH] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerHeight : 900
  );

  useEffect(() => {
    const onResize = () => setViewportH(window.innerHeight);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const initialPath = `M100 0 L200 0 L200 ${viewportH} L100 ${viewportH} Q-100 ${viewportH / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${viewportH} L100 ${viewportH} Q100 ${viewportH / 2} 100 0`;

  const curveVariants: Variants = {
    initial: { d: initialPath },
    enter: {
      d: targetPath,
      transition: { duration: 0.85, ease: CURVE_EASE },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.65, ease: CURVE_EASE },
    },
  };

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-0 -left-[99px] w-[100px] h-full stroke-none fill-white"
    >
      <motion.path
        variants={curveVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      />
    </svg>
  );
}

/**
 * Morphing 3-bar-to-X Hamburger Trigger Button (inline in Navbar)
 */
export interface CurvedHamburgerButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  darkBars: boolean;
}

export function CurvedHamburgerButton({
  isOpen,
  onToggle,
  darkBars,
}: CurvedHamburgerButtonProps) {
  const barColor = isOpen
    ? "bg-[#0F172A]"
    : darkBars
    ? "bg-[#1E293B]"
    : "bg-white";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
      aria-expanded={isOpen}
      className={`lg:hidden relative z-[80] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 ${
        isOpen
          ? "bg-slate-100 hover:bg-slate-200/80"
          : darkBars
          ? "hover:bg-brand-sky-mist"
          : "hover:bg-white/15"
      }`}
    >
      <span className="relative w-5.5 h-4 flex flex-col justify-between items-center">
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${barColor} ${
            isOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-200 ${barColor} ${
            isOpen ? "opacity-0 scale-x-0" : "opacity-100"
          }`}
        />
        <span
          className={`block h-[2px] w-5.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${barColor} ${
            isOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </span>
    </button>
  );
}

/**
 * Kinetic Letter-Stagger Row inside Curved Mobile Menu
 */
function AnimatedMenuHeading({ text }: { text: string }) {
  return (
    <motion.span
      variants={{
        initial: { x: 0 },
        whileHover: { x: -4 },
      }}
      transition={{
        type: "spring",
        staggerChildren: 0.025,
        stiffness: 340,
        damping: 26,
      }}
      className="inline-flex flex-wrap"
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={{
            initial: { x: 0 },
            whileHover: { x: 4 },
          }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

function CurvedNavItemRow({
  item,
  index,
  isExpanded,
  onToggleExpand,
  onNavigate,
}: {
  item: NavItemConfig;
  index: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onNavigate: () => void;
}) {
  const numLabel = `0${index + 1}.`;
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren && item.href) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 36 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.08 + index * 0.055,
          ease: CURVE_EASE,
        }}
        whileHover="whileHover"
        className="border-b border-slate-200/90"
      >
        <Link
          href={item.href}
          onClick={onNavigate}
          className="group py-4 flex items-center justify-between gap-3 text-[#0F172A] hover:text-brand-azure transition-colors"
        >
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-bold tracking-wider text-brand-azure/85 tabular-nums font-mono">
              {numLabel}
            </span>
            <span className="font-[family-name:var(--font-heading)] text-[22px] font-bold tracking-[-0.02em] leading-none">
              <AnimatedMenuHeading text={item.label} />
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-azure group-hover:translate-x-1 transition-all shrink-0" />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 36 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.08 + index * 0.055,
        ease: CURVE_EASE,
      }}
      className="border-b border-slate-200/90"
    >
      <motion.button
        type="button"
        whileHover="whileHover"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className="w-full py-4 flex items-center justify-between gap-3 text-left text-[#0F172A] hover:text-brand-azure transition-colors cursor-pointer"
      >
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-bold tracking-wider text-brand-azure/85 tabular-nums font-mono">
            {numLabel}
          </span>
          <span className="font-[family-name:var(--font-heading)] text-[22px] font-bold tracking-[-0.02em] leading-none">
            <AnimatedMenuHeading text={item.label} />
          </span>
        </div>
        <ChevronDown
          className={`w-4.5 h-4.5 text-brand-azure transition-transform duration-250 shrink-0 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded && item.children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: CORPORATE_EASE }}
            className="overflow-hidden"
          >
            <div className="pl-8 pb-3.5 space-y-1">
              {item.children.map((sub) => (
                <Link
                  key={sub.label}
                  href={sub.href}
                  onClick={onNavigate}
                  className="group flex items-center justify-between py-2 px-3 rounded-xl text-[14px] font-medium text-[#334155] hover:text-brand-sky-deep hover:bg-brand-sky-mist transition-colors"
                >
                  <span>{sub.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-azure opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export interface CurvedMobileMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenConsult: () => void;
}

/**
 * Curved Mobile Menu Drawer — Integrated with all PT Halal Lifestyle Indonesia
 * navigation links, expandable submenus, theme & language controls, CTA, and brand footer.
 */
export function CurvedMobileMenu({
  open,
  onClose,
  onOpenConsult,
}: CurvedMobileMenuProps) {
  const { locale } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>("layanan");
  const items = NAV_ITEMS[locale];

  const waHref = buildWhatsAppUrl(
    locale === "id"
      ? "Halo PT Halal Lifestyle Indonesia, saya ingin berkonsultasi mengenai Sertifikasi Halal BPJPH."
      : "Hello PT Halal Lifestyle Indonesia, I would like to consult regarding BPJPH Halal Certification."
  );

  // Lock body scroll cleanly while drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence mode="wait">
      {open && (
        <>
          {/* Translucent Backdrop */}
          <motion.div
            key="curved-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: CORPORATE_EASE }}
            onClick={onClose}
            className="fixed inset-0 z-[65] bg-slate-950/35 backdrop-blur-[2px] lg:hidden"
          />

          {/* Elastic Curved Slide-In Drawer */}
          <motion.aside
            key="curved-drawer"
            variants={MENU_SLIDE_ANIMATION}
            initial="initial"
            animate="enter"
            exit="exit"
            aria-label={locale === "id" ? "Navigasi Mobile" : "Mobile Navigation"}
            className="fixed top-0 right-0 z-[70] h-[100dvh] w-[88vw] max-w-[390px] bg-white shadow-2xl flex flex-col lg:hidden"
          >
            {/* Signature Elastic Left Curve */}
            <Curve />

            {/* Top Drawer Header with Brand Logo & Morphing Close Trigger */}
            <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between gap-3">
              <BrandLogo compact />
              <CurvedHamburgerButton
                isOpen={true}
                onToggle={onClose}
                darkBars={true}
              />
            </div>

            {/* Scrollable Editorial Navigation Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 custom-scrollbar">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#64748B] pb-2 border-b border-slate-200/90">
                {locale === "id" ? "Navigasi" : "Navigation"}
              </p>

              <nav aria-label="Mobile Navigation Links">
                {items.map((nav, idx) => (
                  <CurvedNavItemRow
                    key={nav.id}
                    item={nav}
                    index={idx}
                    isExpanded={expandedId === nav.id}
                    onToggleExpand={() =>
                      setExpandedId((prev) => (prev === nav.id ? null : nav.id))
                    }
                    onNavigate={onClose}
                  />
                ))}
              </nav>

              {/* Theme & Language Preferences */}
              <div className="mt-6 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {locale === "id" ? "Tema Warna" : "Color Theme"}
                  </span>
                  <ThemeToggle fullLabel />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {locale === "id" ? "Bahasa" : "Language"}
                  </span>
                  <LanguageToggle fullLabel />
                </div>
              </div>
            </div>

            {/* Bottom CTA + Direct Brand Channels Footer */}
            <div className="px-6 py-4 border-t border-slate-200/80 bg-brand-sky-mist/80 space-y-3.5">
              <Button
                pill
                className="w-full"
                onClick={() => {
                  onClose();
                  onOpenConsult();
                }}
              >
                <span>
                  {locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <div className="flex items-center justify-between px-2 pt-0.5 text-xs font-semibold text-[#475569]">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-azure transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-azure transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-brand-azure" />
                  <span>Instagram</span>
                </a>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-brand-azure transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-azure" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CurvedMobileMenu;
