import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Charvex Global LLP corporate website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        badge="Legal & Compliance"
        breadcrumb="Terms of Use"
        title="Terms of Use"
        description="Terms governing access to and use of the Charvex Global LLP website, resources, and enquiry channels."
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">1. Intellectual Property</h2>
            <p className="mt-2">
              All brand marks, 3D visual assets, case study descriptions, and technical articles published on this site belong to Charvex Global LLP unless explicitly noted otherwise. Client deliverables remain governed by individual Master Service Agreements (MSAs).
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">2. Permitted Use</h2>
            <p className="mt-2">
              You may browse, evaluate services, and submit legitimate project enquiries or job applications. Automated scraping, denial-of-service attempts, or unauthorized reproduction of site content is prohibited.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">3. Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the applicable laws of [Jurisdiction — To Be Confirmed].
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
