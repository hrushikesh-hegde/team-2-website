"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Database,
  Palette,
  Activity,
} from "lucide-react";
import HeroScene3D from "@/components/three/HeroScene3D";
import WaveMesh3D from "@/components/three/WaveMesh3D";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { AnimatedCounter, KineticHeading, RevealBlock } from "@/components/motion/KineticText";
import { services, products } from "@/data/charvex";

const iconMap: Record<string, React.ReactNode> = {
  "web-development": <Globe className="h-5 w-5 text-blue-600" />,
  "mobile-apps": <Smartphone className="h-5 w-5 text-teal-600" />,
  "ai-data-science": <Sparkles className="h-5 w-5 text-indigo-600" />,
  "machine-learning": <Cpu className="h-5 w-5 text-cyan-600" />,
  "erp-systems": <Database className="h-5 w-5 text-blue-700" />,
  "ui-ux-design": <Palette className="h-5 w-5 text-teal-600" />,
  "automation-devops": <Workflow className="h-5 w-5 text-indigo-600" />,
  "iot-solutions": <Activity className="h-5 w-5 text-cyan-700" />,
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white studio-dot-bg pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-slate-100">
      {/* Soft Studio Lighting Radial Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-blue-100/70 via-cyan-50/50 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-teal-100/50 via-blue-50/30 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <span>Charvex Global LLP • Digital Engineering & 3D Studio</span>
            </motion.div>

            <KineticHeading
              as="h1"
              text="Interactive Software & 3D Systems Built for Enterprise Scale"
              className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem] lg:leading-[1.08]"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              We design and engineer high-velocity web platforms, mobile apps, custom ERPs, applied AI/ML models, and connected IoT ecosystems—combining minimalist precision with immersive 3D interactivity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-950/10 transition-all hover:bg-blue-700 hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition-all hover:border-blue-300 hover:text-blue-700"
              >
                <span>Explore Case Studies</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Corporate Trust Pillars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/70"
            >
              {[
                { icon: <ShieldCheck className="h-4 w-4 text-blue-600" />, text: "100% Code & IP Ownership" },
                { icon: <Layers className="h-4 w-4 text-teal-600" />, text: "Direct Lead Architects" },
                { icon: <Sparkles className="h-4 w-4 text-indigo-600" />, text: "60fps WebGL & AI Ready" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive 3D Viewport */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[380px] sm:h-[470px] lg:h-[530px] w-full rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-blue-50/40 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.14)] overflow-hidden"
            >
              <HeroScene3D className="h-full w-full" />

              {/* Floating Studio Telemetry Chips */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-4 left-4 rounded-xl glass-pill px-3.5 py-2 text-xs"
              >
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Interactive 3D Core</span>
                </div>
                <p className="text-[10px] text-slate-500">Move pointer to orbit scene</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="pointer-events-none absolute top-4 right-4 hidden sm:block rounded-xl glass-pill px-3.5 py-2 text-right"
              >
                <div className="font-mono text-xs font-bold text-blue-700">98+ Lighthouse</div>
                <div className="text-[10px] text-slate-500">Sub-second Edge SSR</div>
              </motion.div>

              <a
                href="#kinetic-statement"
                className="group absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl glass-pill px-4 py-2.5 text-xs font-semibold text-slate-900 transition-transform hover:scale-105"
              >
                <span>Scroll down & dive in</span>
                <ArrowDown className="h-3.5 w-3.5 text-blue-600 transition-transform group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScrollStatementBand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const step1Opacity = useTransform(scrollYProgress, [0.1, 0.25, 0.42], [0.25, 1, 0.25]);
  const step2Opacity = useTransform(scrollYProgress, [0.35, 0.52, 0.68], [0.25, 1, 0.25]);
  const step3Opacity = useTransform(scrollYProgress, [0.6, 0.78, 0.94], [0.25, 1, 0.35]);
  const scaleHeading = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.96, 1.03, 0.98]);

  return (
    <section
      id="kinetic-statement"
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white py-20 sm:py-28 border-b border-slate-100"
    >
      <div className="absolute inset-0 opacity-65">
        <WaveMesh3D className="h-full w-full" density={32} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block rounded-full border border-slate-200 bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 shadow-2xs">
          Beyond Static Corporate Sites
        </span>

        <motion.div style={{ scale: scaleHeading }} className="mt-8 space-y-3 sm:space-y-4">
          <motion.p
            style={{ opacity: step1Opacity }}
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950"
          >
            Architectural Precision.
          </motion.p>
          <motion.p
            style={{ opacity: step2Opacity }}
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-600 bg-clip-text text-transparent"
          >
            Real-Time 3D & Motion Engineering.
          </motion.p>
          <motion.p
            style={{ opacity: step3Opacity }}
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950"
          >
            Enterprise AI, ERP & Cloud Reliability.
          </motion.p>
        </motion.div>

        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
          Every interface we craft demonstrates our technical depth—pairing interactive WebGL motion with measurable business conversion and clean codebase ownership.
        </p>
      </div>
    </section>
  );
}

