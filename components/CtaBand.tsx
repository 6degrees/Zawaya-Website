import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { consultationHref } from "@/lib/site";

export default function CtaBand({
  title = "Ready to build an institution that honours your legacy?",
  description = "Start with a confidential initial consultation. We will listen first, then suggest the most useful next step for your family or organization.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-16 text-white sm:px-14 lg:py-20">
          <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-balance text-4xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-5xl">
                {title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
              <Link
                href={consultationHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-wide text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                Book an Initial Consultation
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <ButtonLink href="/contact" variant="light">
                Send an Enquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
