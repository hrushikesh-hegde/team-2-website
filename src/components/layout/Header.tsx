"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Globe,
  Layers,
  Menu,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  Database,
  Palette,
  Activity,
} from "lucide-react";
import { services, navLinks } from "@/data/charvex";

const serviceIcons: Record<string, React.ReactNode> = {
  "web-development": <Globe className="h-4 w-4 text-blue-600" />,
  "mobile-apps": <Smartphone className="h-4 w-4 text-teal-600" />,
  "ai-data-science": <Sparkles className="h-4 w-4 text-indigo-600" />,
  "machine-learning": <Cpu className="h-4 w-4 text-cyan-600" />,
  "erp-systems": <Database className="h-4 w-4 text-blue-700" />,
  "ui-ux-design": <Palette className="h-4 w-4 text-teal-600" />,
  "automation-devops": <Workflow className="h-4 w-4 text-indigo-600" />,
  "iot-solutions": <Activity className="h-4 w-4 text-cyan-700" />,
};

export default function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <header
        className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass-pill py-2.5 px-4 sm:px-6"
            : "bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-slate-950 via-blue-700 to-teal-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-base font-bold tracking-tight text-slate-950">
                Charvex Global
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                LLP • Engineering Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                megaOpen || pathname === "/services"
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>

            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-slate-100 text-slate-950 font-semibold"
                      : "text-slate-600 hover:bg-slate-100/70 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:-translate-y-0.5"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((p) => !p)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-100 mt-3 pt-4 pb-2 hidden lg:block"
            >
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-9 grid grid-cols-4 gap-2.5">
                  {services.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services#${s.id}`}
                      onClick={() => setMegaOpen(false)}
                      className="group rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition-all hover:border-blue-200 hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200/70 shadow-2xs">
                          {serviceIcons[s.id]}
                        </div>
                        <span className="text-xs font-semibold text-slate-900 group-hover:text-blue-700">
                          {s.shortTitle}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 line-clamp-2">
                        {s.tagline}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="col-span-3 flex flex-col justify-between rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-teal-50/70 p-4">
                  <div>
                    <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                      Charvex Studio
                    </span>
                    <h4 className="mt-2 text-sm font-bold text-slate-950">
                      Need a custom architecture roadmap?
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Speak directly with our lead engineers & solution architects.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center justify-between rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-900 hover:border-blue-300"
                    >
                      <span>All 8 Services</span>
                      <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center justify-between rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-slate-100 mt-3 pt-3 pb-2 lg:hidden"
            >
              <div className="grid grid-cols-1 gap-1.5">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-blue-50/70 px-3.5 py-2.5 text-sm font-semibold text-blue-700"
                >
                  Services & Solutions (8 Specialties)
                </Link>
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      pathname === item.href ? "bg-slate-100 text-slate-950 font-semibold" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
