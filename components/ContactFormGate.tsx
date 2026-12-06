"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/ContactForm";

function ContactFormFromQuery() {
  const searchParams = useSearchParams();
  const defaultRequest = searchParams.get("request") === "consultation" ? "consultation" : "enquiry";
  return <ContactForm key={defaultRequest} defaultRequest={defaultRequest} />;
}

export default function ContactFormGate() {
  return (
    <Suspense fallback={<ContactForm defaultRequest="enquiry" />}>
      <ContactFormFromQuery />
    </Suspense>
  );
}
