import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { InteractiveProcessPreview } from "@/components/home/HomeSectionsB";
import { processStages } from "@/data/charvex";
import { RevealBlock } from "@/components/motion/KineticText";

export const metadata: Metadata = {
  title: "Our Development Process",
  description:
    "Discover Charvex Global LLP's transparent 6-stage software development methodology from discovery blueprint to edge deployment and SLA care.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        badge="Delivery Methodology"
        breadcrumb="Development Process"
        title="Transparent, Milestone-Driven Engineering From Blueprint to Scale"
        description="Every Charvex project follows a disciplined 6-stage lifecycle designed to remove ambiguity, surface live staging builds early, and guarantee clean IP ownership."
      />

      <InteractiveProcessPreview />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {processStages.map((stage, idx) => (
              <RevealBlock key={stage.phase} delay={idx * 0.05}>
                <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8 hover:bg-white hover:border-blue-200 transition-colors">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 font-mono text-sm font-bold text-white">
                          {stage.phase}
                        </span>
                        <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
                          {stage.duration}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
                        {stage.title}
                      </h2>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="text-sm leading-relaxed text-slate-600">{stage.summary}</p>
                    </div>

                    <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Key Deliverables
                      </div>
                      <ul className="mt-2.5 space-y-2">
                        {stage.outputs.map((out) => (
                          <li key={out} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                            <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <span>Book a Discovery Workshop</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
