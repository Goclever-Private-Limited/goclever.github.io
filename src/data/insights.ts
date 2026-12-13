export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: "AI Integration" | "Consumer Experience" | "Product Quality";
  date: string;
  readMinutes: number;
  icon: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "enterprise-ontology-for-ai-agents",
    title: "What is an enterprise ontology — and why your AI agents need one",
    summary: "Language models are fluent but context-blind. An ontology gives them a shared model of your business.",
    category: "AI Integration",
    date: "2026-12-01",
    readMinutes: 7,
    icon: "bi-bezier2",
    sections: [
      {
        heading: "The context gap",
        paragraphs: [
          "Ask a general-purpose model what an \"active customer\" is and it will give you a reasonable definition — just not yours. In most companies, that one phrase has a precise meaning that differs between sales, finance and support. When AI guesses, numbers disagree and trust disappears.",
          "An enterprise ontology is a formal, shared model of the things your business cares about — customers, products, orders, assets, contracts, employees — along with their properties, relationships and rules. It gives every assistant, agent and dashboard the same understanding of the business.",
        ],
      },
      {
        heading: "Ontology, taxonomy and knowledge graph",
        paragraphs: ["The terms are often mixed up. A simple way to separate them:"],
        bullets: [
          "Taxonomy: a hierarchy of categories (e.g. product categories).",
          "Ontology: the schema — concept types, relationships and rules (a customer places orders; an order contains products).",
          "Knowledge graph: the ontology populated with your real data, queryable by people and machines.",
        ],
      },
      {
        heading: "Why the industry is converging on it",
        paragraphs: [
          "Palantir built its platform around an operational Ontology. Microsoft introduced Fabric IQ with an Ontology item to ground agents in business meaning. ServiceNow acquired data.world for its knowledge-graph-based catalogue. Amazon, Google and LinkedIn have run large knowledge graphs for years. The common thread: agents need structured context to act reliably.",
        ],
      },
      {
        heading: "How to start without boiling the ocean",
        paragraphs: ["Start with competency questions — the 30 questions a department must be able to answer — and model only what they need."],
        bullets: [
          "Pick one domain (e.g. customer service) and its top questions.",
          "Model 8–15 core entities and their relationships.",
          "Reuse standards such as schema.org or industry models where they fit.",
          "Bind entities to real tables and documents, then test with an agent.",
          "Assign a data steward and version the model like code.",
        ],
      },
    ],
  },
  {
    slug: "knowledge-book-sops-to-answers",
    title: "The Knowledge Book: turning scattered SOPs into an answer engine",
    summary: "How to organise company knowledge so AI assistants give answers people can trust.",
    category: "AI Integration",
    date: "2026-11-24",
    readMinutes: 6,
    icon: "bi-journal-bookmark",
    sections: [
      {
        heading: "Most knowledge is not written down",
        paragraphs: [
          "Organisations typically discover that only part of their operational knowledge is documented — and much of what is documented is outdated or duplicated. Pointing an AI assistant at a messy drive produces confident but wrong answers.",
        ],
      },
      {
        heading: "Five principles of a good Knowledge Book",
        paragraphs: [],
        bullets: [
          "Every article has an owner and a review date.",
          "Canonical answers are verified; raw documents are supporting evidence.",
          "Permissions mirror the source systems.",
          "Unanswered questions become a backlog for documentation.",
          "Content is stored in open formats you can take anywhere.",
        ],
      },
      {
        heading: "Measuring success",
        paragraphs: ["Track answer success rate, citation coverage, time-to-answer, freshness and the number of questions escalated to experts. These metrics show where to invest next."],
      },
    ],
  },
  {
    slug: "agent-teams-90-day-rollout",
    title: "Agent teams by department: a 90-day rollout plan",
    summary: "A phased plan for moving from AI pilots to agents in production across departments.",
    category: "AI Integration",
    date: "2026-11-15",
    readMinutes: 8,
    icon: "bi-people-fill",
    sections: [
      {
        heading: "Why pilots stall",
        paragraphs: ["Pilots often lack an owner, a metric and access to real systems. The fix is to treat each agent team like a product with a roadmap, KPIs and an accountable process owner."],
      },
      {
        heading: "Days 0–30",
        paragraphs: [],
        bullets: ["Form an AI council with an executive sponsor.", "Rank use cases by value and feasibility.", "Agree data access and security guardrails.", "Design the Knowledge Book for the first department."],
      },
      {
        heading: "Days 31–60",
        paragraphs: [],
        bullets: ["Launch the Knowledge Book for priority teams.", "Run the first agent team in shadow mode.", "Build an evaluation set from historical work."],
      },
      {
        heading: "Days 61–90",
        paragraphs: [],
        bullets: ["Move to production with approval gates.", "Report KPIs to leadership.", "Train champions and plan the next wave."],
      },
    ],
  },
  {
    slug: "choosing-models-open-vs-proprietary",
    title: "Open-weight vs. proprietary models: how enterprises should choose",
    summary: "A practical framework for selecting models by task, data sensitivity and cost.",
    category: "AI Integration",
    date: "2026-11-05",
    readMinutes: 6,
    icon: "bi-cpu",
    sections: [
      {
        heading: "There is no single best model",
        paragraphs: ["Frontier APIs such as Claude, GPT and Gemini lead on complex reasoning and tool use. Open-weight models such as Llama, Mistral, Qwen and Gemma can be self-hosted for data residency and cost control. Most enterprises need both."],
      },
      {
        heading: "Decision criteria",
        paragraphs: [],
        bullets: ["Task quality on your own evaluation set.", "Data sensitivity and residency requirements.", "Latency and throughput.", "Total cost including hosting and operations.", "Vendor terms on data use and retention."],
      },
      {
        heading: "Use a gateway",
        paragraphs: ["A model gateway lets you route each task to the right model, add fallbacks and switch providers without rewriting agents — the single best protection against lock-in."],
      },
    ],
  },
  {
    slug: "end-to-end-quality-report",
    title: "What goes into an end-to-end product quality report",
    summary: "Why a journey-based quality report is more useful than a bug list — and what it should contain.",
    category: "Product Quality",
    date: "2026-10-28",
    readMinutes: 5,
    icon: "bi-clipboard2-check",
    sections: [
      {
        heading: "Bug lists do not drive decisions",
        paragraphs: ["Leadership needs to know which problems cost customers and revenue. A journey-based report scores each user journey and connects findings to business impact."],
      },
      {
        heading: "The essential sections",
        paragraphs: [],
        bullets: ["Executive summary and quality score.", "Journey scorecards.", "Defect log with evidence and reproduction steps.", "Performance, security and accessibility findings.", "Prioritised 30-60-90-day roadmap."],
      },
    ],
  },
  {
    slug: "consumer-app-retention-fixes",
    title: "12 consumer app fixes that improve retention",
    summary: "Practical improvements to onboarding, speed, payments and notifications that keep users coming back.",
    category: "Consumer Experience",
    date: "2026-10-18",
    readMinutes: 6,
    icon: "bi-phone-vibrate",
    sections: [
      {
        heading: "First session",
        paragraphs: [],
        bullets: ["Cut sign-up to phone number + OTP.", "Show value before asking for permissions.", "Guide users to one successful core action.", "Remember progress if users leave."],
      },
      {
        heading: "Speed and reliability",
        paragraphs: [],
        bullets: ["Reduce cold-start time.", "Cache key screens for poor networks.", "Fix the top crashes first.", "Make payment status unmistakable."],
      },
      {
        heading: "Coming back",
        paragraphs: [],
        bullets: ["Send fewer, more relevant notifications.", "Use WhatsApp for transactional updates.", "Personalise the home screen.", "Make re-ordering or re-booking one tap."],
      },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
