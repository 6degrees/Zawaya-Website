import type { Block } from "@/lib/insights";
import type { ExtraCopy } from "./extra-types";

/** Slugs in `lib/services.ts`. Kept in sync so every service has copy. */
export const serviceSlugs = [
  "family-business-governance",
  "next-generation-training",
  "hr-consulting",
  "strategic-development",
  "digital-transformation",
  "engagement-models",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

/** Slugs in `lib/insights.ts`. Kept in sync so every article has copy. */
export const articleSlugs = [
  "why-every-family-business-needs-a-family-constitution",
  "from-founder-to-board-decision-rights-that-last",
  "preparing-the-next-generation-before-they-need-to-lead",
  "digital-transformation-starts-with-operating-discipline",
  "strategy-is-a-family-conversation-too",
] as const;

export type ArticleSlug = (typeof articleSlugs)[number];

export type TitledText = {
  title: string;
  text: string;
};

export type MetaCopy = {
  title: string;
  description: string;
};

export type ServiceCopy = {
  title: string;
  summary: string;
  eyebrow: string;
  intro: string;
  challenges: string[];
  offer: TitledText[];
  process: TitledText[];
  outcomes: string[];
};

export type ArticleCopy = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  body: Block[];
};

export type ReportCopy = {
  title: string;
  description: string;
  category: string;
};

