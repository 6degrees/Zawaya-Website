import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة · Page not found | Zawaya Advisory",
};

// 404 for URLs outside /ar and /en. Bilingual, Arabic first.
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${fontVariables} h-full antialiased`}>
      <body className="font-arabic">
        <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-navy-950 px-6 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">404</p>
          <h1 className="text-4xl font-semibold tracking-tight">الصفحة غير موجودة</h1>
          <p lang="en" dir="ltr" className="font-sans text-white/70">
            Page not found
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href={asset("/ar/")} className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-navy-900">
              الصفحة الرئيسية
            </a>
            <a
              href={asset("/en/")}
              lang="en"
              className="rounded-full border border-white/25 px-6 py-3 font-sans text-sm font-semibold text-white hover:bg-white hover:text-navy-900"
            >
              English home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
