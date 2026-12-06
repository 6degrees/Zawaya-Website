import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Cog,
  Gem,
  Landmark,
  Scale,
  ShieldCheck,
  Sparkles,
  Telescope,
  Users,
  type LucideIcon,
} from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { ServiceCard, InsightCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { ButtonLink, Container, OverlapDots, Section, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";
import { consultationHref, site } from "@/lib/site";
import { consultingServices } from "@/lib/services";
import { articles } from "@/lib/insights";

export const metadata = {
  title: "Management Consultancy for Family Businesses",
  description: site.description,
};

const challenges: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Landmark,
    title: "Blurred roles",
    text: "Family, ownership and management roles overlap, and decisions are made by whoever is in the room.",
  },
  {
    icon: Users,
    title: "Succession readiness",
    text: "The next generation is not yet clearly prepared, and the path to leadership is unclear.",
  },
  {
    icon: Scale,
    title: "Outgrown structures",
    text: "Reporting lines and responsibilities were built for a smaller business and no longer fit.",
  },
  {
    icon: Telescope,
    title: "Unfocused strategy",
    text: "Long-term ambition exists, but it is not translated into priorities, budgets or measures.",
  },
  {
    icon: Gem,
    title: "Informal people practices",
    text: "Hiring, performance and reward rely on personal judgement rather than agreed standards.",
  },
  {
    icon: Cog,
    title: "Dependent operations",
    text: "Processes live in a few people's heads, and technology is adopted without a clear plan.",
  },
];

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Sparkles, title: "Premium and professional", text: "Rigorous work and polished delivery at every stage." },
  { icon: ShieldCheck, title: "Trustworthy and confidential", text: "Sensitive family and business matters stay private." },
  { icon: Landmark, title: "Culturally aware", text: "We respect Saudi business culture, family dynamics and heritage." },
  { icon: Telescope, title: "Strategic and forward-thinking", text: "We plan for the next decade, not just the next quarter." },
  { icon: Users, title: "Human-centered", text: "Every framework is designed around the people who live it." },
];

const approach = [
  { step: "01", title: "Listen", text: "Understand the family, the business and the values that must endure." },
  { step: "02", title: "Diagnose", text: "Map governance, structure, people and operations as they really work." },
  { step: "03", title: "Design", text: "Co-create the frameworks, roles and roadmap with the people who own them." },
  { step: "04", title: "Institutionalize", text: "Embed, train and measure so the change lasts well beyond our involvement." },
];

const stages = ["Initial Assessment", "Program Design", "Training & Mentoring", "Evaluation & Follow-up"];

