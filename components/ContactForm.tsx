"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { mergeService } from "@/lib/localize";
import { localePath } from "@/lib/i18n";
import { services } from "@/lib/services";

type RequestType = "enquiry" | "consultation";

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

const labelClass = "mb-2 block text-sm font-semibold text-ink";

export default function ContactForm({ defaultRequest = "enquiry" }: { defaultRequest?: RequestType }) {
  const { locale, dict } = useLocale();
  const copy = dict.contactForm;
  const [requestType, setRequestType] = useState<RequestType>(defaultRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = services.map((s) => mergeService(s, dict));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const consent = form.get("consent");

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = copy.errors.name;
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = copy.errors.email;
    if (message.length < 10) nextErrors.message = copy.errors.message;
    if (!consent) nextErrors.consent = copy.errors.consent;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-ink/10 bg-white p-10 shadow-sm">
        <CheckCircle2 className="size-12 text-brand" strokeWidth={1.5} aria-hidden />
        <h3 className="text-2xl font-semibold uppercase tracking-tight">{copy.thankYouTitle}</h3>
        <p className="text-muted">{copy.thankYouBody}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10">
      <h2 className="text-2xl font-semibold uppercase tracking-tight">{copy.title}</h2>

      <fieldset className="mt-8">
        <legend className={labelClass}>{copy.requestLegend}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "enquiry", label: copy.enquiry },
              { value: "consultation", label: copy.consultation },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                requestType === option.value ? "border-brand bg-brand/5 text-brand" : "border-ink/15 hover:border-ink/30"
              }`}
            >
              <input
                type="radio"
                name="requestType"
                value={option.value}
                checked={requestType === option.value}
                onChange={() => setRequestType(option.value)}
                className="accent-brand"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {copy.fullName} <span className="text-brand">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" className={inputClass} aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>
            {copy.role}
          </label>
          <input id="role" name="role" type="text" className={inputClass} />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            {copy.company}
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" className={inputClass} />
        </div>
        <div>
          <label htmlFor="sector" className={labelClass}>
            {copy.sector}
          </label>
          <input id="sector" name="sector" type="text" className={inputClass} />
        </div>
        <div>
          <label htmlFor="generation" className={labelClass}>
            {copy.generation}
          </label>
          <select id="generation" name="generation" defaultValue="" className={inputClass}>
            <option value="" disabled>
              {copy.selectGeneration}
            </option>
            <option value="founder">{copy.generations.founder}</option>
            <option value="second">{copy.generations.second}</option>
            <option value="third">{copy.generations.third}</option>
            <option value="other">{copy.generations.other}</option>
          </select>
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>
            {copy.service}
          </label>
          <select id="service" name="service" defaultValue="" className={inputClass}>
            <option value="" disabled>
              {copy.selectService}
            </option>
            {serviceOptions.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="not-sure">{copy.notSure}</option>
          </select>
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {copy.email} <span className="text-brand">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            {copy.mobile}
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="contactMethod" className={labelClass}>
            {copy.contactMethod}
          </label>
          <select id="contactMethod" name="contactMethod" defaultValue="email" className={inputClass}>
            <option value="email">{copy.methods.email}</option>
            <option value="phone">{copy.methods.phone}</option>
            <option value="whatsapp">{copy.methods.whatsapp}</option>
          </select>
        </div>
        <div>
          <label htmlFor="language" className={labelClass}>
            {copy.language}
          </label>
          <select id="language" name="language" defaultValue="en" className={inputClass}>
            <option value="en">{copy.languages.en}</option>
            <option value="ar">{copy.languages.ar}</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            {copy.message} <span className="text-brand">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={inputClass}
            placeholder={copy.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
        </div>
      </div>

      <label className="mt-8 flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name="consent" className="mt-1 accent-brand" />
        <span>
          {copy.consentBefore}{" "}
          <Link href={localePath(locale, "/privacy-policy")} className="font-semibold underline underline-offset-2">
            {dict.common.privacyPolicy}
          </Link>
          {copy.consentAfter}
        </span>
      </label>
      {errors.consent && <p className="mt-2 text-sm text-red-600">{errors.consent}</p>}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-muted">{copy.confidentiality}</p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
        >
          {requestType === "consultation" ? copy.submitConsultation : copy.submitEnquiry}
        </button>
      </div>
    </form>
  );
}