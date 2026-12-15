import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";
import { getPageDictionary } from "@/lib/page-lang";
import { localePath } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.privacy.meta.title, description: dict.privacy.meta.description };
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const privacy = dict.privacy;

  return (
    <>
      <PageHero
        title={privacy.hero.title}
        description={privacy.hero.description}
        ctaHref={localePath(lang, "/contact")}
        ctaLabel={privacy.hero.cta}
      />
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">{privacy.updated}</p>
            <div className="mt-12 space-y-12">
              {privacy.sections.map((section) => (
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