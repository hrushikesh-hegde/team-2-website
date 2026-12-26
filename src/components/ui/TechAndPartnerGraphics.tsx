"use client";

import { motion } from "framer-motion";
import { PartnerItem } from "@/data/charvex";

export function PartnerEmblem({ partner }: { partner: PartnerItem }) {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 shadow-sm overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dashed border-slate-200"
      />
      {partner.symbol === "orb" && (
        <motion.svg viewBox="0 0 64 64" className="h-12 w-12 relative z-10" whileHover={{ scale: 1.12, rotate: 12 }}>
          <defs>
            <linearGradient id="p1g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="20" fill="none" stroke="url(#p1g)" strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="20" ry="8" fill="none" stroke="#2563EB" strokeWidth="2" transform="rotate(-28 32 32)" />
          <circle cx="32" cy="32" r="6" fill="url(#p1g)" />
        </motion.svg>
      )}
      {partner.symbol === "prism" && (
        <motion.svg viewBox="0 0 64 64" className="h-12 w-12 relative z-10" whileHover={{ scale: 1.12, rotate: -10 }}>
          <defs>
            <linearGradient id="p2g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <polygon points="32,10 54,48 10,48" fill="none" stroke="url(#p2g)" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="32,20 44,44 20,44" fill="url(#p2g)" fillOpacity="0.18" stroke="#0D9488" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="32" cy="34" r="3.5" fill="#0D9488" />
        </motion.svg>
      )}
      {partner.symbol === "helix" && (
        <motion.svg viewBox="0 0 64 64" className="h-12 w-12 relative z-10" whileHover={{ scale: 1.12, rotate: 15 }}>
          <defs>
            <linearGradient id="p3g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect x="16" y="16" width="32" height="32" rx="8" fill="none" stroke="url(#p3g)" strokeWidth="2.4" transform="rotate(15 32 32)" />
          <rect x="21" y="21" width="22" height="22" rx="5" fill="url(#p3g)" fillOpacity="0.15" stroke="#4F46E5" strokeWidth="1.8" transform="rotate(-15 32 32)" />
          <circle cx="32" cy="32" r="4" fill="#4F46E5" />
        </motion.svg>
      )}
    </div>
  );
}

export function TechLogoBadge({ code, color }: { code: string; color: string }) {
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white font-mono text-xs font-bold shadow-xs transition-transform duration-300 group-hover:scale-105"
      style={{ color, boxShadow: `0 6px 18px -8px ${color}40` }}
    >
      {code}
    </div>
  );
}
