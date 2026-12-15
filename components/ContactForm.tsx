"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { mergeService } from "@/lib/localize";
import { localePath } from "@/lib/i18n";
import { consultingServices } from "@/lib/services";
import { site } from "@/lib/site";

type RequestType = "enquiry" | "consultation";

type Field = "name" | "role" | "company" | "service" | "email" | "mobile" | "consent";
type Errors = Partial<Record<Field, string>>;

// Where submissions are sent: a form service URL (e.g. Formspree or Web3Forms) that accepts a JSON POST
// and forwards it to Zawaya's inbox. Without it, the form opens the visitor's email app instead,
// so no request is ever silently lost.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

const labelClass = "mb-2 block text-sm font-semibold text-ink";

function RequiredMark() {
  return (
    <span className="text-brand" aria-hidden>
      {" "}*
    </span>
  );
}

function Labelled({ id, label, isRequired, children }: { id: string; label: string; isRequired?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {isRequired && <RequiredMark />}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm({
  defaultRequest = "enquiry",
  defaultService = "",
}: {
  defaultRequest?: RequestType;
  defaultService?: string;
}) {
  const { locale, dict } = useLocale();
  const copy = dict.contactForm;
  const extra = dict.extra.form;
  const [requestType, setRequestType] = useState<RequestType>(defaultRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");

  const serviceOptions = consultingServices.map((s) => mergeService(s, dict));
  const packageOptions = dict.extra.packages.items;
  const validServices = new Set<string>([
    ...serviceOptions.map((s) => s.slug),
    ...packageOptions.map((p) => p.id),
    "not-sure",
  ]);
  const initialService = validServices.has(defaultService) ? defaultService : "";

  const optionLabel = (value: string) =>
    serviceOptions.find((s) => s.slug === value)?.title ??
    packageOptions.find((p) => p.id === value)?.name ??
    (value === "not-sure" ? copy.notSure : value);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (key: string) => String(form.get(key) ?? "").trim();

    // Spam trap: real visitors never see or fill this field.
    if (get("website")) return;

    const mobileDigits = get("mobile").replace(/[\s-]/g, "").replace(/^0/, "");

    const nextErrors: Errors = {};
    if (!get("name")) nextErrors.name = copy.errors.name;
    if (!get("role")) nextErrors.role = extra.errors.role;
    if (!get("company")) nextErrors.company = extra.errors.company;
    if (!get("service")) nextErrors.service = extra.errors.service;
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) nextErrors.email = copy.errors.email;
    if (!/^\d{8,12}$/.test(mobileDigits)) nextErrors.mobile = extra.errors.mobile;
    if (!form.get("consent")) nextErrors.consent = copy.errors.consent;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      requestType,
      name: get("name"),
      role: get("role"),
      company: get("company"),
      sector: get("sector"),
      generation: get("generation"),
      service: optionLabel(get("service")),
      message: get("message"),
      email: get("email"),
      mobile: `+966${mobileDigits}`,
      contactMethod: get("contactMethod"),
      language: get("language"),
      pageLanguage: locale,
      _replyto: get("email"),
      _subject: `${requestType === "consultation" ? copy.consultation : copy.enquiry} · ${get("name")} · ${get("company")}`,
    };

    if (!FORM_ENDPOINT) {
      const body = Object.entries(payload)
        .filter(([key, value]) => value && !key.startsWith("_"))
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");
      window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`);
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-ink/10 bg-white p-10 shadow-sm">
        <CheckCircle2 className="size-12 text-brand" strokeWidth={1.5} aria-hidden />
        <h3 className="text-2xl font-semibold uppercase tracking-tight">{copy.thankYouTitle}</h3>
        <p className="text-muted">{status === "mailto" ? extra.mailtoNote : copy.thankYouBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  const required = <RequiredMark />;

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-red-600">
        {errors[field]}
      </p>
    ) : null;

  const invalid = (field: Field) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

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
        <Labelled id="name" label={copy.fullName} isRequired>
          <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} {...invalid("name")} />
          {fieldError("name")}
        </Labelled>
        <Labelled id="role" label={copy.role} isRequired>
          <input id="role" name="role" type="text" autoComplete="organization-title" required className={inputClass} {...invalid("role")} />
          {fieldError("role")}
        </Labelled>
        <Labelled id="company" label={copy.company} isRequired>
          <input id="company" name="company" type="text" autoComplete="organization" required className={inputClass} {...invalid("company")} />
          {fieldError("company")}
        </Labelled>
        <Labelled id="sector" label={copy.sector}>
          <select id="sector" name="sector" defaultValue="" className={inputClass}>
            <option value="">{extra.selectSector}</option>
            {extra.sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
        </Labelled>
        <Labelled id="generation" label={copy.generation}>
          <select id="generation" name="generation" defaultValue="" className={inputClass}>
            <option value="">{copy.selectGeneration}</option>
            <option value="first">{copy.generations.founder}</option>
            <option value="second">{copy.generations.second}</option>
            <option value="third">{copy.generations.third}</option>
            <option value="fourth-plus">{extra.fourthGeneration}</option>
          </select>
        </Labelled>
        <Labelled id="service" label={copy.service} isRequired>
          <select id="service" name="service" defaultValue={initialService} required className={inputClass} {...invalid("service")}>
            <option value="" disabled>
              {copy.selectService}
            </option>
            <optgroup label={extra.servicesGroup}>
              {serviceOptions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label={extra.packagesGroup}>
              {packageOptions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </optgroup>
            <option value="not-sure">{copy.notSure}</option>
          </select>
          {fieldError("service")}
        </Labelled>
        <Labelled id="email" label={copy.email} isRequired>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...invalid("email")} />
          {fieldError("email")}
        </Labelled>
        <Labelled id="mobile" label={copy.mobile} isRequired>
          <div dir="ltr" className="flex gap-2">
            <span className="inline-flex shrink-0 items-center rounded-xl border border-ink/15 bg-paper px-3 text-sm text-ink/70">
              +966
            </span>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="5X XXX XXXX"
              required
              className={inputClass}
              {...invalid("mobile")}
            />
          </div>
          {fieldError("mobile")}
        </Labelled>
        <Labelled id="contactMethod" label={copy.contactMethod} isRequired>
          <select id="contactMethod" name="contactMethod" defaultValue="phone" required className={inputClass}>
            <option value="phone">{copy.methods.phone}</option>
            <option value="whatsapp">{copy.methods.whatsapp}</option>
            <option value="email">{copy.methods.email}</option>
          </select>
        </Labelled>
        <Labelled id="language" label={copy.language} isRequired>
          <select id="language" name="language" defaultValue={locale} required className={inputClass}>
            <option value="ar">{copy.languages.ar}</option>
            <option value="en">{copy.languages.en}</option>
          </select>
        </Labelled>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            {copy.message}
          </label>
          <textarea id="message" name="message" rows={5} className={inputClass} placeholder={copy.messagePlaceholder} />
        </div>
      </div>

      {/* Spam trap, hidden from people and screen readers */}
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-8 flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name="consent" className="mt-1 accent-brand" {...invalid("consent")} />
        <span>
          {copy.consentBefore}{" "}
          <Link href={localePath(locale, "/privacy-policy")} className="font-semibold underline underline-offset-2">
            {dict.common.privacyPolicy}
          </Link>
          {copy.consentAfter}
          {required}
        </span>
      </label>
      {fieldError("consent")}

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {extra.sendError}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-muted">{copy.confidentiality}</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900 disabled:opacity-60"
        >
          {status === "sending"
            ? extra.sending
            : requestType === "consultation"
              ? copy.submitConsultation
              : copy.submitEnquiry}
        </button>
      </div>
    </form>
  );
}
