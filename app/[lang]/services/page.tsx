import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ServiceCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { mergeService } from "@/lib/localize";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref, localePath } from "@/lib/i18n";
import { consultingServices, servicesBySlug } from "@/lib/services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.servicesPage.meta.title, description: dict.servicesPage.meta.description };
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const page = dict.servicesPage;

  const governance = mergeService(servicesBySlug["family-business-governance"]!, dict);
  const engagement = mergeService(servicesBySlug["engagement-models"]!, dict);

  return (
    <>
      <PageHero
        title={page.hero.title}
        description={page.hero.description}
        ctaHref={consultationHref(lang)}
        ctaLabel={dict.common.talkToUs}
      />

      <Section tone="white" id="overview">
        <SectionHeading
          eyebrow={page.overview.eyebrow}
          title={page.overview.title}
          description={page.overview.description}
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {consultingServices.map((service) => {
            const localized = mergeService(service, dict);
            return (
              <ServiceCard
                key={service.slug}
                service={localized}
                href={localePath(lang, `/services/${service.slug}`)}
              />
            );
          })}
        </div>
      </Section>

      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />
        <div className="relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
              {page.flagship.eyebrow}
            </p>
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
            <ButtonLink href={localePath(lang, `/services/${governance.slug}`)} arrow className="mt-12">
              {page.flagship.cta}
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual icon={governance.icon} label={governance.title} className="aspect-[4/3] w-full" size="lg" />
          </div>
        </div>
      </Section>

      <Section tone="paper" id="engagement-models">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={page.engagement.eyebrow}
            title={page.engagement.title}
            description={engagement.intro}
          />
          <Link
            href={localePath(lang, `/services/${engagement.slug}`)}
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand hover:gap-3 transition-all"
          >
            {page.engagement.compare} <ArrowRight className="size-4" aria-hidden />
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

      <Section tone="white" id="faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={page.faq.eyebrow}
              title={page.faq.title}
              description={page.faq.description}
            />
            <ButtonLink href={localePath(lang, "/contact")} variant="outline" className="mt-10">
              {page.faq.contact}
            </ButtonLink>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {page.faq.items.map((item) => (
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

      <CtaBand title={page.cta.title} description={page.cta.description} />
    </>
  );
}