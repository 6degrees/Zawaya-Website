import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ServiceCard } from "@/components/cards";
import { Section, SectionHeading } from "@/components/ui";
import { mergeService } from "@/lib/localize";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref, localePath, locales } from "@/lib/i18n";
import { services, servicesBySlug } from "@/lib/services";

export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((service) => ({ lang, slug: service.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const { dict } = await getPageDictionary(Promise.resolve({ lang }));
  const service = servicesBySlug[slug];
  if (!service) return {};
  const localized = mergeService(service, dict);
  return { title: localized.title, description: localized.summary };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const { lang, dict } = await getPageDictionary(Promise.resolve({ lang: rawLang }));
  const base = servicesBySlug[slug];
  if (!base) notFound();

  const service = mergeService(base, dict);
  const detail = dict.servicesPage.detail;

  const related = service.related
    .map((relatedSlug) => servicesBySlug[relatedSlug])
    .filter(Boolean)
    .map((s) => mergeService(s, dict));

  return (
    <>
      <PageHero
        breadcrumbs={
          <nav aria-label={dict.common.breadcrumb} className="flex items-center gap-2">
            <Link href={localePath(lang, "/services")} className="hover:text-white">
              {dict.nav.services}
            </Link>
            <ChevronRight className="size-4" aria-hidden />
            <span className="text-white/80">{service.title}</span>
          </nav>
        }
        title={service.title}
        description={service.intro}
        ctaHref={consultationHref(lang)}
        ctaLabel={dict.common.talkToUs}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={detail.challengesEyebrow} title={detail.challengesTitle} />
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

      <Section tone="paper">
        <SectionHeading
          eyebrow={detail.offerEyebrow}
          title={detail.offerTitle.replace("{title}", service.title)}
        />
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

      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading tone="navy" eyebrow={detail.processEyebrow} title={detail.processTitle} />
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

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={detail.outcomesEyebrow} title={detail.outcomesTitle} />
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

      {related.length > 0 && (
        <Section tone="paper">
          <SectionHeading eyebrow={detail.relatedEyebrow} title={detail.relatedTitle} />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ServiceCard
                key={item.slug}
                service={item}
                href={localePath(lang, `/services/${item.slug}`)}
              />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={detail.ctaTitle.replace("{title}", service.title)}
        description={detail.ctaDescription}
      />
    </>
  );
}