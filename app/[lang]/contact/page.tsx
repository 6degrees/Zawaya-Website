import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactFormGate from "@/components/ContactFormGate";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { Section } from "@/components/ui";
import { getPageDictionary } from "@/lib/page-lang";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.contact.meta.title, description: dict.contact.meta.description };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { dict } = await getPageDictionary(params);
  const contact = dict.contact;

  return (
    <>
      <PageHero
        title={contact.hero.title}
        description={contact.hero.description}
        ctaHref="#enquiry"
        ctaLabel={contact.hero.cta}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-semibold uppercase leading-tight tracking-tight">
                {contact.detailsTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{contact.detailsBody}</p>
            </div>

            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6 transition-colors hover:border-brand/40"
                >
                  <Mail className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      {contact.email}
                    </span>
                    <span className="mt-1 block text-lg font-semibold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6 transition-colors hover:border-brand/40"
                >
                  <Phone className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      {contact.phone}
                    </span>
                    <span className="mt-1 block text-lg font-semibold">{site.phone}</span>
                  </span>
                </a>
              </li>
              <li id="location">
                <div className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6">
                  <MapPin className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      {contact.location}
                    </span>
                    <span className="mt-1 block text-lg font-semibold">{dict.site.location}</span>
                  </span>
                </div>
              </li>
            </ul>

            <Visual
              icon={MapPin}
              label={contact.officeLabel.replace("{location}", dict.site.location)}
              className="aspect-[16/9] w-full"
              size="sm"
            />

            <div className="rounded-3xl bg-navy-900 p-8 text-white">
              <h3 className="text-lg font-semibold uppercase tracking-tight">{contact.nextTitle}</h3>
              <ol className="mt-6 space-y-6">
                {contact.nextSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <ContactFormGate />
          </div>
        </div>
      </Section>
    </>
  );
}