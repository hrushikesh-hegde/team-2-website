"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { services, nav } from "@/lib/content";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const path = usePathname();
  useEffect(() => { setMenu(false); setMega(false); }, [path]);
  const close = () => { setMenu(false); setMega(false); };
  return (
    <header className="border-b border-slate-200" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="text-xl font-semibold">Charvex Global</Link>
        <button className="lg:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav className={`${menu ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
          <button className="text-left" aria-expanded={mega} onClick={() => setMega(!mega)}>Services ▾</button>
          {nav.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
          <Link href="/contact" className="btn" onClick={close}>Start a Project</Link>
        </nav>
      </div>
      {mega && (
        <div className="bg-mist py-8">
          <div className="wrap grid3">
            {services.map(([id, name, text]) => (
              <Link key={id} href={`/services#${id}`} onClick={close}>
                <strong>{name}</strong><br />{text}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
