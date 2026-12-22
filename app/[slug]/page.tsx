import { notFound } from "next/navigation";
const pages: Record<string, string> = {
  "case-studies": "Client projects", products: "Products and platforms", careers: "Careers",
  resources: "Resources", contact: "Contact", privacy: "Privacy policy", terms: "Terms of use",
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!pages[slug]) notFound();
  const legal = slug === "privacy" || slug === "terms";
  return (<div className="wrap py-24"><h1>{pages[slug]}</h1>
    <p className="mt-6">{legal ? "[Legal text to be provided and approved by Charvex]" : "This page is coming soon."}</p>
  </div>);
}
