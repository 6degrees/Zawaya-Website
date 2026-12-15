import type { ExtraCopy } from "./extra-types";

export const extra: ExtraCopy = {
  nav: {
    packages: "Packages",
    selfAssessment: "Self-assessment",
    bookConsultation: "Book a consultation",
  },
  whatsapp: {
    label: "Chat with Zawaya on WhatsApp",
    message: "Hello Zawaya, I would like to learn more about your services.",
  },
  footer: {
    packages: "Packages",
    selfAssessment: "Self-assessment",
    terms: "Terms of Use",
    cookies: "Cookie Policy",
    insightsHub: "Insights",
  },
  packages: {
    meta: {
      title: "Packages",
      description:
        "Flexible engagement packages, from monthly advisory to end-to-end governance projects and next-generation programs.",
    },
    hero: {
      title: "Packages",
      description:
        "Flexible engagement models, from ongoing strategic guidance to complete transformation projects, designed for every stage of growth.",
    },
    intro: {
      eyebrow: "Engagement packages",
      title: "Choose the depth of partnership that fits your stage",
      description:
        "Every package focuses on strategic value, lasting results and stronger executive capability. Tell us where you are, and we will propose the right scope.",
    },
    items: [
      {
        id: "package-silver",
        name: "Silver Advisory",
        contract: "Monthly subscription",
        tagline: "Strategic guidance",
        points: [
          "Regular advisory sessions with management",
          "Discussion of strategic and operational challenges",
          "Recommendations and executive decision support",
          "Review of key plans and initiatives",
        ],
      },
      {
        id: "package-gold",
        name: "Gold Strategic Partnership",
        contract: "Annual contract",
        tagline: "Strategic partnership",
        points: [
          "Regular strategic meetings and strategy reviews",
          "Support for implementing initiatives",
          "Strategic reports and recommendations",
          "Serving as advisor to management or the board",
        ],
      },
      {
        id: "package-platinum",
        name: "Platinum Consulting",
        contract: "Project contract",
        tagline: "Institutional transformation",
        points: [
          "End-to-end corporate governance projects",
          "Strategy development and organizational restructuring",
          "Business model development, policies and procedures",
          "Full implementation follow-through",
        ],
      },
      {
        id: "package-nextgen",
        name: "Next-Gen Programs",
        contract: "Program contract",
        tagline: "Preparing the next generation",
        points: [
          "Advanced leadership training",
          "Strategic thinking",
          "Executive mentoring",
          "Individual assessment and development plans",
        ],
      },
    ],
    requestProposal: "Request a proposal",
    noPrices: "Every package is scoped to your needs. Request a proposal and we will respond with a tailored offer.",
    startSmall: {
      eyebrow: "Start with a small step",
      title: "Experience the value before committing",
      description:
        "Short workshops and pilot projects let you experience the value before committing to a full program. They suit families, institutions, semi-government entities and universities alike.",
      cta: "Ask about a workshop or pilot",
    },
    outcomes: {
      eyebrow: "Core governance outcomes",
      title: "What families walk away with",
      items: [
        "Family Constitution",
        "Family Council",
        "An Aware Next Generation",
        "Family Decision-Making Policies",
        "Dispute Resolution Mechanism",
        "A Future-Ready Generation",
      ],
    },
  },
  assessment: {
    meta: {
      title: "Family business self-assessment",
      description: "How ready is your family business? Twelve questions, under five minutes, with a suggested next step.",
    },
    hero: {
      title: "How ready is your family business?",
      description:
        "Twelve short questions on governance, ownership and succession. It takes under five minutes and gives you a readiness level with a suggested next step.",
    },
    intro: "For each statement, choose the answer that best describes your family business today.",
    progress: "{answered} of {total} answered",
    options: [
      { value: 0, label: "Not in place" },
      { value: 1, label: "Partly in place" },
      { value: 2, label: "Fully in place" },
    ],
    questions: [
      { area: "Ownership and management", text: "The roles of owners and the roles of management are clearly separated." },
      { area: "Ownership and management", text: "Family members who work in the business are appointed and rewarded on clear, agreed criteria." },
      { area: "Family constitution", text: "We have a written family constitution that the family has agreed on." },
      { area: "Family constitution", text: "Family members know what the constitution says, and it is reviewed periodically." },
      { area: "Family council", text: "A family council meets regularly to handle family matters away from the business." },
      { area: "Board effectiveness", text: "A board with defined responsibilities oversees management, including at least one independent member." },
      { area: "Board effectiveness", text: "Board meetings follow an agenda, and decisions are recorded and followed up." },
      { area: "Decision-making", text: "There are written rules on who decides what, and how decisions are made." },
      { area: "Succession planning", text: "We have a written succession plan for key leadership roles." },
      { area: "Next-generation readiness", text: "Next-generation members have individual development plans and real responsibilities." },
      { area: "Next-generation readiness", text: "The next generation understands its rights and duties as future owners." },
      { area: "Managing disputes", text: "There is an agreed mechanism to resolve family disputes before they reach the business." },
    ],
    seeResult: "See my result",
    answerAll: "Answer all questions to see your result.",
    restart: "Start again",
    resultEyebrow: "Your readiness level",
    scoreLabel: "Score: {score} of {max}",
    levels: {
      emerging: {
        title: "Emerging",
        text: "Decisions still rest largely on personal relationships. Building the governance foundations now, such as a family constitution and clear decision rules, protects the business before the next transition.",
        packageId: "package-platinum",
      },
      developing: {
        title: "Developing",
        text: "Important foundations are in place, but some are informal or incomplete. A structured partnership can close the gaps and turn good intentions into working institutions.",
        packageId: "package-gold",
      },
      institutional: {
        title: "Institutional",
        text: "Your family business has strong governance foundations. Regular advisory support helps keep them effective as the family and the business grow.",
        packageId: "package-silver",
      },
    },
    suggestedPackage: "Suggested package",
    bookCta: "Book a consultation",
    packagesCta: "Compare packages",
    privacyNote: "Your answers stay in your browser. Nothing is sent to Zawaya unless you contact us.",
    homeCta: "Take the self-assessment",
  },
  readiness: {
    eyebrow: "Readiness",
    title: "Where does each next-generation member stand?",
    items: [
      { title: "Enthusiastic, not yet ready", text: "Structured development, mentoring and stretch roles before succession." },
      { title: "Ready leader", text: "A formal succession path with clear stages and governance oversight." },
      { title: "Aware owner", text: "Prepared to be a responsible owner or a member of the family council." },
      { title: "Hesitant talent", text: "We explore their motivation and propose roles on the board, the family council or in specialized leadership." },
    ],
    note: "Not every family member has to manage, but every owner must be ready for responsible ownership.",
  },
  credentials: {
    eyebrow: "Credentials and affiliations",
    title: "Trusted by institutions that shape family business thinking",
    items: [
      "Knowledge partner, Arabic edition of the KPMG Middle East Family Business Report 2026",
      "Guest lecture to IE University MBA students",
      "Member of a university Audit and Risk Committee",
    ],
  },
  form: {
    servicesGroup: "Services",
    packagesGroup: "Packages",
    fourthGeneration: "Fourth generation or later",
    selectSector: "Select a sector",
    sectors: [
      "Trading and distribution",
      "Real estate and construction",
      "Industry and manufacturing",
      "Retail",
      "Hospitality and food",
      "Healthcare",
      "Investment and holding",
      "Education",
      "Professional services",
      "Other",
    ],
    required: "Required",
    sending: "Sending…",
    sendError: "We could not send your request. Please try again, or email us directly.",
    mailtoNote: "Your email app has opened with your request. Please press send to complete it.",
    errors: {
      role: "Please enter your job title or role.",
      company: "Please enter your company name.",
      service: "Please choose a service or package.",
      mobile: "Please enter a valid mobile number.",
    },
  },
  terms: {
    meta: { title: "Terms of Use", description: "The terms that apply when you use the Zawaya Advisory website." },
    hero: {
      title: "Terms of Use",
      description: "Please read these terms before using our website.",
      cta: "Contact us",
    },
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. About these terms",
        body: [
          "This website is operated by Zawaya Governance Company (“Zawaya”, “we”), Al Khobar, Kingdom of Saudi Arabia, Unified National Number 7054523985. By using the website you agree to these terms.",
        ],
      },
      {
        title: "2. Information on this website",
        body: [
          "The content on this website is for general information only. It is not professional, legal or financial advice for your specific situation. Please contact us for advice tailored to your family business.",
          "We work to keep the content accurate and up to date, but we do not guarantee that it is complete or free of errors.",
        ],
      },
      {
        title: "3. Self-assessment",
        body: [
          "The family business self-assessment gives an indicative readiness level only. It is not a formal diagnosis, and its result does not create an advisory relationship.",
        ],
      },
      {
        title: "4. Intellectual property",
        body: [
          "The text, design, logos, images and other material on this website belong to Zawaya or its licensors. You may view and share pages for personal, non-commercial use. Any other use requires our written permission.",
        ],
      },
      {
        title: "5. Links to other websites",
        body: ["We are not responsible for the content or privacy practices of websites we link to."],
      },
      {
        title: "6. Liability",
        body: [
          "To the extent permitted by law, Zawaya is not liable for any loss arising from the use of this website or reliance on its content.",
        ],
      },
      {
        title: "7. Governing law",
        body: [
          "These terms are governed by the laws of the Kingdom of Saudi Arabia. We may update these terms from time to time; the date above shows the latest version.",
        ],
      },
    ],
  },
  cookies: {
    meta: { title: "Cookie Policy", description: "How the Zawaya Advisory website uses cookies and similar technologies." },
    hero: {
      title: "Cookie Policy",
      description: "What we store in your browser, and why.",
      cta: "Contact us",
    },
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. What cookies are",
        body: [
          "Cookies and similar technologies, such as browser storage, are small pieces of data a website saves on your device.",
        ],
      },
      {
        title: "2. What we use",
        body: [
          "Today the website uses only strictly necessary storage: a session setting that remembers you have already seen the opening animation. It is deleted when you close your browser and contains no personal information.",
          "We do not currently use advertising or analytics cookies.",
        ],
      },
      {
        title: "3. Changes",
        body: [
          "If we add analytics or other optional cookies, we will update this policy and ask for your consent before setting them, in line with the Personal Data Protection Law.",
        ],
      },
      {
        title: "4. Contact",
        body: ["For questions about this policy, please contact us through the contact page."],
      },
    ],
  },
};
