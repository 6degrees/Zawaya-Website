// Central site settings and navigation.
// Contact details and social links are placeholders until Zawaya provides them.

export const site = {
  name: "Zawaya Advisory",
  legalName: "Zawaya Governance Company",
  tagline: "From Emotion to Institution",
  description:
    "We guide family businesses through their transition to institutional management, while preserving the family's values and legacy.",
  email: "info@zawaya.com", // TODO: replace with real address
  phone: "+966 00 000 0000", // TODO: replace with real number
  phoneHref: "+966000000000",
  // WhatsApp business number, digits only with country code (e.g. 9665XXXXXXXX). TODO: replace.
  whatsapp: "966000000000",
  location: "Al Khobar, Kingdom of Saudi Arabia",
  unifiedNationalNumber: "7054523985",
  focus: "Family Business Governance · Next-Generation Leadership Preparation",
  social: [
    { label: "LinkedIn", href: "#" }, // TODO
    { label: "X", href: "#" }, // TODO
    { label: "Instagram", href: "#" }, // TODO
  ],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Future Leadership", href: "/future-leadership" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/about#approach" },
      { label: "Why Zawaya", href: "/about#why-zawaya" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Family Business Governance", href: "/services/family-business-governance" },
      { label: "Next-Generation Training", href: "/services/next-generation-training" },
      { label: "HR Consulting", href: "/services/hr-consulting" },
      { label: "Strategic Development", href: "/services/strategic-development" },
      { label: "Change Management & Digital Transformation", href: "/services/digital-transformation" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Future Leadership", href: "/future-leadership" },
      { label: "Packages", href: "/packages" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Articles", href: "/insights#articles" },
      { label: "Reports", href: "/insights#reports" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: site.email, href: `mailto:${site.email}` },
      { label: site.phone, href: `tel:${site.phoneHref}` },
      { label: site.location, href: "/contact#location" },
    ],
  },
];
