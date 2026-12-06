// Central site settings and navigation.
// Contact details and social links are placeholders: replace before launch.

export const site = {
  name: "Zawaya",
  legalName: "Zawaya Management Consulting",
  tagline: "From Emotion to Institution.",
  description:
    "Zawaya is a specialized Saudi management consultancy helping family businesses transition into professionally governed institutions while preserving their values and legacy.",
  email: "info@zawaya.com", // TODO: replace with real address
  phone: "+966 00 000 0000", // TODO: replace with real number
  phoneHref: "+966000000000",
  location: "Riyadh, Kingdom of Saudi Arabia", // TODO: confirm city / full address
  social: [
    { label: "LinkedIn", href: "#" }, // TODO
    { label: "X", href: "#" }, // TODO
    { label: "Instagram", href: "#" }, // TODO
  ],
};

export const consultationHref = "/contact?request=consultation";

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
      { label: "Leadership", href: "/about#leadership" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Family Business Governance", href: "/services/family-business-governance" },
      { label: "Strategic Development", href: "/services/strategic-development" },
      { label: "Restructuring & Organization", href: "/services/restructuring-organization" },
      { label: "HR Consulting", href: "/services/hr-consulting" },
      { label: "Digital Transformation", href: "/services/digital-transformation" },
      { label: "Operations Management", href: "/services/operations-management" },
    ],
  },
  {
    title: "Programs",
    links: [{ label: "Future Leadership", href: "/future-leadership" }],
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