export default function HomePage() {
  const [featured, ...latest] = articles;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src={asset("/brand/hero-bg.jpg")}
          alt=""
          fill
          priority
          className="absolute inset-0 -z-10 object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-navy-950/35" />

        <Container className="flex min-h-svh flex-col justify-center gap-8 pb-14 pt-28 lg:gap-10 lg:pb-16 lg:pt-32">
          <h1 className="text-balance text-left text-6xl font-semibold uppercase leading-[0.88] tracking-tight sm:text-8xl lg:text-[8.5rem]">
            From emotion
            <br className="hidden sm:block" /> to institution
            <span className="text-brand-300">.</span>
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-white/70 sm:text-xl">
            Zawaya helps family businesses transition into professionally governed institutions, while preserving the
            values and legacy that made them strong.
          </p>

          <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
            <Link
              href="/services/family-business-governance"
              className="group flex min-h-40 flex-col justify-between rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-navy-950/40 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <Landmark className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
                <ArrowUpRight className="size-5 text-ink/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </div>
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Flagship service</p>
                <p className="mt-2 text-xl font-semibold uppercase leading-tight tracking-tight">Family Business Governance</p>
              </div>
            </Link>

            <Link
              href={consultationHref}
              className="group flex min-h-40 flex-col justify-between rounded-3xl bg-brand p-6 text-white shadow-2xl shadow-navy-950/40 transition-all duration-300 hover:-translate-y-1 hover:bg-navy-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/75">Confidential</p>
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </div>
              <p className="mt-8 text-xl font-semibold uppercase leading-tight tracking-tight">Book an Initial Consultation</p>
            </Link>
          </div>
        </Container>
      </section>

      {/* About Zawaya */}
      <Section tone="paper">
        <div className="max-w-5xl">
          <Asterisk className="size-10 text-brand" strokeWidth={2.5} aria-hidden />
          <h2 className="mt-8 text-balance text-left text-5xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            A specialized consultancy
            <OverlapDots />
            <span className="text-muted">for family enterprises</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <Visual
            src="/brand/tile-governance.jpg"
            caption="Governance"
            arrow
            className="aspect-[4/5] w-full"
          />
          <Visual
            src="/brand/tile-strategy.jpg"
            caption="Strategy"
            arrow
            className="aspect-[4/5] w-full"
          />
          <Visual
            src="/brand/tile-heritage.jpg"
            caption="Heritage"
            arrow
            className="aspect-[4/5] w-full"
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <p className="text-2xl font-semibold leading-snug tracking-tight lg:col-span-6">
            Zawaya works with family businesses, board members, executives, SMEs and growing companies across Saudi
            Arabia. We help them move from informal, founder-led ways of working to professionally governed
            institutions.
          </p>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
            <p>
              Our work is grounded in one principle: transformation should strengthen what the family has built, not
              replace it. We combine structured governance and strategy with a deep respect for heritage, values and
              the people involved.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
              Learn more about Zawaya <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Section>

      {/* Business challenges */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Business challenges"
          title="The challenges we help you solve"
          description="Most family businesses face the same turning points. Recognizing them early makes every next step easier."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <div key={c.title} className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm">
              <c.icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Our services */}
      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        <div className="relative">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              tone="navy"
              eyebrow="Our services"
              title="Six disciplines. One integrated path."
              description="Each service can stand alone, or work together as part of a broader institution-building programme."
            />
            <ButtonLink href="/services" variant="light" arrow className="shrink-0">
              View all services
            </ButtonLink>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {consultingServices.map((service) => (
              <ServiceCard key={service.slug} service={service} dark />
            ))}
          </div>
        </div>
      </Section>

      {/* Future leadership */}
      <Section tone="paper">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Future Leadership"
              title="Prepare the next generation to lead"
              description="A structured programme that builds the confidence, judgement and governance skills future leaders need, while honouring the family's story."
            />
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {stages.map((stage, i) => (
                <li key={stage} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white px-5 py-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="font-semibold">{stage}</span>
                </li>
              ))}
            </ol>
            <ButtonLink href="/future-leadership" variant="outline" arrow className="mt-10">
              Explore the program
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual
              src="/brand/future-leadership.jpg"
              caption="Future Leadership Program"
              arrow
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </Section>

      {/* Why Zawaya */}
      <Section tone="white">
        <SectionHeading eyebrow="Why Zawaya" title="Premium, discreet and deeply human" />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((p) => (
            <div key={p.title} className="flex flex-col bg-white p-8">
              <p.icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-base font-semibold uppercase leading-snug tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Our approach */}
      <Section tone="navy">
        <SectionHeading
          tone="navy"
          eyebrow="Our approach"
          title="From conversation to lasting institution"
          description="Four stages, designed around your context and paced to your readiness."
        />
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <li key={a.step} className="rounded-3xl border border-white/10 bg-navy-800/50 p-8">
              <span className="text-sm font-semibold text-brand-300">{a.step}</span>
              <h3 className="mt-6 text-2xl font-semibold uppercase tracking-tight">{a.title}</h3>
              <p className="mt-4 leading-relaxed text-white/65">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Insights */}
      <Section tone="paper">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Insights" title="Thinking for the long term" description="Articles and reports on governance, strategy, leadership and operations." />
          <ButtonLink href="/insights" variant="outline" arrow className="shrink-0">
            All insights
          </ButtonLink>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {[featured, ...latest.slice(0, 2)].map((article) => (
            <InsightCard key={article.slug} article={article} />
          ))}
        </div>
      </Section>

      {/* Consultation CTA */}
      <CtaBand />
    </>
  );
}
