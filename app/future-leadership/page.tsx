import type { Metadata } from "next";
import { BookOpen, Compass, GraduationCap, Handshake, Heart, Route, Sprout, Users, type LucideIcon } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { consultationHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Future Leadership Program",
  description:
    "A structured programme that prepares next-generation family members and emerging leaders to govern and lead with confidence and purpose.",
};

const whyItMatters: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Route,
    title: "Succession is a process",
    text: "Leadership readiness is built over years. A programme gives the transition structure, timing and clarity.",
  },
  {
    icon: Heart,
    title: "Legacy needs a bridge",
    text: "The next generation must understand the values behind the business, not only its numbers.",
  },
  {
    icon: Compass,
    title: "Leaders need judgement",
    text: "Governance, strategy and people decisions demand a different skill set from running daily operations.",
  },
];

const audience = [
  "Next-generation family members preparing for a role in the business",
  "Emerging leaders and high-potential managers",
  "Family members who will serve on a board or family council",
];

const stages = [
  {
    title: "Initial Assessment",
    text: "We assess readiness, interests, strengths and development needs, and agree the family's aspirations for each participant.",
  },
  {
    title: "Program Design",
    text: "We tailor the curriculum, mentoring pairings and experiences to the business, the family and each participant.",
  },
  {
    title: "Training & Mentoring",
    text: "Structured learning tracks, practical projects and one-to-one mentoring to build skills on real business questions.",
  },
  {
    title: "Evaluation & Follow-up",
    text: "We review progress against agreed goals, refine the development plan and stay in touch as roles evolve.",
  },
];

const tracks: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Leadership & Governance",
    text: "Board roles, family council participation, decision-making and how to hold a constructive debate.",
  },
  {
    icon: Compass,
    title: "Business Acumen & Strategy",
    text: "Reading financials, understanding markets and contributing to strategic choices.",
  },
  {
    icon: Handshake,
    title: "Family Enterprise Stewardship",
    text: "Balancing family and business interests, values-based decisions and shared ownership responsibilities.",
  },
  {
    icon: BookOpen,
    title: "Personal Leadership & Communication",
    text: "Self-awareness, influence, communication and the confidence to lead people through change.",
  },
];

export default function FutureLeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Future Leadership Program"
        title="Prepare the next generation to lead with purpose."
        description="A structured programme that builds the judgement, governance skills and confidence future leaders need, while honouring the values that carry the family's story forward."
        actions={
          <>
            <ButtonLink href={consultationHref} arrow>Book an Initial Consultation</ButtonLink>
            <ButtonLink href="#stages" variant="light">See the four stages</ButtonLink>
          </>
        }
        aside={<Visual icon={Sprout} label="Future Leadership Program" className="aspect-[4/3] w-full" size="lg" />}
      />

      {/* Why it matters */}
      <Section tone="white">
        <SectionHeading eyebrow="Why it matters" title="Leadership is built before it is handed over" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {whyItMatters.map((item) => (
            <div key={item.title} className="rounded-3xl border border-ink/10 p-8">
              <item.icon className="size-8 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-xl font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Program overview */}
      <Section tone="paper" id="overview">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Program overview" title="A tailored journey, not a generic course" />
            <p className="mt-8 text-lg leading-relaxed text-muted">
              Every cohort and every family is different. The programme is designed around the business, the family&apos;s
              aspirations and each participant&apos;s starting point, and moves through four stages that combine assessment,
              learning, practice and reflection.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-10 shadow-sm lg:col-span-5 lg:col-start-8">
            <GraduationCap className="size-8 text-brand" strokeWidth={1.5} aria-hidden />
            <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">Who it is for</h3>
            <ul className="mt-6 space-y-4">
              {audience.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Four stages */}
      <Section tone="navy" id="stages" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading tone="navy" eyebrow="Four stages" title="From first assessment to lasting follow-up" />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, i) => (
              <li key={stage.title} className="flex flex-col rounded-3xl border border-white/10 bg-navy-800/50 p-8">
                <span className="text-sm font-semibold text-brand-300">Stage {i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-tight">{stage.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Training tracks */}
      <Section tone="white" id="tracks">
        <SectionHeading eyebrow="Training tracks" title="Four areas of development" description="Each participant combines the core tracks with the focus their role requires." />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <div key={track.title} className="flex gap-6 rounded-3xl bg-paper p-8">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <track.icon className="size-7" strokeWidth={1.5} aria-hidden />
              </div>
              <div>
                <h3 className="text-xl font-semibold uppercase tracking-tight">{track.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{track.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Advisory */}
      <Section tone="paper" id="advisory">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Advisory" title="Ongoing support as roles evolve" />
            <p className="mt-8 text-lg leading-relaxed text-muted">
              Leadership does not end with a programme. We offer continued advisory for families and leaders as they take
              on new responsibilities, from joining a board to leading a major decision.
            </p>
            <ButtonLink href="/contact" variant="outline" arrow className="mt-10">
              Discuss advisory support
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual icon={Users} label="Advisory support" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </Section>

      <CtaBand
        title="Ready to prepare your next generation?"
        description="Begin with a confidential conversation about your family's readiness, aspirations and the stage you are at."
      />
    </>
  );
}
