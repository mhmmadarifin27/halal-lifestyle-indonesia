"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Search, Menu, ArrowRight, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/siteConfig";
import { CORPORATE_EASE } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  ConsultationActionDrawer,
  MobileNavDrawer,
  SearchModal,
} from "@/components/layout/NavbarModals";

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
    const openDrawer = () => setDrawerOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenuId(null);
        setSearchOpen(false);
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
            className="group shrink-0 focus:outline-none"
          >
            <BrandLogo transparentHero={!scrolled} compact={scrolled} />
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
                          ? "text-[#334155] hover:text-[#1E293B] hover:bg-[#F2FAFC]"
                          : "text-white/95 hover:text-[#98D4E4] drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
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
                            ? "text-[#1E293B] bg-[#F2FAFC]"
                            : "text-[#334155] hover:text-[#1E293B] hover:bg-[#F2FAFC]/70"
                          : isOpen
                          ? "text-[#98D4E4] bg-white/10"
                          : "text-white/95 hover:text-[#98D4E4] drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-[#0284C7]"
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
                          <div className="rounded-xl bg-white border border-slate-200/90 shadow-[0_16px_36px_rgba(2,132,199,0.12)] p-1.5 space-y-0.5">
                            {item.children.map((link) => (
                              <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setActiveMenuId(null)}
                                className="group flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium text-[#334155] hover:text-[#1E293B] hover:bg-[#F2FAFC] transition-colors"
                              >
                                <span>{link.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#0284C7] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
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

            <button
              type="button"
              onClick={() => {
                setActiveMenuId(null);
                setSearchOpen(true);
              }}
              aria-label={locale === "id" ? "Cari layanan atau kategori" : "Search services"}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "text-[#334155] hover:text-[#1E293B] hover:bg-[#F2FAFC]"
                  : "text-white hover:bg-white/15 drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.85} />
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className={`hidden sm:inline-flex items-center rounded-full border p-0.5 text-xs font-bold transition-colors ${
                scrolled
                  ? "border-slate-200 bg-slate-50"
                  : "border-white/30 bg-black/20 backdrop-blur-xs"
              }`}
            >
              <Globe
                className={`w-3.5 h-3.5 ml-2 mr-1 ${
                  scrolled ? "text-[#0284C7]" : "text-[#98D4E4]"
                }`}
                strokeWidth={1.75}
              />
              <button
                type="button"
                onClick={() => setLocale("id")}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  locale === "id"
                    ? scrolled
                      ? "bg-[#0284C7] text-white"
                      : "bg-white text-[#1E293B]"
                    : scrolled
                    ? "text-[#64748B] hover:text-[#0F172A]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  locale === "en"
                    ? scrolled
                      ? "bg-[#0284C7] text-white"
                      : "bg-white text-[#1E293B]"
                    : scrolled
                    ? "text-[#64748B] hover:text-[#0F172A]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Button
              pill
              size="sm"
              variant={scrolled ? "primary" : "sky"}
              onClick={() => {
                setActiveMenuId(null);
                setDrawerOpen(true);
              }}
              className={`hidden sm:inline-flex px-5 py-2.5 text-[13px] ${
                !scrolled
                  ? "bg-[#8CD4EC] text-white hover:bg-[#72C8E6] shadow-[0_4px_16px_rgba(2,132,199,0.22)]"
                  : ""
              }`}
            >
              <span>{locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}</span>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                scrolled
                  ? "text-[#1E293B] hover:bg-[#F2FAFC]"
                  : "text-white hover:bg-white/15 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
              }`}
            >
              <Menu className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX, opacity: scrolled ? 1 : 0 }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#98D4E4] origin-left pointer-events-none transition-opacity duration-200"
        />
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ConsultationActionDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenConsult={() => setDrawerOpen(true)}
      />
    </>
  );
}
