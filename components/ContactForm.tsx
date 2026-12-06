"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/lib/services";

type RequestType = "enquiry" | "consultation";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

const labelClass = "mb-2 block text-sm font-semibold text-ink";

export default function ContactForm({ defaultRequest = "enquiry" }: { defaultRequest?: RequestType }) {
  const [requestType, setRequestType] = useState<RequestType>(defaultRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10) nextErrors.message = "Please share a few words about your enquiry.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // TODO: connect to a backend (email service, CRM or API route) before launch.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-ink/10 bg-white p-10 shadow-sm">
        <CheckCircle2 className="size-12 text-brand" strokeWidth={1.5} aria-hidden />
        <h3 className="text-2xl font-semibold uppercase tracking-tight">Thank you for reaching out</h3>
        <p className="text-muted">
          {requestType === "consultation"
            ? "We have received your request for an initial consultation. A member of our team will contact you to confirm a time."
            : "We have received your enquiry. A member of our team will respond shortly."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10">
      <fieldset>
        <legend className={labelClass}>What would you like to do?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "enquiry", label: "General enquiry" },
              { value: "consultation", label: "Book an initial consultation" },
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
            Full name <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company or family office
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelClass}>
            Service of interest
          </label>
          <select id="service" name="service" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Message <span className="text-brand">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={inputClass}
            placeholder="Tell us a little about your business, your situation and what you hope to achieve."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="mt-2 text-sm text-red-600">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-muted">
          Your information is handled confidentially and used only to respond to your request. See our{" "}
          <Link href="/privacy-policy" className="font-semibold text-ink underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
        >
          {requestType === "consultation" ? "Request consultation" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
