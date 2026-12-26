import Link from "next/link";
import { ArrowUpRight, Layers, Mail, MapPin, Phone } from "lucide-react";
import { services } from "@/data/charvex";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/80 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-950 via-blue-700 to-teal-600 text-white shadow-sm">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-display text-lg font-bold text-slate-950">
                  Charvex Global LLP
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-widest text-slate-500">
                  Software • AI • 3D Web • IoT
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Engineering interactive web platforms, enterprise ERPs, applied AI/ML systems, and connected IoT solutions with direct architect collaboration and full IP ownership.
            </p>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>[Registered Office Address — To Be Confirmed]</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <a href="mailto:contact@example.com" className="hover:text-slate-950 transition-colors">
                  contact@example.com (Placeholder)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>+91 00000 00000 (Placeholder Line)</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950">
              Services & Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-slate-600 hover:text-blue-700 transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="text-slate-600 hover:text-blue-700">About Us</Link></li>
              <li><Link href="/case-studies" className="text-slate-600 hover:text-blue-700">Client Case Studies</Link></li>
              <li><Link href="/products" className="text-slate-600 hover:text-blue-700">Products & Platforms</Link></li>
              <li><Link href="/process" className="text-slate-600 hover:text-blue-700">Development Process</Link></li>
              <li><Link href="/technologies" className="text-slate-600 hover:text-blue-700">Technologies & Tools</Link></li>
              <li><Link href="/careers" className="text-slate-600 hover:text-blue-700">Careers & Internships</Link></li>
              <li><Link href="/resources" className="text-slate-600 hover:text-blue-700">Blogs & Resources</Link></li>
            </ul>
          </div>

          {/* Enquiry Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Accepting New Projects
              </span>
              <h4 className="mt-3 font-display text-base font-bold text-slate-950">
                Have a software or AI initiative?
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Get a technical blueprint, timeline estimate, and direct consultation.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Request Business Enquiry</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Charvex Global LLP. Placeholder copy pending final corporate approval.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-900">Terms of Use</Link>
            <Link href="/sitemap.xml" className="hover:text-slate-900">XML Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
