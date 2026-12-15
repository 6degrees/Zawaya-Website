import { notFound } from "next/navigation";
import { getDictionarySync } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";

export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export async function getPageDictionary(params: Promise<{ lang: string }>) {
  const lang = await resolveLang(params);
  return { lang, dict: getDictionarySync(lang) };
}