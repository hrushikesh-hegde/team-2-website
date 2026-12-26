import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of Charvex Global LLP.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        badge="Legal & Compliance"
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
        description="How Charvex Global LLP collects, safeguards, and processes information submitted through our website, career applications, and business enquiries."
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a business enquiry or apply for a career/internship position at Charvex Global LLP, we collect the contact details, project brief, or resume files you voluntarily provide.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">2. Purpose of Processing</h2>
            <p className="mt-2">
              Submitted information is used solely to evaluate your project requirements, prepare technical proposals, or assess candidate applications. We never sell or rent personal data to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">3. Security & Data Retention</h2>
            <p className="mt-2">
              We enforce industry-standard encryption in transit and restricted role-based access controls. You may request deletion or update of your records at any time by contacting [privacy@example.com — confirm email].
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
