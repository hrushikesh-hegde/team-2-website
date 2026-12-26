"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { services } from "@/data/charvex";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "web-development";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [timeline, setTimeline] = useState("1–2 Months");
  const [budget, setBudget] = useState("₹2L – ₹6L / $2.5k – $7.5k");
  const [brief, setBrief] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const param = searchParams.get("service");
    if (param) setService(param);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Direct Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-2xs space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              24-Hour Architect Response
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Start a Conversation with Charvex Global LLP
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your goals, timeline, or technical bottleneck. You will speak directly with our engineering & solution architecture leads—never a generic call center.
            </p>

            <div className="space-y-4 pt-2 border-t border-slate-100 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Business & Project Enquiries</div>
                  <a href="mailto:contact@example.com" className="text-xs text-blue-700 hover:underline">
                    contact@example.com (Placeholder — Confirm Email)
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Direct Consultation Desk</div>
                  <div className="text-xs text-slate-600">+91 00000 00000 (Placeholder Phone — Confirm Hours)</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Corporate Office</div>
                  <div className="text-xs text-slate-600">[Registered Address — To Be Confirmed] • Remote Delivery</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-teal-50/70 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
              <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
              <span>NDA & Confidentiality Guarantee</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              All project specifications and business metrics shared via this form are kept strictly confidential. Mutual NDAs are available prior to architecture workshops.
            </p>
          </div>
        </div>

        {/* Interactive Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  Business Enquiry Submitted
                </h3>
                <p className="mx-auto max-w-md text-sm text-slate-600">
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>. Our solution architect will review your brief for{" "}
                  <span className="font-semibold text-blue-700">{service}</span> and reach out to{" "}
                  <span className="font-mono text-xs">{email}</span> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 inline-flex items-center rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    Project & Solution Brief
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Tell us about what you want to build and we will prepare a custom scope & timeline estimate.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Company / Organization</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Work Email *</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Phone / WhatsApp *</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Primary Service</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                      <option value="partnership">Technology Partnership</option>
                      <option value="other">Custom Product / Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Target Timeline</label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    >
                      <option>Immediate (2–4 Weeks)</option>
                      <option>1–2 Months</option>
                      <option>3+ Months / Enterprise</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">Estimated Budget</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    >
                      <option>Under ₹2L / $2.5k</option>
                      <option>₹2L – ₹6L / $2.5k – $7.5k</option>
                      <option>₹6L – ₹15L / $7.5k – $18k</option>
                      <option>Enterprise Custom Scope</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Project Requirements & Objectives *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe your product goals, target users, key workflows (ERP, AI, 3D Web, Mobile, IoT), or existing challenges..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-blue-600" />
                    Response within 1 business day
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <span>Send Business Enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact & Business Enquiry"
        breadcrumb="Contact"
        title="Let’s Blueprint Your Next Digital Platform"
        description="Reach out for custom web & 3D builds, mobile apps, enterprise ERPs, applied AI/ML, DevOps automation, or strategic technology partnerships."
      />
      <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Loading enquiry form...</div>}>
        <ContactFormInner />
      </Suspense>
    </>
  );
}
