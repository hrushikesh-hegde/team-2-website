import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Compass, ShieldCheck, Users } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { RevealBlock } from "@/components/motion/KineticText";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { milestones } from "@/data/charvex";
import { PartnersSection } from "@/components/home/HomeSectionsB";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Charvex Global LLP—our engineering culture, vision, direct architect model, and company milestones.",
};

const values = [
  {
    icon: <Code2 className="h-5 w-5 text-blue-600" />,
    title: "Production Craft Over Templates",
    text: "We write clean, modular TypeScript, Python, and WebGL architectures designed for multi-year maintainability rather than brittle page-builder shortcuts.",
  },
  {
    icon: <Users className="h-5 w-5 text-teal-600" />,
    title: "Direct Architect Collaboration",
    text: "Clients collaborate directly with the engineers and UI/UX leads designing and shipping their platform—no telephone-game handoffs.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-indigo-600" />,
    title: "100% Client IP & Ownership",
    text: "Every domain, cloud account, repository, and trained data pipeline remains completely owned by your organization with zero vendor lock-in.",
  },
  {
    icon: <Compass className="h-5 w-5 text-cyan-600" />,
    title: "Measurable Business Outcomes",
    text: "Whether lowering warehouse reconciliation time or lifting web enquiry conversions, every sprint maps to concrete operational metrics.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Charvex Global LLP"
        breadcrumb="About Us"
        title="Engineering Studio Built for Clarity, Depth & Enterprise Trust"
        description="Charvex Global LLP is a software engineering, applied AI, and interactive digital design firm helping ambitious businesses build resilient web, mobile, ERP, and IoT platforms."
      />

      {/* Mission & Vision */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <RevealBlock>
            <div className="h-full rounded-3xl border border-slate-200 bg-slate-50/70 p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Who We Are</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
                A Multi-Disciplinary Engineering Partner
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Founded as an engineering and software solutions firm (placeholder corporate overview — confirm exact history with Charvex Global LLP), we bridge minimalist corporate UI/UX with deep systems engineering—spanning Next.js & Three.js web platforms, custom ERPs, AI copilots, and IoT telemetry portals.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Full-lifecycle engineering from discovery blueprint to cloud SLA care",
                  "Dedicated in-house Product Lab & structured Internship Cohort Academy",
                  "Clean documentation, automated testing, and transparent weekly demos",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <div className="h-full rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-teal-50/60 p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Our Vision</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
                Make Enterprise Software Effortless to Use & Impossible to Outgrow
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Too many organizations settle for clunky legacy tools or generic template websites that fail to reflect their true operational quality. Our vision is to raise the standard—delivering interactive, fast, and intelligent software tailored around how your business actually wins.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-300"
                >
                  <span>Join Our Team</span>
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Core Engineering Values */}
      <section className="bg-slate-50/60 py-16 sm:py-20 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
            How Charvex Global LLP Operates
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealBlock key={v.title} delay={i * 0.06}>
                <TiltCard3D className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                    {v.icon}
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950">{v.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{v.text}</p>
                </TiltCard3D>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
            Company Journey & Milestones
          </h2>
          <div className="mt-8 space-y-4">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:bg-white hover:border-blue-200 transition-colors"
              >
                <span className="inline-flex h-10 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-950 font-mono text-sm font-bold text-white">
                  {m.year}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-950">{m.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </>
  );
}
