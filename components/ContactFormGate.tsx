"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/ContactForm";

function ContactFormFromQuery() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  // A pre-selected service or package (from a service or package page) means a consultation request.
  const defaultRequest = searchParams.get("request") === "consultation" || service ? "consultation" : "enquiry";
  return (
    <ContactForm key={`${defaultRequest}-${service}`} defaultRequest={defaultRequest} defaultService={service} />
  );
}

export default function ContactFormGate() {
  return (
    <Suspense fallback={<ContactForm defaultRequest="enquiry" />}>
      <ContactFormFromQuery />
    </Suspense>
  );
}
