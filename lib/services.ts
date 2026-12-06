import {
  Compass,
  Cpu,
  Handshake,
  Landmark,
  Network,
  Settings2,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string; // card copy
  eyebrow: string;
  intro: string;
  icon: LucideIcon;
  image?: string; // card background art
  challenges: string[];
  offer: { title: string; text: string }[];
  process: { title: string; text: string }[];
  outcomes: string[];
  related: string[]; // slugs of other services
};

export const services: Service[] = [
  {
    slug: "family-business-governance",
    title: "Family Business Governance",
    summary:
      "Family constitutions, family councils and board structures that separate family, ownership and management roles.",
    eyebrow: "Flagship service",
    intro:
      "We help families agree how decisions are made, who holds which role, and how the family and the business relate to each other, so the enterprise can outlast any single individual.",
    icon: Landmark,
    image: "/brand/services/family-business-governance.jpg",
    challenges: [
      "Decisions depend on who is in the room rather than on agreed rules.",
      "Family members hold roles, opinions and expectations that were never written down.",
      "Ownership, management and family roles blur, creating tension in every discussion.",
      "There is no clear pathway for shareholders, successors or independent directors.",
    ],
    offer: [
      {
        title: "Family Constitution",
        text: "A written charter that captures the family's values, shared commitments and the rules for participating in the business.",
      },
      {
        title: "Family Council",
        text: "A structured forum that gives the family a voice, a calendar and a clear link to the board.",
      },
      {
        title: "Board & Advisory Structures",
        text: "Designing an effective board, independent directors and advisory roles that bring outside perspective.",
      },
      {
        title: "Ownership & Shareholder Frameworks",
        text: "Clarifying share rights, entry and exit mechanisms, and principles for distributions and reinvestment.",
      },
    ],
    process: [
      {
        title: "Listen",
        text: "Individual conversations with family members, owners and key executives.",
      },
      {
        title: "Map",
        text: "A review of current roles, decision flows and the informal practices that shape them.",
      },
      {
        title: "Design",
        text: "Co-create the constitution, council and board frameworks with the family.",
      },
      {
        title: "Embed",
        text: "Implement, train and review the framework each year so it stays relevant.",
      },
    ],
    outcomes: [
      "Clear decision rights across family, ownership and management",
      "A shared family charter that guides future generations",
      "A board that governs with independence and accountability",
      "Less conflict and a calmer path through succession",
    ],
    related: ["strategic-development", "restructuring-organization", "hr-consulting"],
  },
  {
    slug: "strategic-development",
    title: "Strategic Development",
    summary:
      "Clear direction, priorities and growth plans that align the family's ambitions with market realities.",
    eyebrow: "Strategy",
    intro:
      "We help leadership teams define where the business is going, what it will prioritize and how it will measure progress, with a plan that both the family and management believe in.",
    icon: Compass,
    image: "/brand/services/strategic-development.jpg",
    challenges: [
      "Long-term ambitions exist, but they are not translated into priorities.",
      "Growth opportunities are pursued opportunistically, without a clear rationale.",
      "Strategy is discussed informally and not linked to budgets or KPIs.",
      "The market is shifting faster than the current plan anticipates.",
    ],
    offer: [
      {
        title: "Strategic Diagnostic",
        text: "An honest review of the market, competitive position, capabilities and performance.",
      },
      {
        title: "Vision & Strategic Priorities",
        text: "Defining a clear ambition and the few choices that will deliver it.",
      },
      {
        title: "Growth & Diversification Planning",
        text: "Evaluating new markets, products and partnerships against risk and available capacity.",
      },
      {
        title: "Strategy Execution Office",
        text: "Roadmaps, a governance rhythm and KPIs that keep the strategy moving.",
      },
    ],
    process: [
      {
        title: "Diagnose",
        text: "Assess the market, the business and the gap between ambition and today.",
      },
      {
        title: "Align",
        text: "Workshops with the family and leadership to agree on priorities.",
      },
      {
        title: "Plan",
        text: "Build the roadmap with owners, budgets and timelines.",
      },
      {
        title: "Execute",
        text: "Set up the performance rhythm and track progress against the plan.",
      },
    ],
    outcomes: [
      "A shared, written strategy understood across family and management",
      "Prioritized initiatives with owners, budgets and timelines",
      "Better-informed growth and investment decisions",
      "A performance rhythm that tracks progress",
    ],
    related: ["family-business-governance", "operations-management", "digital-transformation"],
  },
  {
    slug: "restructuring-organization",
    title: "Restructuring & Organization",
    summary:
      "Organization design, role clarity and restructuring that match the structure to the strategy.",
    eyebrow: "Organization",
    intro:
      "We design organizations that fit the strategy and the family's values: clear reporting lines, accountable roles and a restructuring approach that protects people and momentum.",
    icon: Network,
    image: "/brand/services/restructuring-organization.jpg",
    challenges: [
      "Reporting lines have grown organically and no longer make sense.",
      "Roles overlap, so key decisions are either unowned or duplicated.",
      "Spans of control are too wide or too narrow for the business.",
      "A restructuring is needed, but its impact on people is unclear.",
    ],
    offer: [
      {
        title: "Organization Diagnostic",
        text: "A structured review of current structure, roles, reporting lines and workload.",
      },
      {
        title: "Organization Design",
        text: "Designing the structure, functions and reporting lines that serve the strategy.",
      },
      {
        title: "Role Clarity & Job Design",
        text: "Defining accountabilities, decision rights and key role profiles.",
      },
      {
        title: "Restructuring Programs",
        text: "Planning and managing change with transparent communication and minimal disruption.",
      },
    ],
    process: [
      {
        title: "Assess",
        text: "Understand how the organization works today and where it breaks down.",
      },
      {
        title: "Design",
        text: "Develop the target structure and the roles that make it work.",
      },
      {
        title: "Transition",
        text: "Move people and responsibilities with a clear, fair plan.",
      },
      {
        title: "Stabilize",
        text: "Support leaders through the change and confirm the new model is working.",
      },
    ],
    outcomes: [
      "A structure that matches strategy and scale",
      "Clear accountabilities and fewer overlaps",
      "A managed transition that protects people and performance",
      "Leaders who know exactly what they own",
    ],
    related: ["hr-consulting", "operations-management", "family-business-governance"],
  },
  {
    slug: "hr-consulting",
    title: "HR Consulting",
    summary:
      "Talent, performance and reward systems that professionalize how people are led, hired and developed.",
    eyebrow: "People",
    intro:
      "We build the people systems a professional institution needs: fair hiring, clear performance expectations, competitive reward and development paths that keep talent in the business.",
    icon: Users,
    image: "/brand/services/hr-consulting.jpg",
    challenges: [
      "Hiring relies on personal networks rather than defined criteria.",
      "Performance is discussed informally and rarely linked to outcomes.",
      "Compensation is inconsistent, especially between family and non-family employees.",
      "Talented people leave because there is no visible path to grow.",
    ],
    offer: [
      {
        title: "HR Policies & Governance",
        text: "Practical HR policies that are fair, documented and consistently applied.",
      },
      {
        title: "Talent Acquisition & Selection",
        text: "Role profiles, structured interviews and assessment for critical hires.",
      },
      {
        title: "Performance & Reward",
        text: "Performance frameworks and compensation structures that reward results fairly.",
      },
      {
        title: "Talent Development & Succession",
        text: "Identifying high-potential people and building succession pipelines for key roles.",
      },
    ],
    process: [
      {
        title: "Understand",
        text: "Review current people practices, pain points and the culture behind them.",
      },
      {
        title: "Design",
        text: "Shape policies, role frameworks and reward principles.",
      },
      {
        title: "Build",
        text: "Equip HR and managers with the tools, training and processes.",
      },
      {
        title: "Sustain",
        text: "Monitor outcomes and refine the system each cycle.",
      },
    ],
    outcomes: [
      "Fair, documented people practices across the business",
      "Better hires and clearer expectations for every role",
      "Reward systems that recognize performance",
      "A visible pipeline of future leaders",
    ],
    related: ["restructuring-organization", "family-business-governance", "digital-transformation"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    summary:
      "A pragmatic roadmap for digital adoption that starts with processes and delivers measurable value.",
    eyebrow: "Digital",
    intro:
      "We help businesses adopt digital tools with purpose. We start with the processes and decisions that matter most, choose the technology that supports them and build the capability to sustain it.",
    icon: Cpu,
    image: "/brand/services/digital-transformation.jpg",
    challenges: [
      "Technology is bought piecemeal, without an architecture or roadmap.",
      "Teams work across spreadsheets, messaging apps and disconnected systems.",
      "Leaders lack reliable data to make decisions quickly.",
      "Staff resist change because the benefits are not clear.",
    ],
    offer: [
      {
        title: "Digital Readiness Assessment",
        text: "An honest view of processes, systems, data and skills before any investment.",
      },
      {
        title: "Digital Strategy & Roadmap",
        text: "A prioritized, phased plan linked to business outcomes.",
      },
      {
        title: "Process Digitization",
        text: "Redesigning key workflows before automating them, so technology removes friction rather than adding it.",
      },
      {
        title: "Capability & Change Management",
        text: "Training, ownership and communication that help people adopt new ways of working.",
      },
    ],
    process: [
      {
        title: "Assess",
        text: "Map the current landscape and identify the highest-value opportunities.",
      },
      {
        title: "Prioritize",
        text: "Select the initiatives with the clearest return and manageable risk.",
      },
      {
        title: "Pilot",
        text: "Test changes in one area, measure results and learn quickly.",
      },
      {
        title: "Scale",
        text: "Roll out what works and build the capability to keep improving.",
      },
    ],
    outcomes: [
      "A digital roadmap tied to business priorities",
      "Fewer manual handoffs and cleaner information",
      "Leaders who make decisions from reliable data",
      "Teams that adopt change rather than resist it",
    ],
    related: ["operations-management", "strategic-development", "restructuring-organization"],
  },
  {
    slug: "operations-management",
    title: "Operations Management",
    summary:
      "Process, performance and control systems that make daily operations reliable and scalable.",
    eyebrow: "Operations",
    intro:
      "We strengthen the operational backbone of the business: clear processes, dependable performance management and controls that protect quality and cash without slowing the team down.",
    icon: Settings2,
    image: "/brand/services/operations-management.jpg",
    challenges: [
      "Key operations depend on a few individuals rather than documented processes.",
      "Performance data arrives late, or not at all.",
      "Costs and cash flow are difficult to forecast and control.",
      "Quality issues repeat because root causes are never addressed.",
    ],
    offer: [
      {
        title: "Process Mapping & Improvement",
        text: "Documenting how work really gets done, then removing the waste and delay.",
      },
      {
        title: "Operating Model Design",
        text: "Defining how functions, sites and shared services work together.",
      },
      {
        title: "Performance Management & KPIs",
        text: "A focused set of indicators, clear targets and a regular review rhythm.",
      },
      {
        title: "Financial & Operational Controls",
        text: "Practical controls, approval flows and reporting that give leaders confidence in the numbers.",
      },
    ],
    process: [
      {
        title: "Map",
        text: "Document current processes, roles and handoffs.",
      },
      {
        title: "Diagnose",
        text: "Find the bottlenecks, risks and root causes.",
      },
      {
        title: "Improve",
        text: "Redesign the priority processes and controls with the teams who run them.",
      },
      {
        title: "Govern",
        text: "Embed KPIs, reviews and ownership so improvements hold.",
      },
    ],
    outcomes: [
      "Documented, repeatable processes",
      "Timely performance data for better decisions",
      "Stronger cost and cash control",
      "Fewer repeated issues and a more reliable service",
    ],
    related: ["digital-transformation", "restructuring-organization", "strategic-development"],
  },
  {
    slug: "engagement-models",
    title: "Engagement Models",
    summary:
      "Flexible ways to work with us, from a focused diagnostic to a long-term advisory partnership.",
    eyebrow: "How we work",
    intro:
      "Every family business and organization is at a different stage. We offer engagement models that match your readiness, scope and pace, so you invest where the value is clearest.",
    icon: Handshake,
    challenges: [
      "Not every organization needs a full transformation at once.",
      "Scope and budget need to match the decision in front of you.",
      "Some work needs an outside perspective; some needs hands-on support.",
      "Leaders want clarity on what happens next, and when.",
    ],
    offer: [
      {
        title: "Diagnostic Review",
        text: "A focused assessment that delivers findings, priorities and a recommended path. Ideal as a first step.",
      },
      {
        title: "Project-Based Engagement",
        text: "A defined scope with agreed deliverables, timeline and fees, for a specific challenge such as a governance charter or a restructuring.",
      },
      {
        title: "Advisory Partnership",
        text: "Ongoing senior advisory with regular sessions and access to our team, for families, boards and executives.",
      },
      {
        title: "Embedded Support",
        text: "Hands-on support where we work alongside your team to deliver and build internal capability.",
      },
    ],
    process: [
      {
        title: "Consult",
        text: "A first conversation to understand your context and goals.",
      },
      {
        title: "Scope",
        text: "We propose the model, deliverables and governance of the work.",
      },
      {
        title: "Agree",
        text: "Clear terms, timelines and success measures are confirmed.",
      },
      {
        title: "Deliver",
        text: "We work with you, transfer knowledge and review progress together.",
      },
    ],
    outcomes: [
      "A clear fit between your needs and the way we work",
      "Transparent scope, deliverables and governance",
      "Knowledge transferred to your team, not just documents delivered",
      "Flexibility to scale up or step back as needs evolve",
    ],
    related: ["family-business-governance", "strategic-development", "hr-consulting"],
  },
];

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export const consultingServices = services.filter((s) => s.slug !== "engagement-models");
