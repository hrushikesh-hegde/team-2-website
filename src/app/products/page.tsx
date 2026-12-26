"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { products } from "@/data/charvex";

export default function ProductsPage() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const current = products.find((p) => p.id === selectedId) || products[0];

  return (
    <>
      <PageHeader
        badge="In-House Product Lab"
        breadcrumb="Products & Platforms"
        title="Proprietary Platforms Built by Charvex Engineering"
        description="Alongside custom client systems, we build and operate modular platforms for cohort mentorship, enterprise SLA helpdesks, grounded AI assistants, and client delivery transparency."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Selector Tabs */}
          <div className="flex flex-wrap gap-2.5 border-b border-slate-200 pb-6">
            {products.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => setSelectedId(prod.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedId === prod.id
                    ? "bg-slate-950 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>

          {/* Spotlight Card */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50/60 to-blue-50/40 p-6 sm:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    {current.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{current.category}</span>
                </div>

                <h2 className="font-display text-3xl font-bold text-slate-950">{current.name}</h2>
                <p className="text-base font-medium text-slate-700">{current.tagline}</p>
                <p className="text-sm leading-relaxed text-slate-600">{current.description}</p>

                <ul className="space-y-2.5 pt-2">
                  {current.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4.5 w-4.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${current.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                  >
                    <span>Request Live Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                {current.stats.map((st) => (
                  <TiltCard3D key={st.label} className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {st.label}
                    </div>
                    <div className="mt-2 font-display text-3xl font-bold text-blue-700">
                      {st.value}
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </div>
          </motion.div>

          {/* All 4 Overview Cards */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {products.map((p) => (
              <TiltCard3D key={p.id} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                    {p.badge}
                  </span>
                  <span className="text-xs font-medium text-blue-600">{p.category}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-950">{p.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{p.description}</p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
