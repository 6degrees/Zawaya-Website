"use client";

import { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { ButtonLink } from "@/components/ui";
import type { ReadinessLevel } from "@/lib/dictionaries/extra-types";
import { localePath } from "@/lib/i18n";

// DRAFT scoring, pending Zawaya's approval (the scope says Zawaya provides the questions and scoring).
// Each answer scores 0, 1 or 2. Up to a third of the maximum is Emerging, up to two thirds is Developing.
function levelFor(score: number, max: number): ReadinessLevel {
  if (score <= max / 3) return "emerging";
  if (score <= (max * 2) / 3) return "developing";
  return "institutional";
}

export default function SelfAssessment() {
  const { locale, dict } = useLocale();
  const copy = dict.extra.assessment;
  const total = copy.questions.length;
  const max = total * 2;

  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [showResult, setShowResult] = useState(false);

  const answered = answers.filter((a) => a !== null).length;
  const complete = answered === total;
  const score = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
  const level = levelFor(score, max);
  const result = copy.levels[level];
  const suggested = dict.extra.packages.items.find((p) => p.id === result.packageId);

  const restart = () => {
    setAnswers(Array(total).fill(null));
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (showResult && complete) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl bg-navy-900 p-8 text-white sm:p-12" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">{copy.resultEyebrow}</p>
        <h2 className="mt-4 text-4xl font-semibold uppercase tracking-tight sm:text-5xl">{result.title}</h2>
        <p className="mt-3 text-sm text-white/60">
          {copy.scoreLabel.replace("{score}", String(score)).replace("{max}", String(max))}
        </p>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
          <div className="bg-brand-gradient h-full rounded-full" style={{ width: `${(score / max) * 100}%` }} />
        </div>
        <p className="mt-8 text-lg leading-relaxed text-white/80">{result.text}</p>

        {suggested && (
          <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{copy.suggestedPackage}</p>
            <p className="mt-2 text-xl font-semibold">{suggested.name}</p>
            <p className="mt-1 text-white/65">
              {suggested.contract} · {suggested.tagline}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink
            href={localePath(locale, `/contact?request=consultation&service=${result.packageId}`)}
            arrow
          >
            {copy.bookCta}
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/packages")} variant="light">
            {copy.packagesCta}
          </ButtonLink>
          <button type="button" onClick={restart} className="text-sm font-semibold text-white/70 hover:text-white">
            {copy.restart}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="mx-auto max-w-3xl"
      onSubmit={(e) => {
        e.preventDefault();
        if (complete) {
          setShowResult(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    >
      <p className="text-lg leading-relaxed text-muted">{copy.intro}</p>

      <div className="sticky top-4 z-10 mt-8 rounded-full bg-white/90 p-1.5 shadow-sm backdrop-blur">
        <div className="relative h-2 overflow-hidden rounded-full bg-ink/10">
          <div
            className="bg-brand-gradient absolute inset-y-0 start-0 rounded-full transition-[width] duration-300"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">
        {copy.progress.replace("{answered}", String(answered)).replace("{total}", String(total))}
      </p>

      <ol className="mt-10 space-y-6">
        {copy.questions.map((question, index) => (
          <li key={question.text}>
            <fieldset className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              <legend className="sr-only">{question.text}</legend>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                {String(index + 1).padStart(2, "0")} · {question.area}
              </p>
              <p className="mt-3 text-lg font-medium leading-snug" aria-hidden>
                {question.text}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {copy.options.map((option) => {
                  const checked = answers[index] === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        checked ? "border-brand bg-brand/5 text-brand" : "border-ink/15 hover:border-ink/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q${index}`}
                        value={option.value}
                        checked={checked}
                        onChange={() =>
                          setAnswers((prev) => prev.map((a, i) => (i === index ? option.value : a)))
                        }
                        className="accent-brand"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col items-start gap-4">
        <button
          type="submit"
          disabled={!complete}
          className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copy.seeResult}
        </button>
        {!complete && <p className="text-sm text-muted">{copy.answerAll}</p>}
        <p className="text-xs text-muted">{copy.privacyNote}</p>
      </div>
    </form>
  );
}
