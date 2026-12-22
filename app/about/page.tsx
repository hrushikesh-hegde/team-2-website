export const metadata = { title: "About Us | Charvex Global LLP" };
const blocks = [
  ["Who we are", "[Company introduction to be confirmed]"],
  ["Vision", "[Vision statement to be confirmed]"],
  ["How we work", "We understand the need, design, build, test and then support the release."],
  ["Company details", "Charvex Global LLP. [Leadership and address to be confirmed]"],
];
export default function About() {
  return (<div className="wrap py-16"><h1>About us</h1>
    <div className="mt-12 grid gap-10">{blocks.map(([h, t]) => (
      <section key={h} className="item"><h2>{h}</h2><p className="max-w-2xl">{t}</p></section>
    ))}</div>
  </div>);
}
