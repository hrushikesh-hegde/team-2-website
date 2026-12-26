"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { KineticHeading, RevealBlock } from "@/components/motion/KineticText";
import { ProjectMockup } from "@/components/ui/ProjectMockups";
import { PartnerEmblem, TechLogoBadge } from "@/components/ui/TechAndPartnerGraphics";
import {
  caseStudies,
  CaseStudy,
  milestones,
  partners,
  technologies,
} from "@/data/charvex";
import WaveMesh3D from "@/components/three/WaveMesh3D";

export function CaseStudiesPreview() {
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const categories = ["All", "Web & Mobile", "IoT & Cloud", "ERP & Enterprise", "AI & Analytics"];

  const filtered = filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);

  return (
    <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Client Projects & Case Studies
            </span>
            <KineticHeading
              text="Production Platforms Built for Real Operational Impact"
              className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-slate-950 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cs, idx) => (
            <RevealBlock key={cs.id} delay={idx * 0.06}>
              <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 hover:border-blue-300">
                <div>
                  <div className="h-44 w-full rounded-xl bg-slate-50 p-1.5 border border-slate-100 overflow-hidden">
                    <ProjectMockup type={cs.mockupType} />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      {cs.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{cs.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                    {cs.client} — <span className="font-medium text-slate-700">{cs.industry}</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {cs.impact.slice(0, 2).map((m) => (
                      <div key={m.label} className="rounded-lg bg-slate-50 px-2.5 py-2">
                        <div className="font-display text-sm font-bold text-slate-950">{m.value}</div>
                        <div className="text-[10px] text-slate-500 line-clamp-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelected(cs)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href="/case-studies"
                      className="text-[11px] font-medium text-slate-500 hover:text-slate-900"
                    >
                      Full Portfolio →
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Case Study Interactive Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {selected.client} • {selected.category}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                {selected.headline}
              </h3>

              <div className="mt-5 h-52 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <ProjectMockup type={selected.mockupType} />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">The Challenge</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{selected.challenge}</p>
                </div>
                <div className="rounded-xl bg-blue-50/50 p-4 border border-blue-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">Engineered Solution</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{selected.solution}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {selected.impact.map((imp) => (
                  <div key={imp.label} className="rounded-xl border border-slate-200 p-3 text-center">
                    <div className="font-display text-xl font-bold text-blue-700">{imp.value}</div>
                    <div className="text-[11px] text-slate-600">{imp.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function InteractiveProcessPreview() {
  const [selectedTheme, setSelectedTheme] = useState<"Enterprise" | "3D Studio" | "AI Copilot">("3D Studio");

  return (
    <section className="bg-slate-50/60 py-20 sm:py-24 border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Our Development Process
            </span>
            <KineticHeading
              text="From Discovery Blueprint to Interactive 3D Launch"
              className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <span>View Full 6-Stage Methodology</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Interactive Process Step Cards inspired by Reference Video */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Step 1 */}
          <RevealBlock delay={0}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <span className="font-mono text-xs font-bold text-blue-600">Step 1</span>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
                  Tell Us About Your Vision
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  We map business KPIs, user personas, data integrations, and technical constraints into a clear blueprint.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {[
                  { title: "System Architecture", sub: "API & DB Spec", color: "from-blue-500/15 to-cyan-500/10" },
                  { title: "3D Motion Plan", sub: "WebGL Storyboard", color: "from-teal-500/15 to-blue-500/10" },
                  { title: "ERP & AI Scope", sub: "Workflow Map", color: "from-indigo-500/15 to-blue-500/10" },
                  { title: "Core Web Vitals", sub: "98+ Target", color: "from-sky-500/15 to-teal-500/10" },
                ].map((box) => (
                  <motion.div
                    key={box.title}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className={`rounded-xl border border-slate-200/80 bg-gradient-to-br ${box.color} p-3`}
                  >
                    <div className="text-xs font-bold text-slate-900">{box.title}</div>
                    <div className="mt-0.5 text-[10px] text-slate-600">{box.sub}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Step 2 */}
          <RevealBlock delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <span className="font-mono text-xs font-bold text-teal-600">Step 2</span>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
                  Select Architecture & Design
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Click below to preview how we tailor visual & system architecture to your exact product category.
                </p>
              </div>
              <div className="mt-6 space-y-2.5">
                {(["Enterprise", "3D Studio", "AI Copilot"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedTheme(mode)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                      selectedTheme === mode
                        ? "border-blue-500 bg-blue-50/70 text-blue-900 shadow-2xs"
                        : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-white"
                    }`}
                  >
                    <span>{mode} Blueprint</span>
                    <span className={`h-2.5 w-2.5 rounded-full ${selectedTheme === mode ? "bg-blue-600" : "bg-slate-300"}`} />
                  </button>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Step 3 */}
          <RevealBlock delay={0.16}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <span className="font-mono text-xs font-bold text-indigo-600">Step 3</span>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
                  Engineer, Verify & Launch
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Live staging previews, automated QA suites, and zero-downtime edge deployment with full IP handover.
                </p>
              </div>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-800">
                  <span>Active Mode: {selectedTheme}</span>
                  <span className="text-emerald-600">Staging Ready</span>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    ["3D & Motion FPS", "60 fps"],
                    ["Lighthouse SEO", "100 / 100"],
                    ["Automated CI/CD", "Passed"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[11px] border border-slate-100">
                      <span className="text-slate-600">{k}</span>
                      <span className="font-mono font-bold text-blue-700">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

export function PartnersSection() {
  const [activePartner, setActivePartner] = useState(partners[0].id);

  return (
    <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              <Handshake className="h-3.5 w-3.5" />
              <span>Our Partners</span>
            </span>
            <KineticHeading
              text="Strategic Technology & Ecosystem Partners"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>
          <Link
            href="/contact?service=partnership"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 self-start"
          >
            <span>Become a Partner</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {partners.map((partner) => {
            const active = activePartner === partner.id;
            return (
              <motion.div
                key={partner.id}
                onMouseEnter={() => setActivePartner(partner.id)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className={`rounded-3xl border p-7 transition-all cursor-pointer ${
                  active
                    ? "border-blue-300 bg-gradient-to-b from-blue-50/40 via-white to-white shadow-xl shadow-blue-900/5"
                    : "border-slate-200 bg-white shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <PartnerEmblem partner={partner} />
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                    Alliance Partner
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-950">
                  {partner.name}
                </h3>
                <div className="mt-1 text-xs font-semibold text-blue-700">
                  {partner.tier}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {partner.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {partner.collaborationAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TechStackSection() {
  const [tab, setTab] = useState<string>("All");
  const cats = ["All", "Frontend & 3D", "Backend & Data", "AI & ML", "Cloud & DevOps", "Mobile & IoT"];
  const visible = tab === "All" ? technologies : technologies.filter((t) => t.category === tab);

  const marqueeTags = [
    "Next.js 15",
    "Three.js WebGL",
    "React 19",
    "TypeScript",
    "PyTorch & RAG",
    "Custom ERP Engines",
    "MQTT IoT Telemetry",
    "AWS & Kubernetes",
    "Flutter & React Native",
    "Zero-Downtime CI/CD",
  ];

  return (
    <section className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/70 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Technologies & Tools
            </span>
            <KineticHeading
              text="Battle-Tested Engineering Stack Built for Longevity"
              className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>
          <Link
            href="/technologies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <span>Full Technical Architecture</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Animated Capability Pill Marquee */}
        <div className="mt-8 overflow-hidden py-2">
          <div className="animate-marquee gap-3">
            {[...marqueeTags, ...marqueeTags].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs whitespace-nowrap"
              >
                <Sparkles className="h-3 w-3 text-blue-600" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setTab(c)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                tab === c
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-slate-950"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.slice(0, 12).map((tech) => (
            <motion.div
              layout
              key={tech.name}
              whileHover={{ y: -4 }}
              className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <TechLogoBadge code={tech.code} color={tech.color} />
              <div>
                <div className="text-sm font-bold text-slate-950">{tech.name}</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                  {tech.category}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{tech.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function JourneyAndCtaSection() {
  return (
    <>
      {/* Company Journey & Milestones */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Company Journey & Milestones
            </span>
            <KineticHeading
              text="Steady Growth Powered by Engineering Rigor"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-5">
            {milestones.map((m, idx) => (
              <RevealBlock key={m.year} delay={idx * 0.08}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all">
                  <span className="inline-block rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {m.year}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {m.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Final Interactive 3D Wave CTA */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-28">
        <div className="absolute inset-0 opacity-75">
          <WaveMesh3D className="h-full w-full" density={36} />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="rounded-3xl glass-pill px-6 py-12 sm:px-12 sm:py-14">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-blue-700 to-teal-600 text-white shadow-md">
              <Layers className="h-6 w-6" />
            </div>
            <KineticHeading
              text="Start Building Something Extraordinary Today."
              className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            />
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600">
              Whether you need an interactive 3D corporate site, custom ERP, AI/ML copilot, or IoT dashboard—our engineers are ready to blueprint your launch.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:border-blue-300 transition-colors"
              >
                <span>Join Our Engineering Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
