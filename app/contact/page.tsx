import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send an enquiry or book an initial consultation with Zawaya. We respond to every request confidentially.",
};

const nextSteps = [
  { title: "We review your message", text: "A member of our team reads your enquiry and considers the best person to respond." },
  { title: "A short call", text: "We learn about your business, family or organization and the outcome you are seeking." },
  { title: "A clear recommendation", text: "We suggest the most useful next step, with no obligation to proceed." },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { request } = await searchParams;
  const defaultRequest = request === "consultation" ? "consultation" : "enquiry";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start the conversation."
        description="Whether you have a specific challenge or are simply exploring what is possible, we would be glad to hear from you. Every conversation is confidential."
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact details */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-semibold uppercase leading-tight tracking-tight">Contact details</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Reach us directly, or use the form to tell us more about your situation.
              </p>
            </div>

            <ul className="space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6 transition-colors hover:border-brand/40">
                  <Mail className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Email</span>
                    <span className="mt-1 block text-lg font-semibold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6 transition-colors hover:border-brand/40">
                  <Phone className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Phone</span>
                    <span className="mt-1 block text-lg font-semibold">{site.phone}</span>
                  </span>
                </a>
              </li>
              <li id="location">
                <div className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6">
                  <MapPin className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Location</span>
                    <span className="mt-1 block text-lg font-semibold">{site.location}</span>
                  </span>
                </div>
              </li>
            </ul>

            <Visual icon={MapPin} label={`Office location: ${site.location}`} className="aspect-[16/9] w-full" size="sm" />

            <div className="rounded-3xl bg-navy-900 p-8 text-white">
              <h3 className="text-lg font-semibold uppercase tracking-tight">What happens next</h3>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Enquiry form */}
          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <ContactForm key={defaultRequest} defaultRequest={defaultRequest} />
          </div>
        </div>
      </Section>
    </>
  );
}
