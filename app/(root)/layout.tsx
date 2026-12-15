import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { defaultLocale, localeDir } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Zawaya Advisory",
  robots: { index: false },
};

// Root layout for "/" only, which redirects to the default language.
export default function RedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={defaultLocale} dir={localeDir(defaultLocale)} className={`${fontVariables} h-full antialiased`}>
      <body className={`flex min-h-full flex-col ${defaultLocale === "ar" ? "font-arabic" : "font-sans"}`}>
        {children}
      </body>
    </html>
  );
}
