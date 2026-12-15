"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import Visual from "@/components/Visual";
import { useLocale } from "@/components/LocaleProvider";
import { BrandChevron } from "@/components/ui";
import { consultationHref, localePath, stripLocale } from "@/lib/i18n";
import { consultingServices } from "@/lib/services";

export default function Header() {
  const { locale, dict } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setServicesOpen(false);
    setMegaOpen(false);
  }

  const path = stripLocale(pathname ?? "/");

  const mainNav = useMemo(
    () => [
      { label: dict.nav.home, href: localePath(locale, "/") },
      { label: dict.nav.about, href: localePath(locale, "/about") },
      { label: dict.nav.services, href: localePath(locale, "/services"), hasDropdown: true as const },
      { label: dict.nav.futureLeadership, href: localePath(locale, "/future-leadership") },
      { label: dict.nav.insights, href: localePath(locale, "/insights") },
      { label: dict.nav.contact, href: localePath(locale, "/contact") },
    ],
    [dict.nav, locale],
  );

  const coreServices = useMemo(
    () =>
      consultingServices.map((s) => ({
        label: dict.servicesBySlug[s.slug as keyof typeof dict.servicesBySlug].title,
        href: localePath(locale, `/services/${s.slug}`),
        icon: s.icon,
      })),
    [dict.servicesBySlug, locale],
  );

  const isActive = (href: string) => {
    const target = stripLocale(href);
    return target === "/" ? path === "/" : path === target || path.startsWith(`${target.replace(/\/$/, "")}/`);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="relative mx-auto w-full max-w-[110rem] px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav aria-label={dict.nav.main} className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.href}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    aria-expanded={megaOpen}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      megaOpen || isActive(item.href)
                        ? "bg-white text-navy-900"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`size-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:text-white ${
                    isActive(item.href) ? "text-white" : "text-white/70"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <Link
              href={localePath(locale, "/contact")}
              className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white sm:inline-flex"
            >
              {dict.common.contact}
            </Link>

            <Link
              href={consultationHref(locale)}
              className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900 xl:inline-flex"
            >
              {dict.common.talkToUs}
              <BrandChevron tone="white" className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <div
          className={`absolute inset-x-6 top-20 z-50 hidden pt-3 transition duration-200 sm:inset-x-8 lg:inset-x-12 lg:block xl:inset-x-16 ${
            megaOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
          }`}
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="overflow-hidden rounded-3xl bg-white text-ink shadow-2xl shadow-black/25">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]">
              <div className="flex flex-col justify-center px-10 py-12 xl:px-14">
                <p className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {dict.nav.coreServices}
                </p>
                <ul className="mt-8 grid max-w-xl grid-cols-1 gap-x-12 gap-y-1 text-left sm:grid-cols-2">
                  {coreServices.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block rounded-xl py-3.5 text-left text-[0.95rem] font-medium text-ink transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 lg:min-h-[22rem]">
                <div className="relative h-full min-h-[20rem] overflow-hidden rounded-2xl">
                  <Visual
                    src="/brand/services-featured.jpg"
                    label={dict.nav.servicesFeatured}
                    rounded="rounded-2xl"
                    className="absolute inset-0 h-full w-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex justify-center p-6">
                    <Link
                      href={localePath(locale, "/services")}
                      className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
                    >
                      {dict.nav.viewAllServices}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${open ? "block" : "hidden"} max-h-[calc(100vh-5rem)] overflow-y-auto bg-navy-950/95 backdrop-blur-md lg:hidden`}
      >
        <nav aria-label={dict.nav.mobile} className="mx-auto flex max-w-[110rem] flex-col px-6 py-6 sm:px-8">
          {mainNav.map((item) =>
            item.hasDropdown ? (
              <div key={item.href} className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="flex-1 py-4 text-base font-medium text-white">
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-label={dict.nav.toggleServices}
                    className="p-4 text-white/70"
                  >
                    <ChevronDown className={`size-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                </div>
                {servicesOpen && (
                  <ul className="mb-4 flex flex-col gap-1 pl-4">
                    <li>
                      <Link href={localePath(locale, "/services")} className="block rounded-lg py-2 text-sm font-semibold text-white">
                        {dict.nav.allServices}
                      </Link>
                    </li>
                    {coreServices.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block rounded-lg py-2 text-sm text-white/75 hover:text-white">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-white/10 py-4 text-base font-medium text-white"
              >
                {item.label}
              </Link>
            ),
          )}

          <Link
            href={consultationHref(locale)}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white"
          >
            {dict.common.talkToUs}
            <BrandChevron tone="white" className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}