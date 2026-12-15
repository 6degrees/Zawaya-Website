import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";

export type LegalCopy = {
  hero: { title: string; description: string; cta: string };
  updated: string;
  sections: { title: string; body: string[] }[];
};

/** Shared layout for the Privacy, Terms and Cookie pages. */
export default function LegalPage({ copy, contactHref }: { copy: LegalCopy; contactHref: string }) {
  return (
    <>
      <PageHero title={copy.hero.title} description={copy.hero.description} ctaHref={contactHref} ctaLabel={copy.hero.cta} />
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">{copy.updated}</p>
            <div className="mt-12 space-y-12">
              {copy.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xl font-semibold uppercase tracking-tight">{section.title}</h2>
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
                    {section.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
