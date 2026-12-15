import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink, Container } from "@/components/ui";
import { getDictionarySync } from "@/lib/dictionaries";
import { asset } from "@/lib/asset";
import { isLocale, localePath } from "@/lib/i18n";

export default async function LangNotFound({ params }: { params?: Promise<{ lang: string }> }) {
  const raw = params ? (await params).lang : "en";
  if (!isLocale(raw)) notFound();

  const dict = getDictionarySync(raw);
  const copy = dict.notFound;

  return (
    <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-navy-950 pb-14 pt-28 text-white sm:min-h-[62vh] lg:min-h-[65vh] lg:pb-16 lg:pt-32">
      <Image
        src={asset("/brand/hero-section.jpg")}
        alt=""
        fill
        priority
        className="absolute inset-0 -z-10 object-cover object-center"
        sizes="100vw"
      />
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">{copy.code}</p>
        <h1 className="mt-6 text-5xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-7xl">
          {copy.title}
        </h1>
        <p className="mt-8 max-w-xl text-lg text-white/70">{copy.description}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href={localePath(raw, "/")}>{copy.home}</ButtonLink>
          <ButtonLink href={localePath(raw, "/services")} variant="light">
            {copy.services}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}