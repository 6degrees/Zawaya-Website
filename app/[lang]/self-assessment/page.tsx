import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SelfAssessment from "@/components/SelfAssessment";
import { Section } from "@/components/ui";
import { getPageDictionary } from "@/lib/page-lang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.extra.assessment.meta.title, description: dict.extra.assessment.meta.description };
}

export default async function SelfAssessmentPage({ params }: { params: Promise<{ lang: string }> }) {
  const { dict } = await getPageDictionary(params);
  const copy = dict.extra.assessment;

  return (
    <>
      <PageHero title={copy.hero.title} description={copy.hero.description} ctaHref="#assessment" ctaLabel={copy.homeCta} />
      <Section tone="paper" id="assessment">
        <SelfAssessment />
      </Section>
    </>
  );
}