export type Dictionary = {
  common: {
    skipToContent: string;
    bookConsultation: string;
    talkToUs: string;
    sendEnquiry: string;
    contact: string;
    contactUs: string;
    viewAll: string;
    viewAllServices: string;
    learnMore: string;
    learnMoreAbout: string;
    privacyPolicy: string;
    readMore: string;
    read: string;
    readArticle: string;
    exploreProgram: string;
    backToInsights: string;
    backToHome: string;
    viewServices: string;
    requestConsultation: string;
    requestAConsultation: string;
    allInsights: string;
    browseArticles: string;
    takeSelfAssessment: string;
    featured: string;
    email: string;
    phone: string;
    location: string;
    breadcrumb: string;
    /** `{name} home` — logo accessible name. */
    logoHome: string;
  };
  site: {
    name: string;
    legalName: string;
    tagline: string;
    description: string;
    focus: string;
    location: string;
    /** Short label used beside the unified national number. */
    unifiedNationalLabel: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    futureLeadership: string;
    insights: string;
    contact: string;
    main: string;
    mobile: string;
    coreServices: string;
    allServices: string;
    viewAllServices: string;
    openMenu: string;
    closeMenu: string;
    toggleServices: string;
    servicesFeatured: string;
  };
  footer: {
    company: string;
    services: string;
    programs: string;
    resources: string;
    contact: string;
    links: {
      about: string;
      approach: string;
      whyZawaya: string;
      familyBusinessGovernance: string;
      nextGenerationTraining: string;
      hrConsulting: string;
      strategicDevelopment: string;
      digitalTransformation: string;
      futureLeadership: string;
      engagementPackages: string;
      insights: string;
      articles: string;
      reports: string;
    };
    copyright: {
      unifiedNational: string;
    };
    social: {
      linkedin: string;
      x: string;
      instagram: string;
    };
  };
  home: {
    meta: MetaCopy;
    hero: {
      line1: string;
      line2: string;
      primaryCta: string;
      secondaryCta: string;
    };
    stats: {
      eyebrow: string;
      title: string;
      description: string;
      items: {
        label: string;
        value: string;
        text: string;
        source?: string;
      }[];
      footnote: string;
    };
    about: {
      eyebrow: string;
      title: string;
      description: string;
      body: string;
      captions: {
        governance: string;
        strategy: string;
        heritage: string;
      };
      learnMore: string;
    };
    challenges: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
    };
    selfAssessment: {
      eyebrow: string;
      title: string;
      description: string;
    };
    services: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: string;
    };
    futureLeadership: {
      eyebrow: string;
      title: string;
      description: string;
      caption: string;
      explore: string;
    };
    whyZawaya: {
      eyebrow: string;
      title: string;
    };
    howWeWork: {
      eyebrow: string;
      title: string;
    };
    insights: {
      eyebrow: string;
      title: string;
      description: string;
      all: string;
    };
    cta: {
      title: string;
      description: string;
    };
  };
  about: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
    };
    founder: {
      eyebrow: string;
      title: string;
      quote: string;
      name: string;
      role: string;
    };
    introduction: {
      eyebrow: string;
      title: string;
      lead: string;
      seenLabel: string;
      seen: string;
      balanceLabel: string;
      balance: string;
      foundedLabel: string;
      founded: string;
    };
    vision: {
      label: string;
      text: string;
    };
    mission: {
      label: string;
      text: string;
    };
    values: {
      eyebrow: string;
      title: string;
      items: TitledText[];
    };
    why: {
      eyebrow: string;
      title: string;
      items: TitledText[];
    };
    approach: {
      eyebrow: string;
      title: string;
      description: string;
      steps: { step: string; title: string; text: string }[];
    };
    whoWeServe: {
      eyebrow: string;
      title: string;
      items: string[];
    };
  };
  servicesPage: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
    };
    overview: {
      eyebrow: string;
      title: string;
      description: string;
    };
    flagship: {
      eyebrow: string;
      cta: string;
    };
    engagement: {
      eyebrow: string;
      title: string;
      compare: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      description: string;
      contact: string;
      items: { q: string; a: string }[];
    };
    detail: {
      challengesEyebrow: string;
      challengesTitle: string;
      offerEyebrow: string;
      /** `{title}` is the localized service title. */
      offerTitle: string;
      processEyebrow: string;
      processTitle: string;
      outcomesEyebrow: string;
      outcomesTitle: string;
      relatedEyebrow: string;
      relatedTitle: string;
      /** `{title}` is the localized service title. */
      ctaTitle: string;
      ctaDescription: string;
    };
    cta: {
      title: string;
      description: string;
    };
  };
  futureLeadership: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
    };
    why: {
      eyebrow: string;
      title: string;
      items: TitledText[];
    };
    overview: {
      eyebrow: string;
      title: string;
      body: string;
      audienceTitle: string;
      audience: string[];
    };
    stages: {
      eyebrow: string;
      title: string;
    };
    tracks: {
      eyebrow: string;
      title: string;
      items: TitledText[];
    };
    formats: {
      eyebrow: string;
      title: string;
      items: TitledText[];
    };
    supporting: {
      eyebrow: string;
      title: string;
      items: string[];
      cta: string;
      visualLabel: string;
    };
    workshops: {
      eyebrow: string;
      title: string;
      description: string;
      items: string[];
    };
    cta: {
      title: string;
      description: string;
    };
  };
  insights: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
      cta: string;
    };
    featuredLabel: string;
    topicsLabel: string;
    latest: {
      eyebrow: string;
      title: string;
    };
    reports: {
      eyebrow: string;
      title: string;
      description: string;
      request: string;
    };
    article: {
      applyTitle: string;
      applyCta: string;
      relatedEyebrow: string;
      relatedTitle: string;
    };
  };
  contact: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
      cta: string;
    };
    detailsTitle: string;
    detailsBody: string;
    email: string;
    phone: string;
    location: string;
    /** `{location}` is the localized office location. */
    officeLabel: string;
    nextTitle: string;
    nextSteps: TitledText[];
  };
  contactForm: {
    title: string;
    requestLegend: string;
    enquiry: string;
    consultation: string;
    fullName: string;
    role: string;
    company: string;
    sector: string;
    generation: string;
    selectGeneration: string;
    generations: {
      founder: string;
      second: string;
      third: string;
      other: string;
    };
    service: string;
    selectService: string;
    notSure: string;
    email: string;
    mobile: string;
    contactMethod: string;
    methods: {
      email: string;
      phone: string;
      whatsapp: string;
    };
    language: string;
    languages: {
      en: string;
      ar: string;
    };
    message: string;
    messagePlaceholder: string;
    consentBefore: string;
    consentAfter: string;
    confidentiality: string;
    submitEnquiry: string;
    submitConsultation: string;
    thankYouTitle: string;
    thankYouBody: string;
    sendAnother: string;
    errors: {
      name: string;
      email: string;
      message: string;
      consent: string;
    };
  };
  privacy: {
    meta: MetaCopy;
    hero: {
      title: string;
      description: string;
      cta: string;
    };
    updated: string;
    sections: { title: string; body: string[] }[];
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    home: string;
    services: string;
  };
  /** Four carousel challenges: title and supporting line. */
  challenges: TitledText[];
  familyQuotes: { quote: string; behind: string }[];
  principles: TitledText[];
  stages: TitledText[];
  howWeWork: {
    steps: { id: string; title: string; text: string }[];
  };
  ctaBand: {
    title: string;
    description: string;
    bookConsultation: string;
    sendEnquiry: string;
  };
  servicesBySlug: Record<ServiceSlug, ServiceCopy>;
  articlesBySlug: Record<ArticleSlug, ArticleCopy>;
  reports: ReportCopy[];
  categories: string[];
  /** Pages and features added from the Required Scope document. */
  extra: ExtraCopy;
};
