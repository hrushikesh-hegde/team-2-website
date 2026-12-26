"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, User, X } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import TiltCard3D from "@/components/motion/TiltCard3D";
import { blogArticles, BlogArticle } from "@/data/charvex";

export default function ResourcesPage() {
  const [cat, setCat] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const categories = ["All", "3D & Web Engineering", "ERP & Operations", "AI & Data Science", "IoT & Cloud"];
  const list = cat === "All" ? blogArticles : blogArticles.filter((a) => a.category === cat);

  return (
    <>
      <PageHeader
        badge="Engineering Insights"
        breadcrumb="Blogs & Resources"
        title="Technical Articles, Architecture Guides & Product Insights"
        description="Practical engineering notes from our teams building 3D WebGL experiences, modular ERPs, grounded AI copilots, and IoT telemetry platforms."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  cat === c
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {list.map((article) => (
              <TiltCard3D key={article.id} className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <User className="h-3.5 w-3.5 text-blue-600" />
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                <BookOpen className="h-3.5 w-3.5" />
                {activeArticle.category}
              </span>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                {activeArticle.title}
              </h2>
              <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                <span>{activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
