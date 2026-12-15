import { Award } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";

/** Credentials and affiliations: a strip on the home page and a section on About Us. */
export default function CredentialsStrip({
  copy,
  variant = "strip",
}: {
  copy: { eyebrow: string; title: string; items: string[] };
  variant?: "strip" | "section";
}) {
  const isSection = variant === "section";
  return (
    <section
      aria-label={copy.eyebrow}
      className={isSection ? "bg-white py-24 lg:py-32" : "border-b border-ink/10 bg-white py-10 lg:py-12"}
    >
      <Container>
        {isSection ? (
          <div className="max-w-3xl">
            <Eyebrow tone="dark">{copy.eyebrow}</Eyebrow>
            <h2 className="text-balance text-4xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-5xl">
              {copy.title}
            </h2>
          </div>
        ) : (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{copy.eyebrow}</p>
        )}
        <ul className={`grid gap-4 md:grid-cols-3 ${isSection ? "mt-16" : "mt-6"}`}>
          {copy.items.map((item) => (
            <li key={item} className="flex items-start gap-4 rounded-2xl bg-paper p-5 text-sm font-medium leading-snug sm:text-base">
              <Award className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
