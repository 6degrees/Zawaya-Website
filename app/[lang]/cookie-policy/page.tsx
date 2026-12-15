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
  return { title: dict.extra.cookies.meta.title, description: dict.extra.cookies.meta.description };
}

export default async function CookiePolicyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  return <LegalPage copy={dict.extra.cookies} contactHref={localePath(lang, "/contact")} />;
}
