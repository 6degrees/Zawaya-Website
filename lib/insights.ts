export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  readTime: string;
  featured?: boolean;
  body: Block[];
};

export type Report = {
  title: string;
  description: string;
  category: string;
};

export const categories = ["Governance", "Strategy", "Leadership", "Operations", "Digital"];

export const articles: Article[] = [
  {
    slug: "why-every-family-business-needs-a-family-constitution",
    title: "Why Every Family Business Needs a Family Constitution",
    excerpt:
      "A written charter turns shared values into shared rules, so the next generation inherits clarity rather than assumptions.",
    category: "Governance",
    date: "2026-10-14",
    readTime: "7 min read",
    featured: true,
    body: [
      {
        type: "p",
        text: "Most family businesses run on trust, shared history and unspoken rules. That is their strength in the early years. The problem arrives later, when the founder steps back, the family grows and the people making decisions are no longer the people who built the business.",
      },
      {
        type: "p",
        text: "A family constitution is a written charter that makes those unspoken rules visible. It records the family's values, its commitments to the business and the principles for how family members participate, whether as owners, employees, directors or simply as family.",
      },
      { type: "h2", text: "What a good constitution covers" },
      {
        type: "ul",
        items: [
          "The family's purpose and the values it wants the business to uphold",
          "Who is considered family, and what that means for roles and expectations",
          "How the family communicates, and how family views reach the board",
          "Principles for employment, succession and ownership transfer",
          "How disagreements are raised, discussed and resolved",
        ],
      },
      { type: "h2", text: "Writing it is the easy part" },
      {
        type: "p",
        text: "The value of a constitution lies in the conversation that produces it. Families that go through the process together tend to discover where they already agree and where they have been operating on different assumptions. Those differences are far easier to resolve in a calm workshop than in the middle of a succession crisis.",
      },
      {
        type: "p",
        text: "A constitution should also be treated as a living document. Review it on a regular cycle, and update it as the business and the family evolve. Its job is not to freeze the family in place. Its job is to give the next generation a clear starting point.",
      },
    ],
  },
  {
    slug: "from-founder-to-board-decision-rights-that-last",
    title: "From Founder to Board: Decision Rights That Last",
    excerpt:
      "When the founder's judgment is no longer the default, clear decision rights keep the business moving with confidence.",
    category: "Governance",
    date: "2026-09-22",
    readTime: "5 min read",
    body: [
      {
        type: "p",
        text: "In many family businesses, the founder decided everything. That worked while the business was small. As it grows, the question shifts from who decides to how decisions are made, by whom and on what basis.",
      },
      {
        type: "p",
        text: "Defining decision rights means agreeing which decisions sit with the owners, which sit with the board and which sit with management, along with the thresholds that trigger escalation. Written clearly, these rights reduce friction and protect the family from being drawn into operational detail.",
      },
    ],
  },
  {
    slug: "preparing-the-next-generation-before-they-need-to-lead",
    title: "Preparing the Next Generation Before They Need to Lead",
    excerpt:
      "Leadership readiness is built over years, not in the weeks before a handover. Here is how to start early and with intent.",
    category: "Leadership",
    date: "2026-08-05",
    readTime: "6 min read",
    body: [
      {
        type: "p",
        text: "Succession is often discussed as an event. In reality, it is a long preparation process that begins well before anyone is asked to take a senior role.",
      },
      {
        type: "p",
        text: "Effective preparation combines exposure to the business, structured learning and honest feedback. Next-generation members benefit from working outside the family business, from clear role expectations and from mentors who are willing to challenge them.",
      },
    ],
  },
  {
    slug: "digital-transformation-starts-with-operating-discipline",
    title: "Digital Transformation Starts with Operating Discipline",
    excerpt:
      "Technology amplifies whatever processes sit beneath it. Fix the operating basics first and digital investment pays back faster.",
    category: "Digital",
    date: "2026-07-18",
    readTime: "5 min read",
    body: [
      {
        type: "p",
        text: "Many digital programmes disappoint because they automate processes that were never well designed. The result is faster confusion.",
      },
      {
        type: "p",
        text: "A more reliable route starts with the work itself: map the key processes, agree the data that matters and then select the tools that support them. Digital becomes a multiplier rather than a distraction.",
      },
    ],
  },
  {
    slug: "strategy-is-a-family-conversation-too",
    title: "Strategy Is a Family Conversation Too",
    excerpt:
      "Growth plans succeed when the family and management agree on what the business is for. Strategy starts with that shared purpose.",
    category: "Strategy",
    date: "2026-06-30",
    readTime: "4 min read",
    body: [
      {
        type: "p",
        text: "A strategy written only by management can be technically sound and still fail. If owners do not share its ambition, risk appetite or priorities, it will be quietly ignored when the hard decisions arrive.",
      },
      {
        type: "p",
        text: "Bringing the family into the strategy conversation early creates alignment on purpose and trade-offs. It also gives management the mandate it needs to execute.",
      },
    ],
  },
];

export const reports: Report[] = [
  {
    title: "Family Business Governance Readiness Checklist",
    description:
      "A practical self-assessment to see where your family, ownership and management structures stand today.",
    category: "Governance",
  },
  {
    title: "Succession Planning Playbook",
    description:
      "A step-by-step guide to preparing successors, from first assessment to a managed handover.",
    category: "Leadership",
  },
  {
    title: "Operating Discipline Starter Guide",
    description:
      "The core processes and KPIs every growing business should define before investing in digital tools.",
    category: "Operations",
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string, locale: "en" | "ar" = "en") =>
  new Date(iso).toLocaleDateString(locale === "ar" ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
