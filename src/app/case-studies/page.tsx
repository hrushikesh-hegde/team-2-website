"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { ProjectMockup } from "@/components/ui/ProjectMockups";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { caseStudies } from "@/data/charvex";

export default function CaseStudiesPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Web & Mobile", "IoT & Cloud", "ERP & Enterprise", "AI & Analytics"];
  const list = filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);

  return (
    <>
      <PageHeader
        badge="Sample Portfolio"
        breadcrumb="Case Studies"
        title="Sample Client Projects & Engineering Case Studies"
        description="Explore sample system architectures, interactive UI previews, and benchmark outcomes. Replace placeholder project names and metrics once confirmed with Charvex Global LLP."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    filter === c
                      ? "bg-slate-950 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-500">
              Showing {list.length} Case {list.length === 1 ? "Study" : "Studies"}
            </span>
          </div>

          <div className="mt-10 space-y-10">
            {list.map((cs, idx) => (
              <motion.article
                key={cs.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-5">
                    <TiltCard3D intensity={6} className="h-64 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                      <ProjectMockup type={cs.mockupType} />
                    </TiltCard3D>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {cs.client}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        {cs.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{cs.year}</span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-slate-950">{cs.headline}</h2>
                    <p className="text-sm leading-relaxed text-slate-600">{cs.summary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Challenge</div>
                        <p className="mt-1 text-xs text-slate-700 leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div className="rounded-xl bg-blue-50/50 p-3.5 border border-blue-100">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Solution</div>
                        <p className="mt-1 text-xs text-slate-700 leading-relaxed">{cs.solution}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {cs.impact.map((imp) => (
                        <div key={imp.label} className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="font-display text-lg font-bold text-slate-950">{imp.value}</div>
                          <div className="text-[10px] text-slate-500">{imp.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {cs.deliverables.map((d) => (
                          <span key={d} className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                            <CheckCircle2 className="h-3 w-3 text-teal-600" />
                            {d}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                      >
                        <span>Discuss Similar Build</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
