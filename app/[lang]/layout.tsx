import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { LocaleProvider } from "@/components/LocaleProvider";
import SplashIntro from "@/components/SplashIntro";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getDictionarySync } from "@/lib/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { isLocale, localeDir, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://6degrees.github.io/Zawaya-Website"),
  title: {
    default: "Zawaya Advisory",
    template: "%s | Zawaya Advisory",
  },
};

// Root layout: each language renders its own <html>, so the served HTML already carries
// the right language, text direction and brand font before any JavaScript runs.
export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();

  const locale: Locale = raw;
  const dict = getDictionarySync(locale);

  return (
    <html lang={locale} dir={localeDir(locale)} className={`${fontVariables} h-full antialiased`}>
      <body className={`flex min-h-full flex-col ${locale === "ar" ? "font-arabic" : "font-sans"}`}>
        <SplashIntro />
        <LocaleProvider locale={locale} dict={dict}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
          >
            {dict.common.skipToContent}
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </LocaleProvider>
      </body>
    </html>
  );
}
