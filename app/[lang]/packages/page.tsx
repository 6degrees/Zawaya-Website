import type { Metadata } from "next";
import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { localePath } from "@/lib/i18n";
import { getPageDictionary } from "@/lib/page-lang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.extra.packages.meta.title, description: dict.extra.packages.meta.description };
}

export default async function PackagesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const page = dict.extra.packages;
  const proposalHref = (id: string) => localePath(lang, `/contact?request=consultation&service=${id}`);

  return (
    <>
      <PageHero
        title={page.hero.title}
        description={page.hero.description}
        ctaHref="#packages"
        ctaLabel={page.requestProposal}
      />

      <Section tone="white" id="packages">
        <SectionHeading eyebrow={page.intro.eyebrow} title={page.intro.title} description={page.intro.description} />
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {page.items.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="flex scroll-mt-28 flex-col rounded-3xl border border-ink/10 bg-paper p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{item.contract}</p>
              <h2 className="mt-4 text-2xl font-semibold uppercase leading-tight tracking-tight">{item.name}</h2>
              <p className="mt-2 text-muted">{item.tagline}</p>
              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-snug">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink href={proposalHref(item.id)} arrow className="mt-10 self-start">
                {page.requestProposal}
              </ButtonLink>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">{page.noPrices}</p>
      </Section>

      <Section tone="navy">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              tone="navy"
              eyebrow={page.startSmall.eyebrow}
              title={page.startSmall.title}
              description={page.startSmall.description}
            />
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href={proposalHref("not-sure")} variant="light" arrow>
              {page.startSmall.cta}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow={page.outcomes.eyebrow} title={page.outcomes.title} />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.outcomes.items.map((outcome, i) => (
            <li key={outcome} className="flex items-center gap-5 rounded-2xl bg-white p-6 text-lg font-medium shadow-sm">
              <span className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
              {outcome}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
