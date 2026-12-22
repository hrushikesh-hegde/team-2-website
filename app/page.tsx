import Link from "next/link";
import { services } from "@/lib/content";

export default function Home() {
  return (<>
    <section className="band"><div className="wrap">
      <h1 className="max-w-3xl">Software built around your business</h1>
      <p className="my-6 max-w-xl text-lg">Charvex Global designs and develops websites, apps and custom software.</p>
      <Link href="/contact" className="btn">Start a Project</Link>
    </div></section>
    <section className="bg-mist py-8"><div className="wrap grid3">
      {["Projects delivered", "Clients", "Interns mentored"].map((l) => (
        <p key={l}><span className="block text-3xl font-semibold">[ — ]</span>{l}</p>
      ))}
    </div></section>
    <section className="band"><div className="wrap">
      <h2>Services</h2>
      <div className="grid3">{services.map(([id, n, t]) => (
        <Link key={id} href={`/services#${id}`} className="item"><strong>{n}</strong><p>{t}</p></Link>
      ))}</div>
    </div></section>
    <section className="band"><div className="wrap">
      <h2>Featured projects</h2>
      <div className="grid3">{["HSLN", "AquaLifePure", "SRI RJ Enterprises"].map((p) => (
        <div key={p} className="item"><strong>{p}</strong>
          <div className="mt-3 grid aspect-video place-items-center bg-mist">Screenshot pending client approval</div>
        </div>
      ))}</div>
    </div></section>
    <section className="band"><div className="wrap">
      <h2>Products and platforms</h2>
      <p>Internship portal, helpdesk, assistant and journey. Links will be added once confirmed.</p>
    </div></section>
    <section className="band"><div className="wrap">
      <h2>Company journey</h2>
      <p>[Milestones to be confirmed by Charvex]</p>
    </div></section>
    <section className="bg-mist py-16"><div className="wrap">
      <h2>Have a project in mind?</h2>
      <Link href="/contact" className="btn">Contact us</Link>
    </div></section>
  </>);
}
