import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { localePath } from "@/lib/i18n";
import { getPageDictionary } from "@/lib/page-lang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.extra.terms.meta.title, description: dict.extra.terms.meta.description };
}

export default async function TermsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  return <LegalPage copy={dict.extra.terms} contactHref={localePath(lang, "/contact")} />;
}
