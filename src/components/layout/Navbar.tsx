"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { CurvedHamburgerButton } from "@/components/ui/CurvedHamburgerButton";

const ConsultationActionDrawer = dynamic(
  () =>
    import("@/components/layout/NavbarModals").then(
      (mod) => mod.ConsultationActionDrawer
    ),
  { ssr: false }
);

const CurvedMobileMenu = dynamic(
  () =>
    import("@/components/ui/curved-menu").then((mod) => mod.CurvedMobileMenu),
  { ssr: false }
);

export function Navbar() {
  const { locale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hasLoadedDrawer, setHasLoadedDrawer] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasLoadedMobile, setHasLoadedMobile] = useState(false);

  const openConsultationDrawer = () => {
    setHasLoadedDrawer(true);
    setDrawerOpen(true);
  };

  const toggleMobileMenu = () => {
    setHasLoadedMobile(true);
    setMobileOpen((prev) => !prev);
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = NAV_ITEMS[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const openDrawer = () => {
      setHasLoadedDrawer(true);
      setDrawerOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenuId(null);
        setDrawerOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("open-consultation-drawer", openDrawer);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-consultation-drawer", openDrawer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <header
        onMouseLeave={() => setActiveMenuId(null)}
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-out ${
          scrolled
            ? "h-[68px] bg-white/96 backdrop-blur-md border-b border-slate-200/85 shadow-[0_8px_28px_rgba(2,132,199,0.08)]"
            : "h-[80px] sm:h-[84px] bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setActiveMenuId(null)}
            className="group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure rounded-lg"
          >
            <BrandLogo transparentHero={!scrolled} compact={scrolled} eager />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 mr-2"
            >
              {navItems.map((item) => {
                const hasDropdown = Boolean(item.children?.length);
                const isOpen = activeMenuId === item.id;

                if (!hasDropdown && item.href) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => setActiveMenuId(null)}
                      className={`px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-colors duration-200 ${
                        scrolled
                          ? "text-[#334155] hover:text-[#1E293B] hover:bg-brand-sky-mist"
                          : "text-white/95 hover:text-brand-sky drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setActiveMenuId(item.id)}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveMenuId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className={`px-3.5 py-2 rounded-lg text-[14px] font-semibold flex items-center gap-1 transition-colors duration-200 cursor-pointer ${
                        scrolled
                          ? isOpen
                            ? "text-[#1E293B] bg-brand-sky-mist"
                            : "text-[#334155] hover:text-[#1E293B] hover:bg-brand-sky-mist/70"
                          : isOpen
                          ? "text-brand-sky bg-white/10"
                          : "text-white/95 hover:text-brand-sky drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-brand-azure"
                            : scrolled
                            ? "text-slate-400"
                            : "text-white/80"
                        }`}
                        strokeWidth={2}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && item.children && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: CORPORATE_EASE }}
                          className="absolute left-0 top-full pt-2 w-60 z-50"
                        >
                          <div className="rounded-none bg-white border border-slate-200/90 shadow-lg p-1.5 space-y-0.5">
                            {item.children.map((link) => (
                              <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setActiveMenuId(null)}
                                className="group flex items-center justify-between px-3.5 py-2.5 rounded-none text-[13.5px] font-medium text-[#334155] hover:text-[#1E293B] hover:bg-brand-sky-mist transition-colors"
                              >
                                <span>{link.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-brand-azure opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="hidden lg:inline-flex">
              <ThemeToggle transparentHero={!scrolled} />
            </div>

            <LanguageToggle transparentHero={!scrolled} />

            <Button
              pill
              size="sm"
              variant={scrolled ? "primary" : "ocean"}
              onClick={() => {
                setActiveMenuId(null);
                openConsultationDrawer();
              }}
              className={`hidden sm:inline-flex px-5 py-2.5 text-[13px] ${
                !scrolled
                  ? "bg-brand-sky-deep text-white hover:bg-brand-sky-darker shadow-md ring-1 ring-white/25"
                  : ""
              }`}
            >
              <span>{locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}</span>
            </Button>

            <CurvedHamburgerButton
              isOpen={mobileOpen}
              onToggle={toggleMobileMenu}
              darkBars={scrolled}
            />
          </div>
        </div>

        <motion.div
          style={{ scaleX, opacity: scrolled ? 1 : 0 }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-sky-deep via-brand-azure to-brand-sky origin-left pointer-events-none transition-opacity duration-200"
        />
      </header>

      {hasLoadedDrawer && (
        <ConsultationActionDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      )}
      {hasLoadedMobile && (
        <CurvedMobileMenu
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          onOpenConsult={openConsultationDrawer}
        />
      )}
    </>
  );
}
