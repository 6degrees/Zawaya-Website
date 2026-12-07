import Image from "next/image";
import { ButtonLink, Container } from "@/components/ui";
import { asset } from "@/lib/asset";

export default function NotFound() {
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Error 404</p>
        <h1 className="mt-6 text-5xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-7xl">
          This page has moved on.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-white/70">
          The page you are looking for does not exist or has been moved. Let us help you find the right place.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/services" variant="light">View services</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
