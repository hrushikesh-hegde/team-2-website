import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { services } from "@/data/charvex";
import { RevealBlock } from "@/components/motion/KineticText";

export const metadata: Metadata = {
  title: "Services & Solutions",
  description:
    "Explore Charvex Global LLP services: Web Development, Mobile Apps, AI & Data Science, Machine Learning, ERP Systems, UI/UX Design, Automation & DevOps, and IoT Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="8 Core Engineering Practices"
        breadcrumb="Services & Solutions"
        title="Comprehensive Technology Solutions Engineered Around Your Business"
        description="Explore what we offer, how each solution works end-to-end, and the measurable operational advantages we deliver across web, mobile, AI, ERP, DevOps, and IoT."
      />

      {/* Quick Anchor Pills */}
      <section className="sticky top-20 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-colors"
            >
              {s.shortTitle}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, idx) => (
            <RevealBlock key={service.id} delay={0.04}>
              <article
                id={service.id}
                className="scroll-mt-36 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between border-b border-slate-100 pb-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-white">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        {service.shortTitle}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      {service.title}
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
                    <div className="rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-left lg:text-right">
                      <div className="font-display text-xl font-bold text-blue-700">
                        {service.metric.value}
                      </div>
                      <div className="text-[11px] font-medium text-slate-600">{service.metric.label}</div>
                    </div>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                    >
                      <span>Enquire About {service.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* 3-Column Elaboration: What We Offer, How It Works, Business Benefits */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {/* What We Offer */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      What We Offer
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.whatWeOffer.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How Our Solution Works */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      How Our Solution Works
                    </h3>
                    <div className="mt-3.5 space-y-3">
                      {service.howItWorks.map((step) => (
                        <div key={step.step} className="rounded-xl bg-white border border-slate-200/70 p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                              {step.step}
                            </span>
                            <span className="text-xs font-bold text-slate-900">{step.title}</span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{step.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Business Benefits & Stack */}
                  <div className="flex flex-col justify-between rounded-2xl border border-blue-100/80 bg-gradient-to-b from-blue-50/40 to-white p-5">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                        Business Benefits
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        {service.businessBenefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                            <Layers className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200/70">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Core Stack & Deliverables
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white border border-slate-200 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>
    </>
  );
}
