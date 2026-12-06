import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ServiceCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { consultationHref } from "@/lib/site";
import { services, servicesBySlug } from "@/lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesBySlug[slug];
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = servicesBySlug[slug];
  if (!service) notFound();

  const related = service.related
    .map((relatedSlug) => servicesBySlug[relatedSlug])
    .filter(Boolean);
  const Icon = service.icon;

  return (
    <>
      <PageHero
        breadcrumbs={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="size-4" aria-hidden />
            <span className="text-white/80">{service.title}</span>
          </nav>
        }
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.intro}
        actions={
          <>
            <ButtonLink href={consultationHref} arrow>Book an Initial Consultation</ButtonLink>
            <ButtonLink href="/services" variant="light">All services</ButtonLink>
          </>
        }
        aside={<Visual icon={Icon} label={service.title} className="aspect-[4/3] w-full" size="lg" />}
      />

      {/* Challenges */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Challenges" title="Does this sound familiar?" />
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {service.challenges.map((challenge) => (
              <li key={challenge} className="flex gap-4 rounded-2xl border border-ink/10 bg-paper/60 p-6 text-lg leading-relaxed">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-brand" aria-hidden />
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What we offer */}
      <Section tone="paper">
        <SectionHeading eyebrow="What we offer" title={`How we support you with ${service.title.toLowerCase()}`} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {service.offer.map((item, i) => (
            <div key={item.title} className="rounded-3xl bg-white p-10 shadow-sm">
              <span className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-2xl font-semibold uppercase leading-tight tracking-tight">{item.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading tone="navy" eyebrow="Process" title="How the work unfolds" />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="rounded-3xl border border-white/10 bg-navy-800/50 p-8">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand text-sm font-semibold">
                  {i + 1}
                </span>
                <h3 className="mt-8 text-xl font-semibold uppercase tracking-tight">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Outcomes" title="What changes for you" />
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {service.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-4 rounded-2xl border-l-4 border-brand bg-paper p-6 text-lg font-medium leading-snug">
                <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Related services */}
      {related.length > 0 && (
        <Section tone="paper">
          <SectionHeading eyebrow="Related services" title="Works well alongside" />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={`Ready to explore ${service.title.toLowerCase()}?`}
        description="Book a confidential initial consultation. We will discuss your situation and suggest a clear next step."
      />
    </>
  );
}
