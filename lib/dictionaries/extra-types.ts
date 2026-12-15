// Copy for the pages and features added from Zawaya's "Website Required Scope" (December 2026):
// Packages, Self-Assessment, readiness quadrant, credentials, WhatsApp, Terms and Cookie pages.

export const packageIds = ["package-silver", "package-gold", "package-platinum", "package-nextgen"] as const;
export type PackageId = (typeof packageIds)[number];

export const readinessLevels = ["emerging", "developing", "institutional"] as const;
export type ReadinessLevel = (typeof readinessLevels)[number];

type Meta = { title: string; description: string };

export type LegalPageCopy = {
  meta: Meta;
  hero: { title: string; description: string; cta: string };
  updated: string;
  sections: { title: string; body: string[] }[];
};

export type ExtraCopy = {
  nav: {
    packages: string;
    selfAssessment: string;
    bookConsultation: string;
  };
  whatsapp: {
    label: string;
    /** Pre-filled message when the chat opens. */
    message: string;
  };
  footer: {
    packages: string;
    selfAssessment: string;
    terms: string;
    cookies: string;
    /** Label for the Insights link in the Resources column (must differ from "Articles"). */
    insightsHub: string;
  };
  packages: {
    meta: Meta;
    hero: { title: string; description: string };
    intro: { eyebrow: string; title: string; description: string };
    items: {
      id: PackageId;
      name: string;
      contract: string;
      tagline: string;
      points: string[];
    }[];
    requestProposal: string;
    noPrices: string;
    startSmall: { eyebrow: string; title: string; description: string; cta: string };
    outcomes: { eyebrow: string; title: string; items: string[] };
  };
  assessment: {
    meta: Meta;
    hero: { title: string; description: string };
    intro: string;
    /** `{answered}` and `{total}` are replaced. */
    progress: string;
    options: { value: 0 | 1 | 2; label: string }[];
    questions: { area: string; text: string }[];
    seeResult: string;
    answerAll: string;
    restart: string;
    resultEyebrow: string;
    /** `{score}` and `{max}` are replaced. */
    scoreLabel: string;
    levels: Record<ReadinessLevel, { title: string; text: string; packageId: PackageId }>;
    suggestedPackage: string;
    bookCta: string;
    packagesCta: string;
    privacyNote: string;
    homeCta: string;
  };
  readiness: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
    note: string;
  };
  credentials: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  form: {
    servicesGroup: string;
    packagesGroup: string;
    fourthGeneration: string;
    selectSector: string;
    sectors: string[];
    required: string;
    sending: string;
    sendError: string;
    mailtoNote: string;
    errors: {
      role: string;
      company: string;
      service: string;
      mobile: string;
    };
  };
  terms: LegalPageCopy;
  cookies: LegalPageCopy;
};