export function MetricsBand() {
  const stats = [
    { value: 25, suffix: "+", label: "Sample Projects Delivered", sub: "Placeholder metric — confirm with team" },
    { value: 15, suffix: "+", label: "Sample Client Partners", sub: "Placeholder metric — confirm with team" },
    { value: 50, suffix: "+", label: "Engineers & Interns (Mock)", sub: "Placeholder metric — confirm with team" },
    { value: 99, suffix: ".9%", label: "Target Cloud Uptime SLA", sub: "CI/CD, Monitoring & Auto-Scaling" },
  ];

  return (
    <section className="bg-white py-14 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((st, idx) => (
            <RevealBlock key={st.label} delay={idx * 0.08}>
              <TiltCard3D intensity={7} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6">
                <div className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
                  <AnimatedCounter target={st.value} suffix={st.suffix} />
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">{st.label}</div>
                <div className="mt-1 text-xs text-slate-500">{st.sub}</div>
              </TiltCard3D>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesShowcase() {
  return (
    <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Services & Solutions
            </span>
            <KineticHeading
              text="Eight Specialized Engineering Practices Under One Roof"
              className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700 transition-colors self-start"
          >
            <span>Explore Full Service Specs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <RevealBlock key={service.id} delay={idx * 0.05}>
              <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 hover:border-blue-200">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 shadow-2xs group-hover:scale-110 transition-transform duration-300">
                      {iconMap[service.id]}
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600">
                      {service.metric.value}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {service.whatWeOffer.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600 mt-0.5" />
                        <span className="line-clamp-2">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <Link
                    href={`/services#${service.id}`}
                    className="text-xs font-semibold text-slate-800 hover:text-blue-700 inline-flex items-center gap-1"
                  >
                    <span>How it works</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </TiltCard3D>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FannedPlatformsDeck() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative overflow-hidden bg-slate-50/70 py-20 sm:py-28 border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
            Products & Platforms
          </span>
          <KineticHeading
            text="Unlocking Proprietary Charvex Platforms in Production"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          />
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Inspired by interactive 3D card choreography—explore our in-house platforms powering talent cohorts, helpdesk SLAs, AI knowledge copilots, and live client delivery.
          </p>
        </div>

        {/* 3D Interactive Fanned Card Deck */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 py-4" style={{ perspective: 1200 }}>
            {products.map((prod, i) => {
              const isSelected = i === activeIdx;
              const offset = i - activeIdx;
              return (
                <motion.button
                  key={prod.id}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  whileHover={{ y: -12, scale: 1.03 }}
                  animate={{
                    rotateY: offset * -8,
                    rotateZ: offset * 2.5,
                    scale: isSelected ? 1.04 : 0.94,
                    zIndex: isSelected ? 30 : 20 - Math.abs(offset),
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={`relative w-full sm:w-52 sm:-ml-6 first:sm:ml-0 rounded-2xl border p-5 text-left transition-colors shadow-lg cursor-pointer ${
                    isSelected
                      ? "border-blue-500 bg-white shadow-blue-900/10"
                      : "border-slate-200 bg-white/90 hover:border-blue-300"
                  }`}
                >
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                    {prod.badge}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-950">
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 line-clamp-3">
                    {prod.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-blue-700">
                    <span>{prod.stats[0].value}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Platform Spotlight Panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={products[activeIdx].id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  {products[activeIdx].category}
                </span>
                <span className="font-mono text-xs text-slate-400">0{activeIdx + 1} / 04</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">
                {products[activeIdx].name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {products[activeIdx].description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {products[activeIdx].features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-slate-100">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Explore Platform Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?service=${products[activeIdx].id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-300"
                >
                  <span>Request Demo</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
