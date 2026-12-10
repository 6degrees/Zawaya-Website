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
import CtaBand from "@/components/CtaBand";
import HowWeWorkFlow from "@/components/HowWeWorkFlow";
import { ServiceCard, InsightCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { BrandChevron, ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";
import { consultationHref, site } from "@/lib/site";
import { consultingServices } from "@/lib/services";
import { articles } from "@/lib/insights";

export const metadata = {
  title: "Family Business Governance",
  description: site.description,
};

const stats = [
  {
    label: "Leadership transition",
    value: "70%+",
    text: "of family businesses do not survive beyond the second or third generation, mainly due to a lack of governance and succession planning.",
    image: "/brand/tile-governance.jpg",
  },
  {
    label: "Family businesses",
    value: "95%",
    text: "of businesses operating in the Kingdom are family businesses.",
    source: "National Center for Family Business, 2024",
    image: "/brand/tile-strategy.jpg",
  },
  {
    label: "Succession planning",
    value: "18%",
    text: "Only 18% of Gulf family businesses have a comprehensive succession plan.",
    source: "Lombard Odier study, 2025",
    image: "/brand/future-leadership.jpg",
  },
];

const challenges: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Family disputes",
    text: "Family disputes that affect the stability of the company.",
  },
  {
    icon: Landmark,
    title: "No decision rules",
    text: "No governance or rules for decision-making.",
  },
  {
    icon: Scale,
    title: "Ownership mixed with management",
    text: "Ownership mixed with management.",
  },
  {
    icon: Sparkles,
    title: "Failed handover",
    text: "Failed leadership handover between generations.",
  },
];

const familyQuotes = [
  {
    quote: "We argue about the business at every family gathering.",
    behind: "No family council, and no rules separating family matters from business decisions.",
  },
  {
    quote: "Everything waits for the founder.",
    behind: "Decision authority concentrated in one person, with no board or delegation framework.",
  },
  {
    quote: "Family members on the payroll without clear roles.",
    behind: "Overlapping ownership, employment and management roles.",
  },
  {
    quote: "We don't know who will lead after us.",
    behind: "No succession plan and no structured development of the next generation.",
  },
];

const nextGen = [
  {
    title: "Enthusiastic, not yet ready",
    text: "Structured development, mentoring and stretch roles before succession.",
  },
  {
    title: "Ready leader",
    text: "A formal succession path with clear stages and governance oversight.",
  },
  {
    title: "Aware owner",
    text: "Prepared to be a responsible owner or a member of the family council.",
  },
  {
    title: "Hesitant talent",
    text: "We explore their motivation and propose roles on the board, the family council or in specialized leadership.",
  },
];

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Sparkles, title: "Specialist experience", text: "Specialist experience with family businesses." },
  { icon: Landmark, title: "Saudi and Gulf culture", text: "Deep understanding of Saudi and Gulf culture." },
  { icon: Scale, title: "Practical solutions", text: "Practical, not theoretical, solutions tailored to each family." },
  { icon: Users, title: "Training and mentorship", text: "Training, application and mentorship combined." },
  { icon: ShieldCheck, title: "Confidentiality", text: "Complete confidentiality and professional neutrality." },
  { icon: Sparkles, title: "Partnerships", text: "Supporting legal and financial partnerships." },
];

const stages = [
  { title: "Initial Assessment", text: "One-on-one interviews and personal assessments to identify strengths and leadership gaps." },
  { title: "Program Design", text: "Tailored to each family and to each candidate's goals and future role." },
  { title: "Delivery", text: "Training sessions, intensive workshops and one-on-one mentoring with senior executives." },
  { title: "Evaluation & Follow-up", text: "Progress measurement and a detailed report to the family on results and next steps." },
];

export default function HomePage() {
  const [featured, ...latest] = articles;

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
                {site.focus}
              </p>

              <h1 className="mt-8 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                From emotion
                <br />
                to institution
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                {site.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={consultationHref}
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand hover:text-white"
                >
                  Book a consultation
                </Link>
                <Link
                  href="/#self-assessment"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-navy-900"
                >
                  Take the self-assessment
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Why now"
            title="Most family businesses don't survive the leadership transition"
          />
          <p className="max-w-md text-lg leading-relaxed text-muted lg:pb-1">
            Governance and succession planning decide whether a family business lasts beyond the founder.
          </p>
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
                {stats.map((stat) => (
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
                          src={asset(stat.image)}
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
                Published figures on family business continuity, ownership, and succession planning in the Kingdom and the Gulf.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          className="!max-w-none"
          eyebrow="About us"
          title="About Zawaya for family enterprises"
          description="Zawaya is a Saudi consulting firm specializing in family business governance and preparing the next generation for sustainable institutional leadership."
        />
        <p className="mt-6 text-lg leading-relaxed text-muted">
          We provide strategic and organizational solutions that support institutional transformation, in line with
          global best practice and Saudi Vision 2030.
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <Visual src="/brand/tile-governance.jpg" caption="Governance" arrow className="aspect-[4/5] w-full" />
          <Visual src="/brand/tile-strategy.jpg" caption="Strategy" arrow className="aspect-[4/5] w-full" />
          <Visual src="/brand/tile-heritage.jpg" caption="Heritage" arrow className="aspect-[4/5] w-full" />
        </div>

        <Link href="/about" className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
          Learn more about Zawaya <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Business challenges"
          title="The challenges family businesses face"
          description="More than 70% of family businesses do not survive beyond the second or third generation, due to a lack of governance and planning."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {challenges.map((c) => (
            <div key={c.title} className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm">
              <c.icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" id="self-assessment">
        <SectionHeading
          eyebrow="Self-assessment"
          title="What families say, and what usually lies behind it"
        />
        <div className="mt-16 flex items-stretch gap-5 overflow-x-auto pb-2">
          {familyQuotes.map((item, index) => (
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

      <Section tone="white">
        <SectionHeading
          eyebrow="Next generation"
          title="Where does each next-generation member stand?"
          description="Not every family member has to manage — but every owner must be ready for responsible ownership."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {nextGen.map((item) => (
            <div key={item.title} className="rounded-3xl border border-ink/10 p-8">
              <h3 className="text-lg font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        <div className="relative">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              tone="navy"
              eyebrow="Our services"
              title="Integrated services, one destination"
              description="Governance and next-generation preparation are the core of our expertise; our other services are the tools that make governance a lived reality within the business."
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

      <Section tone="paper">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Future Leadership"
              title="Wanting to lead isn't the same as being ready to lead"
              description="A structured programme that prepares next-generation family members for responsible leadership."
            />
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {stages.map((stage, i) => (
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

      <Section tone="white">
        <SectionHeading eyebrow="Why Zawaya" title="Specialists who understand our culture — and stay with you through implementation" />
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
        <HowWeWorkFlow />
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Start with a small step"
          title="Experience the value before a full program"
          description="Short workshops and pilot projects let you experience the value before committing to a full program."
        />
      </Section>

      <Section tone="white">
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

      <CtaBand />
    </>
  );
}
