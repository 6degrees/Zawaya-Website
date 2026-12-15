import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">404</p>
      <h1 className="mt-6 text-4xl font-semibold uppercase tracking-tight">Page not found</h1>
      <Link
        href={`/${defaultLocale}/`}
        className="mt-10 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-navy-900"
      >
        Go to English home
      </Link>
    </section>
  );
}