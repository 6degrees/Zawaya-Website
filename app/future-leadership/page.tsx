import type { Metadata } from "next";
import { BookOpen, Compass, GraduationCap, Handshake, Heart, Route, Users, type LucideIcon } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Future Leadership Program",
  description:
    "A structured programme that prepares next-generation family members for responsible leadership.",
};

const whyItMatters: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Route,
    title: "Readiness is built",
    text: "Wanting to lead isn't the same as being ready to lead.",
  },
  {
    icon: Heart,
    title: "Legacy needs a bridge",
    text: "The next generation must understand the values behind the business, not only its numbers.",
  },
  {
    icon: Compass,
    title: "Owners need preparation",
    text: "Not every family member has to manage — but every owner must be ready for responsible ownership.",
  },
];

const audience = [
  "Second- and third-generation family members",
  "Individuals preparing to take on future leadership roles",
  "Family members who will serve as responsible owners or on the family council",
];

const stages = [
  {
    title: "Initial Assessment",
    text: "One-on-one interviews and personal assessments to identify strengths and leadership gaps.",
  },
  {
    title: "Program Design",
    text: "Tailored to each family and to each candidate's goals and future role.",
  },
  {
    title: "Delivery",
    text: "Training sessions, intensive workshops and one-on-one mentoring with senior executives.",
  },
  {
    title: "Evaluation & Follow-up",
    text: "Progress measurement and a detailed report to the family on results and next steps.",
  },
];

const tracks: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Leadership and institutional management",
    text: "Build the practices needed to lead an institution across generations.",
  },
  {
    icon: Compass,
    title: "Strategic planning and innovation",
    text: "Develop direction, priorities and new ways of creating value.",
  },
  {
    icon: Handshake,
    title: "Leadership succession and managing the handover",
    text: "Prepare potential successors and manage transition with clarity.",
  },
  {
    icon: BookOpen,
    title: "Emotional intelligence and decision-making",
    text: "Strengthen judgement, communication and the ability to lead through tension.",
  },
  {
    icon: Users,
    title: "Communication and team management",
    text: "Build the skills to work with family members, boards and professional teams.",
  },
  {
    icon: Heart,
    title: "Conflict management",
    text: "Handle disagreement without damaging the family or the business.",
  },
  {
    icon: GraduationCap,
    title: "Personal and professional skills",
    text: "Self-leadership and the habits that support responsible ownership.",
  },
];

const formats = [
  {
    title: "Institutional Leadership Program",
    text: "3 months, 10–15 participants. Understanding institutional management and governance.",
  },
  {
    title: "Leadership Succession Program",
    text: "2 months, 8–12 participants. Preparing potential successors.",
  },
  {
    title: "Personal Skills Program",
    text: "1 month, 15–20 participants. Self-leadership and emotional intelligence.",
  },
  {
    title: "Conflict Resolution Program",
    text: "2-day workshop. Effective conflict management techniques.",
  },
];

const supporting = [
  "Next-generation readiness assessment",
  "One-to-one advisory sessions",
  "Individual development plans",
  "Follow-up on recommendations after training",
];

const workshops = [
  "Corporate governance",
  "Strategy development",
  "Transformational leadership",
  "Managing institutional growth",
];

export default function FutureLeadershipPage() {
  return (
    <>
      <PageHero
        title="Wanting to lead isn't the same as being ready to lead"
        description="A structured programme that prepares the next generation for responsible leadership, with assessment, design, delivery and follow-up."
      />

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

      <Section tone="paper" id="overview">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Program overview" title="A tailored journey, not a generic course" />
            <p className="mt-8 text-lg leading-relaxed text-muted">
              The programme is designed around the family and each candidate&apos;s goals and future role, then delivered
              through training, workshops and mentoring.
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

      <Section tone="navy" id="stages" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading tone="navy" eyebrow="Four stages" title="From first assessment to lasting follow-up" />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, i) => (
              <li key={stage.title} className="flex flex-col rounded-3xl border border-white/10 bg-navy-800/50 p-8">
                <span className="text-sm font-semibold text-brand-300">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-tight">{stage.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="white" id="tracks">
        <SectionHeading eyebrow="Training tracks" title="Development for future leaders" />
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

      <Section tone="paper">
        <SectionHeading eyebrow="Program formats" title="Formats matched to the need" />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {formats.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" id="advisory">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Supporting services" title="Advisory that continues after training" />
            <ul className="mt-8 space-y-4">
              {supporting.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" variant="outline" arrow className="mt-10">
              Discuss advisory support
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual icon={Users} label="Advisory support" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Executive workshops"
          title="Intensive workshops for senior teams"
          description="Intensive workshops for executives and senior management teams. Example topics:"
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {workshops.map((item) => (
            <li key={item} className="rounded-2xl bg-white px-6 py-5 font-semibold shadow-sm">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Ready to prepare your next generation?"
        description="Begin with a confidential conversation about your family's readiness, aspirations and the stage you are at."
      />
    </>
  );
}
