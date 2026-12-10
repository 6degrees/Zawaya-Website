import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zawaya collects, uses and protects personal information.",
};

const sections = [
  {
    title: "1. Who we are",
    body: [
      `${site.legalName} ("Zawaya", "we", "us") operates this website. You can contact us at ${site.email}. Location: ${site.location}. Unified National Number: ${site.unifiedNationalNumber}.`,
    ],
  },
  {
    title: "2. Information we collect",
    body: [
      "We collect information you choose to give us, such as your name, company, email address, phone number and the content of your enquiry or consultation request.",
      "We may also collect limited technical information, such as browser type and pages visited, to keep the website secure and to understand how it is used.",
    ],
  },
  {
    title: "3. How we use information",
    body: [
      "We use your information to respond to enquiries, arrange consultations, deliver the services you request and improve our website and materials.",
      "We do not sell personal information.",
    ],
  },
  {
    title: "4. Confidentiality",
    body: [
      "Information shared during enquiries and consultations is treated as confidential. Access is limited to the team members who need it to respond to you or deliver agreed work.",
    ],
  },
  {
    title: "5. Sharing",
    body: [
      "We only share information with trusted service providers who help us operate this website and our business, under appropriate confidentiality obligations, or where required by law.",
    ],
  },
  {
    title: "6. Retention",
    body: [
      "We keep personal information only for as long as needed for the purposes described above, or as required by law.",
    ],
  },
  {
    title: "7. Your rights",
    body: [
      "You may request access to, correction of, or deletion of your personal information, and you may object to or restrict certain processing. To make a request, contact us using the details above.",
    ],
  },
  {
    title: "8. Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last revised.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="Your privacy and confidentiality matter to us. This policy explains what we collect and how we use it."
        ctaHref="/contact"
        ctaLabel="Contact us"
      />
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Last updated: November 2026</p>
            <div className="mt-12 space-y-12">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xl font-semibold uppercase tracking-tight">{section.title}</h2>
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
                    {section.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
