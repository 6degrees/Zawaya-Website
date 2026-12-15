import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import ChallengesCarousel, { type CarouselChallenge } from "@/components/ChallengesCarousel";
import CredentialsStrip from "@/components/CredentialsStrip";
import CtaBand from "@/components/CtaBand";
import HowWeWorkFlow, { type HowWeWorkStep } from "@/components/HowWeWorkFlow";
import { ServiceCard, InsightCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { BrandChevron, ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";
import { mergeArticle, mergeService } from "@/lib/localize";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref, localePath } from "@/lib/i18n";
import { consultingServices } from "@/lib/services";
import { articles } from "@/lib/insights";

const statImages = ["/brand/tile-governance.jpg", "/brand/tile-strategy.jpg", "/brand/future-leadership.jpg"];

const challengeMeta: { icon: LucideIcon; image: string }[] = [
  { icon: Users, image: "/brand/tile-strategy.jpg" },
  { icon: Landmark, image: "/brand/tile-governance.jpg" },
  { icon: Scale, image: "/brand/future-leadership.jpg" },
  { icon: Sparkles, image: "/brand/tile-heritage.jpg" },
];

const principleIcons = [Sparkles, Landmark, Scale, Users, ShieldCheck, Sparkles];

const howWeWorkTones: HowWeWorkStep["tone"][] = ["mist", "navy", "teal", "ink", "gradient"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return {
    title: dict.home.meta.title,
    description: dict.home.meta.description,
  };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const home = dict.home;

  const challenges: CarouselChallenge[] = dict.challenges.map((item, index) => ({
    title: item.title,
    text: item.text,
    image: challengeMeta[index]!.image,
  }));

  const principles = dict.principles.map((p, i) => ({
    ...p,
    icon: principleIcons[i]!,
  }));

  const howWeWorkSteps: HowWeWorkStep[] = dict.howWeWork.steps.map((step, i) => ({
    ...step,
    tone: howWeWorkTones[i] ?? "mist",
  }));

  const localizedServices = consultingServices.map((s) => mergeService(s, dict));
  const localizedArticles = articles.map((a) => mergeArticle(a, dict));
  const featured = localizedArticles.find((a) => a.featured) ?? localizedArticles[0];
  const latest = localizedArticles.filter((a) => a.slug !== featured.slug);

  const captions = home.about.captions;

  return (
    <>
      <section className="relative isolate min-h-svh overflow-hidden text-white">
        <Image
          src={asset("/brand/hero-glow.jpg")}
          alt=""
          fill
          priority
          className="absolute inset-0 -z-10 object-cover object-center"
          sizes="100vw"
        />

        <Container className="flex min-h-svh flex-col justify-center pb-16 pt-28 lg:pb-24 lg:pt-32">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden />
                {dict.site.focus}
              </p>

              <h1 className="mt-8 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                {home.hero.line1}
                <br />
                {home.hero.line2}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                {dict.site.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={consultationHref(lang)}
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand hover:text-white"
                >
                  {home.hero.primaryCta}
                </Link>
                <Link
                  href={localePath(lang, "/self-assessment")}
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-navy-900"
                >
                  {home.hero.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CredentialsStrip copy={dict.extra.credentials} />

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={home.stats.eyebrow} title={home.stats.title} />
          <p className="max-w-md text-lg leading-relaxed text-muted lg:pb-1">{home.stats.description}</p>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[2rem]">
          <Image
            src={asset("/brand/stats-chevron-gradient.jpg")}
            alt=""
            fill
            className="scale-110 object-cover blur-2xl"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-navy-900/35 backdrop-blur-3xl backdrop-saturate-150"
          />
          <div className="relative px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            <div className="rounded-[1.75rem] bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
              <div className="grid gap-10 md:grid-cols-3 md:gap-8">
                {home.stats.items.map((stat, i) => (
                  <div key={stat.value}>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">{stat.label}</p>
                      <span className="inline-flex size-8 items-center justify-center rounded-md border border-ink/10">
                        <BrandChevron tone="ink" className="h-3 w-3" />
                      </span>
                    </div>
                    <div className="mt-10 flex items-end justify-between gap-4">
                      <p className="text-5xl font-semibold tracking-tight text-ink lg:text-6xl">{stat.value}</p>
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28">
                        <Image
                          src={asset(statImages[i]!)}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="112px"
                        />
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted">{stat.text}</p>
                    {stat.source && (
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink/40">{stat.source}</p>
                    )}
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-muted">
                {home.stats.footnote}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          className="!max-w-none"
          eyebrow={home.about.eyebrow}
          title={home.about.title}
          description={home.about.description}
        />
        <p className="mt-6 text-lg leading-relaxed text-muted">{home.about.body}</p>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <Visual src="/brand/tile-governance.jpg" caption={captions.governance} arrow className="aspect-[4/5] w-full" />
          <Visual src="/brand/tile-strategy.jpg" caption={captions.strategy} arrow className="aspect-[4/5] w-full" />
          <Visual src="/brand/tile-heritage.jpg" caption={captions.heritage} arrow className="aspect-[4/5] w-full" />
        </div>

        <Link
          href={localePath(lang, "/about")}
          className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all"
        >
          {home.about.learnMore} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>

      <ChallengesCarousel challenges={challenges} ariaLabel={home.challenges.ariaLabel}>
        <SectionHeading
          tone="navy"
          align="center"
          eyebrow={home.challenges.eyebrow}
          title={home.challenges.title}
          description={home.challenges.description}
        />
      </ChallengesCarousel>

      <Section tone="paper" id="self-assessment">
        <SectionHeading
          eyebrow={home.selfAssessment.eyebrow}
          title={home.selfAssessment.title}
          description={home.selfAssessment.description}
        />
        <ButtonLink href={localePath(lang, "/self-assessment")} arrow className="mt-10">
          {dict.extra.assessment.homeCta}
        </ButtonLink>
        <div className="mt-16 flex items-stretch gap-5 overflow-x-auto pb-2">
          {dict.familyQuotes.map((item, index) => (
            <article
              key={item.quote}
              className="relative flex min-h-[24rem] min-w-[16.5rem] flex-1 flex-col overflow-hidden rounded-[2.25rem] border border-white/70 px-6 pb-16 pt-10 sm:px-7 sm:pt-12"
            >
              <Image
                src={asset("/brand/stats-chevron-gradient.jpg")}
                alt=""
                fill
                className="scale-110 object-cover blur-2xl"
                sizes="(max-width: 768px) 70vw, 25vw"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-navy-900/35 backdrop-blur-3xl backdrop-saturate-150"
              />
              <p className="relative text-xl font-medium leading-[1.2] tracking-tight text-white xl:text-2xl">
                “{item.quote}”
              </p>
              <div className="relative mt-10 flex items-start gap-4">
                <span
                  aria-hidden
                  className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-black"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-white/85">{item.behind}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        <div className="relative">
          <div className="flex flex-col items-center gap-8 text-center">
            <SectionHeading
              tone="navy"
              align="center"
              eyebrow={home.services.eyebrow}
              title={home.services.title}
              description={home.services.description}
            />
            <ButtonLink href={localePath(lang, "/services")} variant="light" arrow className="shrink-0">
              {home.services.viewAll}
            </ButtonLink>
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-6">
            {localizedServices.map((service) => (
              <div
                key={service.slug}
                className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] [&>a]:h-full"
              >
                <ServiceCard
                  service={service}
                  dark
                  href={localePath(lang, `/services/${service.slug}`)}
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={home.futureLeadership.eyebrow}
              title={home.futureLeadership.title}
              description={home.futureLeadership.description}
            />
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {dict.stages.map((stage, i) => (
                <li key={stage.title} className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white px-5 py-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{stage.title}</span>
                    <span className="mt-1 block text-sm text-muted">{stage.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <ButtonLink href={localePath(lang, "/future-leadership")} variant="outline" arrow className="mt-10">
              {home.futureLeadership.explore}
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual
              src="/brand/future-leadership.jpg"
              caption={home.futureLeadership.caption}
              arrow
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow={home.whyZawaya.eyebrow} title={home.whyZawaya.title} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="flex flex-col bg-white p-8">
              <p.icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-base font-semibold uppercase leading-snug tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="navy" className="!py-0">
        <HowWeWorkFlow
          eyebrow={home.howWeWork.eyebrow}
          title={home.howWeWork.title}
          steps={howWeWorkSteps}
        />
      </Section>

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={home.insights.eyebrow}
            title={home.insights.title}
            description={home.insights.description}
          />
          <ButtonLink href={localePath(lang, "/insights")} variant="outline" arrow className="shrink-0">
            {home.insights.all}
          </ButtonLink>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {[featured, ...latest.slice(0, 2)].map((article) => (
            <InsightCard
              key={article.slug}
              article={article}
              href={localePath(lang, `/insights/${article.slug}`)}
              readLabel={dict.common.read}
              locale={lang}
            />
          ))}
        </div>
      </Section>

      <CtaBand title={home.cta.title} description={home.cta.description} />
    </>
  );
}