import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-navy-950 px-0 pb-24 pt-32 text-white">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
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
