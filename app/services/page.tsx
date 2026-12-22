import { services } from "@/lib/content";
export const metadata = { title: "Services | Charvex Global LLP" };
export default function Services() {
  return (<div className="wrap py-16"><h1>Services</h1>
    <div className="mt-12 grid3">{services.map(([id, n, t]) => (
      <section key={id} id={id} className="item"><h2>{n}</h2><p>{t}</p></section>
    ))}</div>
  </div>);
}
