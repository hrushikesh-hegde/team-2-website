"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { KineticHeading } from "@/components/motion/KineticText";

export default function PageHeader({
  badge,
  title,
  description,
  breadcrumb,
}: {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-white studio-dot-bg border-b border-slate-200/80 pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gradient-to-br from-blue-100/70 via-teal-50/40 to-transparent blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 font-semibold">{breadcrumb}</span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="mt-5 inline-block rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700"
        >
          {badge}
        </motion.span>

        <KineticHeading
          as="h1"
          text={title}
          className="mt-3 max-w-4xl font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
