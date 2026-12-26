"use client";

import { motion } from "framer-motion";
import { CaseStudy } from "@/data/charvex";

export function ProjectMockup({ type }: { type: CaseStudy["mockupType"] }) {
  if (type === "sample-logistics") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm select-none">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <span className="text-[11px] font-semibold text-slate-900">Northstar Dispatch (Mock)</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
            Sample Preview
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["412", "Active Routes"],
            ["2.4°C", "Sensor Avg"],
            ["99.4%", "SLA Target"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-lg bg-slate-50 p-2 border border-slate-100">
              <div className="text-xs font-bold text-slate-900">{v}</div>
              <div className="text-[9px] text-slate-500">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-slate-100 bg-gradient-to-br from-blue-50/70 to-white p-2.5">
          <div className="flex items-center justify-between text-[10px] text-slate-600 mb-1.5">
            <span>Route #DEMO-094</span>
            <span className="font-semibold text-blue-600">In Transit • 12m ETA</span>
          </div>
          <svg viewBox="0 0 220 48" className="w-full h-11 overflow-visible">
            <path d="M8 36 C 55 10, 110 42, 160 18 T 212 14" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
            <motion.path
              d="M8 36 C 55 10, 110 42, 160 18"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              initial={{ pathLength: 0.2 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
            <circle cx="8" cy="36" r="4" fill="#0f172a" />
            <circle cx="160" cy="18" r="4.5" fill="#2563eb" />
            <circle cx="212" cy="14" r="4" fill="#0d9488" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === "sample-iot") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm select-none">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-[11px] font-semibold text-slate-900">BlueWave IoT Cloud (Mock)</span>
          </div>
          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-700">
            Sample Telemetry
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-teal-100 bg-teal-50/40 p-2.5">
            <div className="text-[9px] uppercase tracking-wider text-teal-700 font-semibold">Quality Index</div>
            <div className="mt-1 text-lg font-bold text-slate-900">99.2%</div>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-teal-100 overflow-hidden">
              <div className="h-full w-[92%] rounded-full bg-teal-600" />
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
            <div className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold">Service Cycle</div>
            <div className="mt-1 text-lg font-bold text-slate-900">84 Days</div>
            <div className="mt-1 text-[9px] text-slate-500">Auto-Alert Enabled</div>
          </div>
        </div>
        <div className="mt-3 flex items-end gap-1.5 h-12 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2">
          {[42, 58, 49, 66, 74, 62, 81, 78, 88, 92].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-teal-600 to-cyan-400 opacity-85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === "sample-erp") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm select-none">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            <span className="text-[11px] font-semibold text-slate-900">Vertex Enterprise ERP (Mock)</span>
          </div>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            Sample Ledger
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            ["INV-1001", "Warehouse A", "$1,480", "Dispatched"],
            ["INV-1002", "Hub Central", "$920", "Approved"],
            ["INV-1003", "Partner #08", "$2,140", "Packed"],
          ].map(([id, loc, amt, status]) => (
            <div key={id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-2.5 py-1.5 text-[10px]">
              <div>
                <span className="font-semibold text-slate-900">{id}</span>
                <span className="ml-1.5 text-slate-500">{loc}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{amt}</span>
                <span className="rounded bg-blue-100/80 px-1.5 py-0.5 text-[9px] font-medium text-blue-700">{status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="text-[11px] font-semibold text-slate-900">
            {type === "sample-ai" ? "MedCore AI Intake (Mock)" : type === "sample-finops" ? "FinPulse Ledger (Mock)" : "GridSense Energy (Mock)"}
          </span>
        </div>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">Sample View</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-2">
          <div className="text-[9px] text-slate-500">Benchmark</div>
          <div className="text-sm font-bold text-slate-900">{type === "sample-ai" ? "97.6%" : type === "sample-finops" ? "99.9%" : "+14.2%"}</div>
        </div>
        <div className="rounded-lg border border-slate-100 bg-blue-50/50 p-2">
          <div className="text-[9px] text-blue-700">Response</div>
          <div className="text-sm font-bold text-slate-900">{type === "sample-ai" ? "1.2s" : type === "sample-finops" ? "12m" : "140ms"}</div>
        </div>
      </div>
      <svg viewBox="0 0 220 50" className="mt-3 w-full h-12">
        <defs>
          <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 42 L36 32 L72 36 L108 20 L144 24 L180 10 L220 14 L220 50 L0 50 Z" fill={`url(#grad-${type})`} />
        <path d="M0 42 L36 32 L72 36 L108 20 L144 24 L180 10 L220 14" fill="none" stroke="#2563eb" strokeWidth="2.2" />
      </svg>
    </div>
  );
}
