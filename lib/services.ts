import {
  Compass,
  Cpu,
  GraduationCap,
  Handshake,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  eyebrow: string;
  intro: string;
  icon: LucideIcon;
  image?: string;
  challenges: string[];
  offer: { title: string; text: string }[];
  process: { title: string; text: string }[];
  outcomes: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "family-business-governance",
    title: "Family Business Governance",
    summary:
      "Family constitution, family council design, separation of ownership and management, and decision policies.",
    eyebrow: "Core expertise",
    intro:
      "Governance and next-generation preparation are the core of our expertise. We help families build the rules that define how family, ownership and management work together.",
    icon: Landmark,
    image: "/brand/services/family-business-governance.jpg",
    challenges: [
      "Family disputes that affect the stability of the company.",
      "No governance or rules for decision-making.",
      "Ownership mixed with management.",
      "Failed leadership handover between generations.",
    ],
    offer: [
      {
        title: "Family constitution and governance principles",
        text: "A written charter that captures shared values and the principles that guide the family and the business.",
      },
      {
        title: "Family council design",
        text: "A structured forum that separates family matters from business decisions.",
      },
      {
        title: "Separating ownership from management",
        text: "Clear roles so ownership, employment and management no longer overlap without rules.",
      },
      {
        title: "Decision-making and family dispute policies",
        text: "Agreed processes for decisions and a mechanism for resolving family disputes.",
      },
    ],
    process: [
      { title: "Listen", text: "Conversations with the family, owners and key leaders." },
      { title: "Diagnose", text: "Map governance, roles and decision rights as they really work." },
      { title: "Design", text: "Co-create the constitution, council and policies with the family." },
      { title: "Embed", text: "Stay through implementation until the framework becomes daily practice." },
    ],
    outcomes: [
      "Family Constitution",
      "Family Council",
      "Family Decision-Making Policies",
      "Dispute Resolution Mechanism",
    ],
    related: ["strategic-development", "hr-consulting", "next-generation-training"],
  },
  {
    slug: "next-generation-training",
    title: "Next-Generation Training Programs",
    summary:
      "Leadership, strategic planning, succession, emotional intelligence and communication for future leaders.",
    eyebrow: "Next generation",
    intro:
      "We prepare the next generation for sustainable institutional leadership through structured training, application and mentorship.",
    icon: GraduationCap,
    image: "/brand/future-leadership.jpg",
    challenges: [
      "The next generation is not yet clearly prepared, and the path to leadership is unclear.",
      "Wanting to lead is not the same as being ready to lead.",
      "Family members may take roles without a structured development path.",
      "Succession is left to chance rather than planned over time.",
    ],
    offer: [
      {
        title: "Leadership and institutional management",
        text: "Build the judgement and practices needed to lead an institution, not only a founder-led business.",
      },
      {
        title: "Strategic planning and innovation",
        text: "Develop the ability to set direction, priorities and new ways of creating value.",
      },
      {
        title: "Leadership succession and transition management",
        text: "Prepare potential successors and manage the handover with clarity.",
      },
      {
        title: "Emotional intelligence and communication skills",
        text: "Strengthen self-leadership, communication and the ability to work through family and business tension.",
      },
    ],
    process: [
      { title: "Initial Assessment", text: "One-on-one interviews and personal assessments." },
      { title: "Program Design", text: "Tailored to each family and to each candidate's future role." },
      { title: "Delivery", text: "Training sessions, workshops and one-on-one mentoring." },
      { title: "Evaluation & Follow-up", text: "Measure progress and report results and next steps to the family." },
    ],
    outcomes: [
      "An Aware Next Generation",
      "A Future-Ready Generation",
      "Clearer readiness for leadership or responsible ownership",
      "A structured path before succession",
    ],
    related: ["family-business-governance", "hr-consulting", "strategic-development"],
  },
  {
    slug: "hr-consulting",
    title: "HR Consulting",
    summary: "Organizational structures, job descriptions, talent development and succession planning.",
    eyebrow: "People",
    intro:
      "People systems make governance a lived reality. We help families professionalize structures, roles and the development of talent.",
    icon: Users,
    image: "/brand/services/hr-consulting.jpg",
    challenges: [
      "Family members on the payroll without clear roles.",
      "Overlapping ownership, employment and management roles.",
      "Talent development is informal rather than planned.",
      "Succession for key roles is not structured.",
    ],
    offer: [
      {
        title: "Organizational structures and job descriptions",
        text: "Clear structures, reporting lines and role profiles that match the strategy.",
      },
      {
        title: "Talent development and succession planning",
        text: "Development paths and succession plans for critical roles across family and professional talent.",
      },
    ],
    process: [
      { title: "Understand", text: "Review current roles, structures and people practices." },
      { title: "Design", text: "Shape structures, job descriptions and development paths." },
      { title: "Build", text: "Equip leaders and managers with the tools to apply them." },
      { title: "Sustain", text: "Follow up so the systems remain in use." },
    ],
    outcomes: [
      "Clearer roles across family and professional staff",
      "Documented structures and job descriptions",
      "A development path for key talent",
      "Succession planning for critical roles",
    ],
    related: ["family-business-governance", "next-generation-training", "strategic-development"],
  },
  {
    slug: "strategic-development",
    title: "Strategic Development",
    summary: "Vision, mission and objectives, action plans and institutional transformation.",
    eyebrow: "Strategy",
    intro:
      "We help leadership teams define where the business is going and how institutional transformation will be managed.",
    icon: Compass,
    image: "/brand/services/strategic-development.jpg",
    challenges: [
      "Long-term ambition exists, but it is not translated into priorities.",
      "Growth decisions are made without a shared written direction.",
      "Institutional transformation is discussed but not planned.",
      "The market is shifting faster than the current plan anticipates.",
    ],
    offer: [
      {
        title: "Vision, mission and objectives",
        text: "A shared statement of purpose, direction and the outcomes the business will pursue.",
      },
      {
        title: "Action plans and managing institutional transformation",
        text: "Practical plans, owners and a rhythm for moving from founder-led practice to institutional management.",
      },
    ],
    process: [
      { title: "Diagnose", text: "Assess the business and the gap between ambition and today." },
      { title: "Align", text: "Agree vision, mission and priorities with the family and leadership." },
      { title: "Plan", text: "Build the action plan with owners and timelines." },
      { title: "Execute", text: "Support implementation and track progress." },
    ],
    outcomes: [
      "A shared vision, mission and objectives",
      "Action plans with owners and timelines",
      "A clearer path through institutional transformation",
      "Better-informed growth decisions",
    ],
    related: ["family-business-governance", "digital-transformation", "hr-consulting"],
  },
  {
    slug: "digital-transformation",
    title: "Change Management and Digital Transformation",
    summary:
      "Leading organizations through structural change and the adoption of modern digital technologies.",
    eyebrow: "Change",
    intro:
      "We lead organizations through structural change and the adoption of modern digital technologies, so new systems become part of how the institution works.",
    icon: Cpu,
    image: "/brand/services/digital-transformation.jpg",
    challenges: [
      "Structural change is needed, but people and processes are not prepared for it.",
      "Digital tools are adopted without a clear plan.",
      "Teams resist change because the purpose is unclear.",
      "Governance cannot take hold if operations remain informal.",
    ],
    offer: [
      {
        title: "Change management",
        text: "Lead the organization through structural change with communication, ownership and support.",
      },
      {
        title: "Digital transformation",
        text: "Adopt modern digital technologies in a way that supports governance, decisions and daily work.",
      },
    ],
    process: [
      { title: "Assess", text: "Understand current processes, systems and readiness for change." },
      { title: "Prioritize", text: "Select the structural and digital changes with the clearest value." },
      { title: "Implement", text: "Support adoption with training and leadership involvement." },
      { title: "Sustain", text: "Follow through until the new ways of working hold." },
    ],
    outcomes: [
      "A managed path through structural change",
      "Digital tools tied to institutional needs",
      "Teams that adopt new ways of working",
      "Governance supported by clearer information and processes",
    ],
    related: ["strategic-development", "hr-consulting", "family-business-governance"],
  },
  {
    slug: "engagement-models",
    title: "Engagement packages",
    summary:
      "Flexible engagement models from ongoing strategic guidance to complete transformation projects.",
    eyebrow: "How we work",
    intro:
      "We offer our services through flexible engagement models designed to support executives and organizations at every stage of growth, from ongoing strategic guidance to complete transformation projects. They focus on strategic value, lasting results and stronger executive capability.",
    icon: Handshake,
    challenges: [
      "Not every organization needs a full transformation at once.",
      "Some leaders need regular guidance without a full consulting project.",
      "Others need an annual partnership with management or the board.",
      "Transformation work needs a defined project with implementation follow-through.",
    ],
    offer: [
      {
        title: "Silver Advisory · Monthly subscription",
        text: "Strategic Guidance. Regular advisory sessions with management, discussion of strategic and operational challenges, recommendations and executive guidance, and review of key plans and initiatives.",
      },
      {
        title: "Gold Strategic Partnership · Annual contract",
        text: "Strategic Partnership. Regular strategic meetings, review and development of corporate strategy, support for implementing initiatives, strategic reports and recommendations, and serving as advisor to management or the board.",
      },
      {
        title: "Platinum Consulting · Project contract",
        text: "Institutional Transformation. End-to-end projects covering corporate governance, strategy development, organizational restructuring, business model development, and policies and procedures.",
      },
      {
        title: "Next-Gen Programs · Program contract",
        text: "A specialist program covering advanced leadership training, executive mentorship, strategic thinking, and understanding governance and family businesses.",
      },
    ],
    process: [
      { title: "Introduction", text: "Seminars, thought-leadership content, and referrals from chambers, lawyers and auditors." },
      { title: "Interest", text: "The family or founder asks how to develop governance." },
      { title: "Diagnostic Session", text: "A diagnostic session and a brief findings report." },
      { title: "Consulting Project", text: "Designing and implementing governance, structure and strategy." },
    ],
    outcomes: [
      "A model that matches your stage of growth",
      "Clear scope for advisory, partnership, project or program work",
      "Start with a small step through workshops or pilots",
      "A path toward a long-term partnership",
    ],
    related: ["family-business-governance", "strategic-development", "next-generation-training"],
  },
];

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export const consultingServices = services.filter((s) => s.slug !== "engagement-models");
