"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { TechLogoBadge } from "@/components/ui/TechAndPartnerGraphics";
import { technologies } from "@/data/charvex";
import { PartnersSection } from "@/components/home/HomeSectionsB";

export default function TechnologiesPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Frontend & 3D", "Backend & Data", "AI & ML", "Cloud & DevOps", "Mobile & IoT"];
  const items = category === "All" ? technologies : technologies.filter((t) => t.category === category);

  return (
    <>
      <PageHeader
        badge="Modern Technology Stack"
        breadcrumb="Technologies & Tools"
        title="Technologies, Frameworks & Cloud Tools Behind Every Build"
        description="We standardize on proven, type-safe, and enterprise-supported technologies so your platform stays fast, secure, and straightforward for internal teams to maintain."
      />

      <section className="bg-white py-14 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((tech) => (
              <motion.div
                layout
                key={tech.name}
                whileHover={{ y: -4 }}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-blue-300 transition-colors"
              >
                <TechLogoBadge code={tech.code} color={tech.color} />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    {tech.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-slate-950">
                    {tech.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tech.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/70 via-white to-teal-50/70 p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Architecture Audit & Stack Advisory
                </h3>
                <p className="mt-1 text-sm text-slate-600 max-w-xl">
                  Unsure whether your product needs Next.js SSR, Three.js WebGL, or a Python/FastAPI ML microservice? Our architects can blueprint the optimal stack.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <span>Consult an Architect</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PartnersSection />
    </>
  );
}
