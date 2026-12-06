import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Layers, Plus } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ServiceCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { consultingServices, servicesBySlug } from "@/lib/services";
import { consultationHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six management consulting disciplines for family businesses: governance, strategy, organization, HR, digital transformation and operations.",
};

const faqs = [
  {
    q: "Who do you work with?",
    a: "We work with family businesses and their owners, board members and executives, as well as SMEs and growing companies that are preparing to professionalize how they are governed and run.",
  },
  {
    q: "Do you only work with family businesses?",
    a: "Family business is our specialism, but many of our disciplines, such as strategy, HR and operations, also apply to growing companies that want to build stronger institutions.",
  },
  {
    q: "How long does an engagement take?",
    a: "It depends on scope. A focused diagnostic can take a few weeks, while governance design or a transformation programme can run over several months. We agree timelines and milestones before any work begins.",
  },
  {
    q: "How do you handle confidentiality?",
    a: "Discretion is central to how we work. We agree confidentiality terms at the outset, limit access to sensitive information and share findings only with the people you authorize.",
  },
  {
    q: "What happens after the initial consultation?",
    a: "We will recommend the most useful next step, which may be a diagnostic, a project or simply a further conversation. There is no obligation to proceed.",
  },
  {
    q: "Can you work in Arabic?",
    a: "Yes. Our team works in Arabic and English, and we adapt materials and workshops to the language preferences of your family and team.",
  },
];

export default function ServicesPage() {
  const governance = servicesBySlug["family-business-governance"];
  const engagement = servicesBySlug["engagement-models"];

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Six disciplines. One path to institutional strength."
        description="Every service is designed around the realities of family enterprise and growing Saudi businesses. Use one, or combine several into a single programme."
        actions={
          <>
            <ButtonLink href={consultationHref} arrow>Book an Initial Consultation</ButtonLink>
            <ButtonLink href="#overview" variant="light">View services</ButtonLink>
          </>
        }
        aside={<Visual icon={Layers} label="Zawaya services" className="aspect-[4/3] w-full" />}
      />

      {/* Overview */}
      <Section tone="white" id="overview">
        <SectionHeading
          eyebrow="Services overview"
          title="Choose where to begin"
          description="Most clients start with one area of focus and expand as trust and momentum build."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {consultingServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      {/* Featured: governance */}
      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />
        <div className="relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Flagship service</p>
            <h2 className="text-4xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-5xl">
              {governance.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">{governance.intro}</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {governance.offer.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-brand-300" aria-hidden />
                  <span className="font-semibold">{item.title}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={`/services/${governance.slug}`} arrow className="mt-12">
              Explore Family Business Governance
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual icon={governance.icon} label="Family Business Governance" className="aspect-[4/3] w-full" size="lg" />
          </div>
        </div>
      </Section>

      {/* Engagement models */}
      <Section tone="paper" id="engagement-models">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Engagement models"
            title="Work with us at the pace you need"
            description={engagement.summary}
          />
          <Link href={`/services/${engagement.slug}`} className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
            Compare engagement models <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {engagement.offer.map((model) => (
            <div key={model.title} className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold uppercase leading-snug tracking-tight">{model.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{model.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white" id="faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Common questions" description="Can't find what you need? Ask us directly." />
            <ButtonLink href="/contact" variant="outline" className="mt-10">
              Contact our team
            </ButtonLink>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {faqs.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="size-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="Not sure which service fits?"
        description="Start with a confidential initial consultation. We will listen, then recommend the most useful next step."
      />
    </>
  );
}
