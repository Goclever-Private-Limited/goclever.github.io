import type { Company, Department, Section } from "./types";

/* ------------------------------------------------------------------ */
/* Shared reference data (also used on the home page)                  */
/* ------------------------------------------------------------------ */

export const ADOPTION_NOTE =
  "Initiatives listed are drawn from public reporting and company announcements. Company names and trademarks belong to their respective owners and are shown for industry reference only; they are not GoClever clients and do not imply endorsement.";

export const industryAdopters: Company[] = [
  {
    name: "Morgan Stanley",
    sector: "Wealth management",
    initiative:
      "Gave financial advisors a GPT-4-powered assistant that answers questions from the firm's own library of research and process documents, later adding automated meeting notes.",
    lesson: "Start with a curated, owned knowledge base — answers are only as good as the documents behind them.",
  },
  {
    name: "JPMorgan Chase",
    sector: "Banking",
    initiative:
      "Rolled out an internal generative AI platform (LLM Suite) to a workforce of more than 200,000 employees for drafting, summarising and research.",
    lesson: "A single governed internal platform scales faster than dozens of disconnected pilots.",
  },
  {
    name: "Goldman Sachs",
    sector: "Investment banking",
    initiative:
      "Launched the GS AI Assistant firmwide in 2025 after a 10,000-employee pilot; it runs behind the firewall and routes to several approved models.",
    lesson: "Multi-model access behind your own controls avoids lock-in and keeps data inside the perimeter.",
  },
  {
    name: "Klarna",
    sector: "Fintech",
    initiative:
      "Deployed an AI customer-service assistant that handled two-thirds of customer chats in its first month, across many markets and languages.",
    lesson: "Customer support is often the fastest place to prove measurable AI value.",
  },
  {
    name: "Bank of America",
    sector: "Consumer banking",
    initiative:
      "Its virtual assistant Erica has handled billions of client interactions since launch, extended over time to employees and advisors.",
    lesson: "Long-running assistants win through steady iteration on real usage data, not a big-bang launch.",
  },
  {
    name: "Walmart",
    sector: "Retail",
    initiative:
      "Used generative AI to create and improve hundreds of millions of product catalogue data points, and launched AI shopping assistance for customers.",
    lesson: "Clean, structured product data is the hidden foundation of every customer-facing AI feature.",
  },
  {
    name: "Amazon",
    sector: "E-commerce",
    initiative:
      "Built Rufus, a generative AI shopping assistant grounded in its product catalogue, reviews and a large product knowledge graph.",
    lesson: "Knowledge graphs + language models outperform either one on its own.",
  },
  {
    name: "Airbus",
    sector: "Aerospace",
    initiative:
      "Runs Skywise, an aviation data platform built with Palantir Foundry, connecting fleet, maintenance and operations data for airlines.",
    lesson: "An operational ontology turns scattered data into objects people and agents can act on.",
  },
  {
    name: "Siemens",
    sector: "Industrial manufacturing",
    initiative:
      "Co-developed the Siemens Industrial Copilot with Microsoft to help engineers generate automation code and troubleshoot machines.",
    lesson: "Domain-specific copilots beat general chatbots for specialist workforces.",
  },
  {
    name: "AstraZeneca",
    sector: "Pharmaceuticals",
    initiative:
      "Maintains a biological insights knowledge graph to connect research literature, experiments and data for target discovery.",
    lesson: "Ontologies make scientific and regulated knowledge machine-reasonable and auditable.",
  },
  {
    name: "NASA",
    sector: "Aerospace & research",
    initiative:
      "Has used graph databases to connect decades of lessons-learned documents so engineers can find related past problems quickly.",
    lesson: "Institutional memory is an asset — a knowledge graph keeps it searchable when people move on.",
  },
  {
    name: "Uber",
    sector: "Mobility",
    initiative:
      "Built QueryGPT, which turns natural-language questions into SQL over its data platform, saving analysts significant query-writing time.",
    lesson: "Agents that sit on top of governed data definitions unlock self-serve analytics for every team.",
  },
  {
    name: "Shopify",
    sector: "Commerce platform",
    initiative:
      "Ships Sidekick, an AI assistant for merchants, and made reflexive AI use a baseline expectation for its own employees in 2025.",
    lesson: "AI adoption is a leadership and culture decision as much as a technology one.",
  },
  {
    name: "Thomson Reuters",
    sector: "Legal & tax information",
    initiative:
      "Acquired Casetext and launched CoCounsel, an AI assistant for legal research, document review and drafting grounded in trusted content.",
    lesson: "Proprietary, well-organised content is a durable moat in the AI era.",
  },
  {
    name: "Salesforce",
    sector: "Enterprise software",
    initiative:
      "Launched Agentforce, a platform for autonomous agents that act on CRM data for sales, service and marketing teams.",
    lesson: "Agents need trustworthy business data and permissions — CRM hygiene comes first.",
  },
  {
    name: "ServiceNow",
    sector: "Enterprise workflows",
    initiative:
      "Acquired Moveworks and data.world in 2025 to strengthen AI agents for employees and add a knowledge-graph-based data catalogue.",
    lesson: "Leading platforms are betting on knowledge graphs as the context layer for agents.",
  },
];

export const ontologyProducts: string[][] = [
  ["Palantir Foundry Ontology & AIP", "Palantir", "Operational ontology (objects, links, actions)", "Decision workflows where agents and people act on live business objects", "Commercial"],
  ["Microsoft Fabric IQ (Ontology)", "Microsoft", "Business ontology bound to OneLake data", "Microsoft-centric estates that want agents grounded in Power BI and Fabric models", "Commercial (preview)"],
  ["Neo4j + GraphRAG tooling", "Neo4j", "Property graph database", "Knowledge graphs, GraphRAG and relationship-heavy questions", "Open-source community + commercial"],
  ["Stardog", "Stardog", "Enterprise knowledge graph with data virtualisation", "Connecting siloed sources without moving the data", "Commercial"],
  ["GraphDB", "Graphwise (formerly Ontotext)", "RDF triplestore with reasoning", "Standards-based (RDF/OWL/SPARQL) knowledge graphs", "Free + commercial editions"],
  ["PoolParty Semantic Suite", "Graphwise (Semantic Web Company)", "Taxonomy & thesaurus management", "Controlled vocabularies, auto-tagging and content classification", "Commercial"],
  ["TopBraid EDG", "TopQuadrant", "Ontology, metadata & data governance", "Regulated enterprises managing reference data and glossaries", "Commercial"],
  ["data.world", "ServiceNow", "Knowledge-graph-based data catalogue", "Data discovery and governance feeding AI agents", "Commercial"],
  ["Amazon Neptune", "AWS", "Managed graph database (RDF & property graph)", "Cloud-native graph workloads on AWS", "Managed service"],
  ["Cognite Data Fusion", "Cognite", "Industrial knowledge graph", "Asset-heavy industries: energy, manufacturing, utilities", "Commercial"],
  ["Glean", "Glean", "Enterprise knowledge graph for search & agents", "Workplace search and assistants across SaaS tools", "Commercial"],
  ["TigerGraph", "TigerGraph", "Scalable graph analytics", "Fraud, supply-chain and network analytics at scale", "Free + commercial"],
  ["AllegroGraph", "Franz Inc.", "Neuro-symbolic knowledge graph", "Combining logic reasoning with LLMs", "Free + commercial"],
  ["metaphactory", "metaphacts", "Knowledge graph application platform", "Low-code knowledge apps on top of RDF graphs", "Commercial"],
  ["eccenca Corporate Memory", "eccenca", "Knowledge graph & data integration", "Building semantic layers across enterprise data", "Commercial"],
  ["RDFox", "Oxford Semantic Technologies (Samsung)", "In-memory reasoning engine", "Fast rule-based reasoning on knowledge graphs", "Commercial"],
  ["Timbr.ai", "Timbr", "SQL ontology / semantic layer", "Modelling ontologies directly over data warehouses", "Commercial"],
  ["Protégé", "Stanford University", "OWL ontology editor", "Designing and validating ontologies", "Open source"],
  ["Apache Jena", "Apache Software Foundation", "RDF framework & SPARQL server", "Open-source RDF storage and querying", "Open source"],
  ["Microsoft GraphRAG", "Microsoft Research", "Graph-based retrieval pipeline", "Building knowledge graphs from unstructured text for LLM retrieval", "Open source"],
  ["Graphiti", "Zep", "Temporal knowledge graph for agents", "Agent memory that tracks how facts change over time", "Open source"],
];

export const harnessGroups = [
  { label: "Agent frameworks", icon: "bi-diagram-3", items: ["LangGraph", "CrewAI", "Microsoft Agent Framework / AutoGen", "OpenAI Agents SDK", "Claude Agent SDK", "Google Agent Development Kit", "LlamaIndex", "Pydantic AI", "Haystack", "Semantic Kernel", "DSPy"] },
  { label: "Protocols & integration", icon: "bi-plug", items: ["Model Context Protocol (MCP)", "Agent2Agent (A2A)", "OpenAPI tools", "Webhooks & event buses", "n8n", "Temporal"] },
  { label: "Model serving & gateways", icon: "bi-hdd-network", items: ["vLLM", "SGLang", "Ollama", "llama.cpp", "LiteLLM gateway", "Amazon Bedrock", "Azure AI Foundry", "Google Vertex AI"] },
  { label: "Retrieval & vector stores", icon: "bi-search", items: ["pgvector", "Qdrant", "Weaviate", "Milvus", "Chroma", "OpenSearch", "Elasticsearch", "Hybrid BM25 + vector + rerank"] },
  { label: "Knowledge graphs & ontology", icon: "bi-bezier2", items: ["Neo4j", "Apache Jena", "RDFLib", "LinkML", "Protégé", "Microsoft GraphRAG", "Graphiti", "SKOS / OWL / schema.org"] },
  { label: "Observability & evaluation", icon: "bi-activity", items: ["Langfuse", "Arize Phoenix", "OpenTelemetry GenAI", "Ragas", "promptfoo", "DeepEval"] },
  { label: "Guardrails & privacy", icon: "bi-shield-lock", items: ["NeMo Guardrails", "Guardrails AI", "Llama Guard", "Microsoft Presidio (PII)", "Policy-as-code (OPA)"] },
  { label: "Employee interfaces", icon: "bi-chat-square-text", items: ["Open WebUI", "LibreChat", "Slack & Microsoft Teams bots", "Chainlit", "Browser & email add-ins"] },
  { label: "Coding agents for engineering", icon: "bi-code-slash", items: ["Claude Code", "GitHub Copilot", "OpenAI Codex", "Cursor", "Aider"] },
];

export const modelFamilies: string[][] = [
  ["Anthropic Claude (Opus, Sonnet, Haiku)", "Long documents, careful reasoning, coding and agentic tool use", "Direct API, Amazon Bedrock, Google Vertex AI"],
  ["OpenAI GPT family & gpt-oss", "General assistants, multimodal inputs, broad ecosystem", "Direct API, Azure AI Foundry; open weights self-hosted"],
  ["Google Gemini & Gemma", "Very long context, multimodal, Google Workspace estates", "Vertex AI, Gemini API; Gemma self-hosted"],
  ["Meta Llama", "Self-hosted, fine-tunable open-weight models", "vLLM / Ollama on your cloud or on-prem, Bedrock"],
  ["Mistral", "Efficient open and commercial models, European data options", "Mistral API, cloud marketplaces, self-hosted"],
  ["Qwen & DeepSeek", "Strong open-weight reasoning and coding models", "Self-hosted under your own security review"],
  ["Cohere Command, Embed & Rerank", "Enterprise retrieval, multilingual embeddings and reranking", "Cohere API, Bedrock, Azure, private deployment"],
  ["Sarvam AI & Indic models", "Indian languages, speech and local-language assistants", "Sarvam API, self-hosted open models"],
];

export const departments: Department[] = [
  {
    id: "leadership",
    icon: "bi-bar-chart-line",
    name: "Leadership & Management",
    summary: "Give executives a briefing desk that reads everything so they can decide faster.",
    agents: [
      { name: "Board & weekly brief agent", text: "Compiles KPIs, risks and decisions needed from every department into one page each Monday." },
      { name: "Strategy research agent", text: "Scans markets, competitors and regulation, citing every source." },
      { name: "Meeting-to-action agent", text: "Turns leadership meetings into owners, deadlines and follow-ups in your task tool." },
    ],
    sources: ["BI dashboards", "OKR / planning tools", "Meeting transcripts", "Board packs"],
    kpis: ["Decision cycle time", "Hours saved on reporting", "Follow-up completion rate"],
    humanCheckpoint: "Executives approve every external communication and strategic recommendation.",
  },
  {
    id: "sales",
    icon: "bi-graph-up-arrow",
    name: "Sales",
    summary: "More selling time, cleaner pipeline, faster proposals.",
    agents: [
      { name: "Account research agent", text: "Builds a pre-call brief from CRM history, news and the prospect's website." },
      { name: "Proposal & RFP agent", text: "Drafts responses from your approved answer library and past winning proposals." },
      { name: "CRM hygiene agent", text: "Logs calls and emails, updates stages and flags stale deals." },
    ],
    sources: ["Salesforce / HubSpot / Zoho", "Email & calendar", "Proposal library", "Pricing rules"],
    kpis: ["Time-to-proposal", "Pipeline data completeness", "Win rate"],
    humanCheckpoint: "Reps review every proposal and price before it leaves the building.",
  },
  {
    id: "marketing",
    icon: "bi-megaphone",
    name: "Marketing",
    summary: "On-brand content and campaign insight at the speed of the market.",
    agents: [
      { name: "Brand-safe content agent", text: "Drafts posts, emails and landing copy that follow your tone and claims policy." },
      { name: "Campaign analyst agent", text: "Explains what moved results across ads, web and CRM in plain language." },
      { name: "SEO & content gap agent", text: "Finds questions customers ask that your site does not yet answer." },
    ],
    sources: ["Brand guidelines", "Analytics", "Ad platforms", "Customer reviews"],
    kpis: ["Content throughput", "Cost per lead", "Organic traffic"],
    humanCheckpoint: "Marketing approves claims, regulated statements and anything published.",
  },
  {
    id: "support",
    icon: "bi-headset",
    name: "Customer Support",
    summary: "Resolve routine questions instantly and give agents superpowers on the rest.",
    agents: [
      { name: "Tier-1 resolution agent", text: "Answers order, account and policy questions on web, app and WhatsApp with citations." },
      { name: "Ticket triage agent", text: "Classifies, prioritises and routes tickets with suggested replies." },
      { name: "Knowledge gap agent", text: "Spots questions the Knowledge Book cannot answer and drafts the missing article." },
    ],
    sources: ["Helpdesk (Freshdesk, Zendesk)", "Order & account systems", "Knowledge Book", "Call transcripts"],
    kpis: ["First-contact resolution", "Average handling time", "CSAT"],
    humanCheckpoint: "Refunds, exceptions and unhappy customers are always escalated to a person.",
  },
  {
    id: "hr",
    icon: "bi-people",
    name: "Human Resources",
    summary: "A helpful, private HR desk for every employee — from first day to exit.",
    agents: [
      { name: "Policy & benefits agent", text: "Answers leave, payroll and policy questions using only the employee's own entitlements." },
      { name: "Onboarding buddy agent", text: "Guides new joiners through tasks, tools and people for their first 90 days." },
      { name: "Hiring coordinator agent", text: "Drafts job descriptions, schedules interviews and summarises feedback." },
    ],
    sources: ["HRMS (Darwinbox, Keka, Workday)", "Policy handbook", "ATS", "Learning platform"],
    kpis: ["HR ticket deflection", "Time-to-productivity", "Time-to-hire"],
    humanCheckpoint: "Agents never make hiring, firing or compensation decisions; people do.",
  },
  {
    id: "finance",
    icon: "bi-calculator",
    name: "Finance & Accounts",
    summary: "Close the books faster with fewer manual touches.",
    agents: [
      { name: "Invoice processing agent", text: "Extracts, validates and matches invoices to POs and GRNs, flagging GST mismatches." },
      { name: "Reconciliation agent", text: "Matches bank, gateway and ledger entries and explains exceptions." },
      { name: "Variance commentary agent", text: "Drafts month-end commentary on budget vs. actuals." },
    ],
    sources: ["ERP (Tally, SAP, Oracle, Zoho Books)", "Bank statements", "Payment gateways", "Budget files"],
    kpis: ["Days to close", "Straight-through processing rate", "Exception backlog"],
    humanCheckpoint: "Payments and journal postings require a named approver.",
  },
  {
    id: "operations",
    icon: "bi-truck",
    name: "Operations & Supply Chain",
    summary: "Catch exceptions early and keep orders, vendors and inventory moving.",
    agents: [
      { name: "Order exception agent", text: "Watches orders for delays and stock-outs and proposes fixes." },
      { name: "Vendor follow-up agent", text: "Chases confirmations, ETAs and documents from suppliers." },
      { name: "SOP assistant", text: "Answers floor and field teams from your SOPs in their own language." },
    ],
    sources: ["OMS / WMS", "Vendor portals & email", "SOP library", "IoT / telemetry"],
    kpis: ["On-time delivery", "Exception resolution time", "Inventory turns"],
    humanCheckpoint: "Commercial commitments to vendors and customers stay with operations managers.",
  },
  {
    id: "engineering",
    icon: "bi-cpu",
    name: "IT & Engineering",
    summary: "Ship faster and keep systems healthy with coding and operations agents.",
    agents: [
      { name: "Coding agent team", text: "Implements, tests and reviews changes in your repositories under engineer supervision." },
      { name: "Incident triage agent", text: "Correlates alerts, logs and recent deploys and drafts the incident summary." },
      { name: "IT helpdesk agent", text: "Handles access requests, password resets and device questions." },
    ],
    sources: ["GitHub / GitLab", "CI/CD", "Observability stack", "ITSM"],
    kpis: ["Lead time for changes", "Mean time to recovery", "IT ticket deflection"],
    humanCheckpoint: "Production changes merge only after human review and passing tests.",
  },
  {
    id: "legal",
    icon: "bi-bank",
    name: "Legal & Compliance",
    summary: "Review faster without lowering the bar.",
    agents: [
      { name: "Contract review agent", text: "Compares contracts with your playbook and highlights risky clauses." },
      { name: "Obligation tracker agent", text: "Extracts renewals, notice periods and obligations into a register." },
      { name: "Policy compliance agent", text: "Checks processes against policies and regulations such as India's DPDP Act." },
    ],
    sources: ["Contract repository", "Clause playbook", "Regulatory updates", "Policy library"],
    kpis: ["Contract turnaround time", "Missed renewals", "Audit findings"],
    humanCheckpoint: "Legal advice and sign-off remain with qualified counsel.",
  },
  {
    id: "procurement",
    icon: "bi-cart-check",
    name: "Procurement",
    summary: "Better buying decisions with less spreadsheet work.",
    agents: [
      { name: "RFQ comparison agent", text: "Normalises vendor quotes and compares price, terms and risk." },
      { name: "Spend insight agent", text: "Finds duplicate vendors, maverick spend and savings opportunities." },
    ],
    sources: ["Purchase orders", "Vendor master", "Quotes & contracts"],
    kpis: ["Savings realised", "Cycle time per PO", "Vendor consolidation"],
    humanCheckpoint: "Awards and vendor onboarding need procurement approval.",
  },
  {
    id: "analytics",
    icon: "bi-database",
    name: "Data & Analytics",
    summary: "Let every manager ask questions of governed data in plain language.",
    agents: [
      { name: "Ask-your-data agent", text: "Turns questions into SQL over certified metrics, showing the query it ran." },
      { name: "Data quality agent", text: "Monitors pipelines and explains broken numbers before the meeting does." },
    ],
    sources: ["Data warehouse", "Semantic layer / ontology", "BI tools"],
    kpis: ["Self-serve query share", "Analyst backlog", "Data incident count"],
    humanCheckpoint: "Metric definitions are owned and approved by data stewards.",
  },
  {
    id: "employees",
    icon: "bi-person-workspace",
    name: "Every Employee",
    summary: "A personal assistant that knows the company — and respects permissions.",
    agents: [
      { name: "Company assistant", text: "Answers \"how do we…\" questions from the Knowledge Book, with sources." },
      { name: "Writing & meeting assistant", text: "Drafts, summarises and translates in the tools people already use." },
      { name: "Personal task agent", text: "Turns emails and chats into tasks and reminders." },
    ],
    sources: ["Knowledge Book", "Email, chat & calendar", "Document drives"],
    kpis: ["Weekly active users", "Hours saved per employee", "Search success rate"],
    humanCheckpoint: "The assistant only sees what the employee is already allowed to see.",
  },
];

/* ------------------------------------------------------------------ */
/* Section definition                                                  */
/* ------------------------------------------------------------------ */

export const aiIntegration: Section = {
  slug: "ai-integration",
  name: "AI Integration Partner",
  navLabel: "AI Integration",
  icon: "bi-stars",
  tagline: "Knowledge Books, ontologies and AI agent teams that run on your data",
  description:
    "We organise your company knowledge into a governed Knowledge Book, design the ontology that gives AI real business context, and deploy AI agent teams for every department, employee and leader — built on open-source harnesses and mainstream models.",
  booking: "ai-integration",
  pages: [
    {
      slug: "",
      title: "AI Integration Partner for Enterprises",
      menuLabel: "Overview",
      icon: "bi-stars",
      summary:
        "End-to-end AI integration: Knowledge Book, ontology, agent teams for every department, governance and change management.",
      headline:
        "We turn scattered company knowledge into a governed Knowledge Book and put AI agent teams to work for every department, employee and leader.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Why GoClever",
          title: "AI that knows your business — not just the internet",
          paragraphs: [
            "Most enterprise AI pilots stall for the same reasons: the model does not know how your company actually works, the knowledge it needs is spread across drives, inboxes and people's heads, and nobody owns security, quality or adoption once the demo is over.",
            "GoClever is an implementation partner, not a model vendor. We bring the method, our internal tooling and a curated open-source harness, and we connect them to the mainstream models you choose — so you own the result, avoid lock-in and see measurable value department by department.",
          ],
          points: [
            "Knowledge Book: your SOPs, policies, products and tribal knowledge, organised and permission-aware",
            "Enterprise ontology so agents understand customers, orders, assets and rules the way you do",
            "Agent teams for sales, support, HR, finance, operations, engineering, legal and leadership",
            "Model-agnostic: Claude, GPT, Gemini, Llama, Mistral and Indic models — cloud or self-hosted",
            "Security, audit trails and human approval built in from day one",
          ],
          aside: {
            title: "What you get in 90 days",
            items: [
              "AI readiness assessment and use-case portfolio",
              "Live Knowledge Book for 2–3 priority functions",
              "First agent team in production with KPIs",
              "Governance policy, evaluation suite and dashboards",
              "Trained internal champions and a 12-month roadmap",
            ],
          },
        },
        {
          type: "features",
          title: "The GoClever AI integration stack",
          subtitle: "Five building blocks we implement and hand over to your teams",
          cols: 3,
          items: [
            { icon: "bi-journal-bookmark", title: "Knowledge Book", text: "A living, governed knowledge base built from every source your teams rely on — with owners, freshness rules and citations.", href: "/ai-integration/knowledge-book" },
            { icon: "bi-bezier2", title: "Enterprise Ontology", text: "A shared model of your business entities, relationships and rules that grounds every answer and action.", href: "/ai-integration/ontology" },
            { icon: "bi-people-fill", title: "Agent Teams", text: "Specialised agents that collaborate, use your tools and escalate to people when judgement is required.", href: "/ai-integration/agent-teams" },
            { icon: "bi-tools", title: "Open-Source Harness", text: "Our internal tooling on top of proven open-source frameworks — portable, inspectable and yours to keep.", href: "/ai-integration/harness" },
            { icon: "bi-cpu", title: "Mainstream Models", text: "The right model for each task, with routing, fallbacks and cost controls across providers.", href: "/ai-integration/models" },
            { icon: "bi-shield-check", title: "Governance & Security", text: "Access control, PII protection, evaluation, audit logs and responsible-AI policy.", href: "/ai-integration/governance" },
          ],
        },
        {
          type: "steps",
          title: "How an engagement runs",
          subtitle: "A predictable path from first workshop to organisation-wide adoption",
          items: [
            { title: "Discover", duration: "Weeks 1–2", text: "Stakeholder interviews, process mapping, data and system inventory, and a ranked portfolio of use cases by value and feasibility." },
            { title: "Design", duration: "Weeks 2–4", text: "Ontology and Knowledge Book design, target architecture, model choices, security model and success metrics." },
            { title: "Build", duration: "Weeks 4–8", text: "Ingestion pipelines, retrieval, agents and integrations built iteratively with your process owners." },
            { title: "Prove", duration: "Weeks 8–10", text: "Evaluation suites, pilot with real users, measured against the agreed KPIs." },
            { title: "Scale", duration: "Week 10+", text: "Roll-out to more departments, training, champions network and managed operations." },
          ],
        },
        {
          type: "stats",
          items: [
            { value: "12", label: "Department agent playbooks" },
            { value: "20+", label: "Ontology & knowledge-graph products evaluated" },
            { value: "8", label: "Model families supported" },
            { value: "100%", label: "Of agent actions logged and auditable" },
          ],
        },
        {
          type: "features",
          title: "Explore AI integration",
          cols: 3,
          tone: "tint",
          items: [
            { icon: "bi-diagram-3", title: "Agents by department", text: "Agent playbooks for 12 functions with data sources, KPIs and human checkpoints.", href: "/ai-integration/departments" },
            { icon: "bi-building", title: "Industry adoption", text: "What Morgan Stanley, JPMorgan, Walmart, Airbus and others are doing — and what it teaches.", href: "/ai-integration/industry-adoption" },
            { icon: "bi-signpost-split", title: "Implementation roadmap", text: "The 30-60-90-day plan, roles and deliverables for an enterprise roll-out.", href: "/ai-integration/roadmap" },
          ],
        },
        {
          type: "faq",
          items: [
            { q: "Do we have to choose a single AI vendor?", a: "No. We design a model-agnostic architecture with a gateway, so each use case uses the best model for quality, cost and data-residency needs, and you can switch later." },
            { q: "Will our data be used to train public models?", a: "We only use enterprise API terms and cloud services that do not train on your data, or self-hosted open-weight models where data must stay in your environment." },
            { q: "We have little clean documentation. Can we still start?", a: "Yes. The Knowledge Book process includes capture sessions with your experts and AI-assisted drafting of missing SOPs, which your owners then approve." },
            { q: "Who maintains everything after go-live?", a: "You choose: we train your team to run it, or we provide managed operations with monitoring, evaluation and monthly improvement cycles." },
          ],
        },
      ],
    },
    {
      slug: "knowledge-book",
      title: "The GoClever Knowledge Book",
      menuLabel: "Knowledge Book",
      icon: "bi-journal-bookmark",
      summary: "Organise every SOP, policy, product fact and lesson learned into a governed, AI-ready knowledge base.",
      headline:
        "Your organisation's knowledge — organised, owned, permission-aware and ready for every assistant and agent.",
      blocks: [
        {
          type: "intro",
          eyebrow: "The problem",
          title: "Your best answers are buried",
          paragraphs: [
            "Policies live in PDFs, processes in slide decks, product facts in spreadsheets and the real know-how in the heads of a few experienced people. AI cannot help if it cannot find — or trust — the right source.",
            "The GoClever Knowledge Book is a structured, continuously maintained body of company knowledge. It combines document retrieval, an enterprise ontology and clear ownership, so every answer comes with a source, respects who is asking, and stays current.",
          ],
          points: [
            "One source of truth across drives, wikis, tickets, email and databases",
            "Answers with citations and confidence, not guesses",
            "Permissions mirrored from your existing systems",
            "Every article has an owner and a review date",
          ],
          aside: {
            title: "Typical sources we connect",
            items: ["Google Drive & SharePoint", "Confluence & Notion", "Helpdesk tickets & macros", "Email & Slack / Teams threads", "ERP, CRM & HRMS records", "Recorded trainings & meetings"],
          },
        },
        {
          type: "steps",
          title: "How we build your Knowledge Book",
          items: [
            { title: "Map", text: "Inventory knowledge sources, owners and sensitivity; identify the 50 questions each team asks most." },
            { title: "Model", text: "Design the taxonomy and ontology — products, customers, processes, roles — that the knowledge is organised around." },
            { title: "Capture", text: "Ingest, clean and de-duplicate documents; run expert capture sessions to write down what is undocumented." },
            { title: "Index", text: "Hybrid search (keyword + vector + rerank) and a knowledge graph for relationship questions." },
            { title: "Serve", text: "Deliver answers in chat, Slack/Teams, your intranet, WhatsApp and inside agents through MCP." },
            { title: "Maintain", text: "Freshness alerts, gap detection from unanswered questions and owner review workflows." },
          ],
        },
        {
          type: "features",
          title: "What makes it enterprise-grade",
          cols: 3,
          items: [
            { icon: "bi-lock", title: "Permission-aware retrieval", text: "Document-level and row-level access controls are enforced at query time, so people only see what they are entitled to." },
            { icon: "bi-patch-check", title: "Verified articles", text: "Owners approve canonical answers; agents prefer verified content over raw documents." },
            { icon: "bi-clock-history", title: "Freshness & versioning", text: "Every fact has a source, an effective date and a review cycle — outdated content is flagged automatically." },
            { icon: "bi-translate", title: "Multilingual", text: "Ask in English, Hindi, Marathi and other languages; get answers grounded in the same sources." },
            { icon: "bi-graph-up", title: "Usage analytics", text: "See what people ask, what fails and where documentation needs work." },
            { icon: "bi-box-arrow-up-right", title: "Portable", text: "Built on open formats and open-source components — export everything, any time." },
          ],
        },
        {
          type: "checklist",
          title: "Deliverables",
          columns: [
            { title: "Knowledge assets", items: ["Knowledge source inventory and sensitivity map", "Taxonomy and ontology model", "Cleaned, de-duplicated corpus", "Verified answer library for top questions"] },
            { title: "Platform", items: ["Ingestion pipelines with connectors", "Hybrid search + knowledge graph", "Assistant UI and Slack/Teams bot", "MCP server so any agent can use it"] },
            { title: "Operations", items: ["Ownership and review workflow", "Evaluation suite with golden questions", "Usage and gap dashboards", "Admin training and runbooks"] },
          ],
        },
        { type: "quote", text: "An AI assistant is only as trustworthy as the knowledge behind it. We build the knowledge first, then the assistant.", by: "GoClever AI Integration practice" },
      ],
    },
    {
      slug: "agent-teams",
      title: "AI Agent Teams",
      menuLabel: "Agent Teams",
      icon: "bi-people-fill",
      summary: "Specialised AI agents that collaborate, use your tools and escalate to people — for every team.",
      headline: "Not one chatbot — a team of specialised agents working alongside your departments, employees and management.",
      blocks: [
        {
          type: "intro",
          eyebrow: "From assistants to agents",
          title: "Agents that do the work, with people in charge",
          paragraphs: [
            "An assistant answers questions. An agent completes tasks: it reads the Knowledge Book, calls your systems through approved tools, checks its own work and hands over to a person when judgement or approval is needed.",
            "We design agent teams the way you would design a human team — clear roles, a coordinator, defined tools and permissions, service levels and an escalation path.",
          ],
          points: [
            "Coordinator + specialist agents for complex, multi-step workflows",
            "Tools exposed through MCP and audited APIs — never raw database access",
            "Human-in-the-loop approvals for money, customers and policy",
            "Every step traced, replayable and measurable",
          ],
        },
        {
          type: "features",
          title: "Three layers of agents",
          cols: 3,
          items: [
            { icon: "bi-person-workspace", title: "For every employee", text: "A company assistant and personal agents for writing, meetings, search and tasks — grounded in the Knowledge Book." },
            { icon: "bi-diagram-2", title: "For every department", text: "Workflow agents for support, sales, HR, finance, operations, legal, engineering and more.", href: "/ai-integration/departments" },
            { icon: "bi-bar-chart-line", title: "For management", text: "Briefing, KPI-narration and decision-support agents that give leaders a single, sourced view." },
          ],
        },
        {
          type: "features",
          title: "Agent design patterns we use",
          cols: 2,
          tone: "tint",
          items: [
            { icon: "bi-signpost", title: "Router & specialists", text: "A lightweight router classifies requests and hands them to specialist agents with narrow tools." },
            { icon: "bi-arrow-repeat", title: "Plan – act – check", text: "Agents plan, execute with tools, then verify outputs against rules before responding." },
            { icon: "bi-person-check", title: "Approval gates", text: "Actions above a threshold pause for a named approver in Slack, Teams or email." },
            { icon: "bi-hdd-stack", title: "Shared memory", text: "Agents share context through the Knowledge Book and a temporal knowledge graph, not hidden prompts." },
          ],
        },
        {
          type: "steps",
          title: "Launching an agent team",
          items: [
            { title: "Pick the workflow", text: "Choose a high-volume, rules-heavy process with a clear owner and measurable outcome." },
            { title: "Define roles & tools", text: "Write the job description for each agent: inputs, tools, limits and escalation rules." },
            { title: "Build evaluation first", text: "Create test cases from real historical work before writing prompts." },
            { title: "Shadow mode", text: "Agents draft; people decide. We measure accuracy and time saved." },
            { title: "Graduated autonomy", text: "Increase autonomy only where evaluation and audit data prove it is safe." },
          ],
        },
      ],
    },
    {
      slug: "departments",
      title: "AI Agents by Department",
      menuLabel: "Agents by Department",
      icon: "bi-diagram-3",
      summary: "Agent playbooks for 12 functions — from the boardroom to the shop floor.",
      headline: "Ready-to-adapt agent playbooks for every department, with data sources, KPIs and human checkpoints.",
      anchors: departments.map((d) => ({ label: d.name, id: d.id })),
      blocks: [
        { type: "departments", title: "Agent playbooks", subtitle: "Each playbook is a starting point we tailor to your processes and systems", items: departments },
        { type: "cta", title: "Not sure which department to start with?", text: "In a 60-minute strategy session we rank your opportunities by value and feasibility." },
      ],
    },
    {
      slug: "ontology",
      title: "Enterprise Ontology & Knowledge Graphs",
      menuLabel: "Ontology & Knowledge Graphs",
      icon: "bi-bezier2",
      summary: "Give AI a shared model of your business: entities, relationships, rules and actions.",
      headline: "The semantic layer that lets AI understand customers, orders, assets and rules the way your business does.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Why ontology matters",
          title: "Context is the difference between a demo and a deployment",
          paragraphs: [
            "Language models are fluent but have no idea what an \"active customer\", a \"priority order\" or a \"critical asset\" means in your company. An enterprise ontology defines those concepts once — their properties, relationships and rules — and binds them to your real data.",
            "With an ontology, retrieval becomes precise, analytics questions get consistent answers, and agents act on business objects with explicit permissions instead of guessing from text. It is the same idea behind Palantir's Ontology, Microsoft Fabric IQ and the knowledge graphs at Amazon, Google and LinkedIn.",
          ],
          points: [
            "Shared vocabulary across departments and systems",
            "Grounded answers and fewer hallucinations through GraphRAG",
            "Actions modelled with permissions and approval rules",
            "Reusable by every assistant, agent and dashboard",
          ],
        },
        {
          type: "steps",
          title: "Our ontology method",
          items: [
            { title: "Competency questions", text: "Collect the questions the business must answer — they define what the ontology needs." },
            { title: "Core model", text: "Model key entities (customer, product, order, employee, asset, contract) and their relationships." },
            { title: "Reuse standards", text: "Align with schema.org, SKOS, FIBO, HL7 FHIR or industry models where they fit." },
            { title: "Bind to data", text: "Map entities to warehouse tables, APIs and documents; extract entities from unstructured text." },
            { title: "Add rules & actions", text: "Encode business rules, validation (SHACL) and permitted actions for agents." },
            { title: "Govern", text: "Assign stewards, version the model and review changes like code." },
          ],
        },
        {
          type: "table",
          id: "products",
          title: "Top ontology & knowledge-graph products",
          subtitle: "Platforms we evaluate and implement — chosen to fit your stack, scale and budget",
          columns: ["Product", "Vendor", "Type", "Best for", "Licence"],
          rows: ontologyProducts,
          note: "Product names are trademarks of their respective owners. Capabilities and licensing change frequently; we verify current terms during architecture design. Listing does not imply partnership or endorsement.",
        },
        {
          type: "chips",
          title: "Standards & open formats we work with",
          groups: [
            { label: "Semantic web standards", icon: "bi-globe", items: ["RDF", "OWL", "SKOS", "SHACL", "SPARQL", "JSON-LD"] },
            { label: "Industry models", icon: "bi-building", items: ["schema.org", "FIBO (finance)", "HL7 FHIR (health)", "GS1 (retail & supply chain)", "ISO 15926 (industrial)"] },
            { label: "Graph & modelling", icon: "bi-bezier", items: ["Property graphs", "Cypher / GQL", "LinkML", "Semantic layers (dbt, Cube)"] },
          ],
        },
        {
          type: "features",
          title: "How we choose a platform",
          cols: 4,
          tone: "tint",
          items: [
            { icon: "bi-stack", title: "Your stack", text: "Microsoft, AWS, Google or open source — we fit the estate you already run." },
            { icon: "bi-speedometer2", title: "Scale & latency", text: "From thousands to billions of facts; analytical vs. real-time needs." },
            { icon: "bi-shield-lock", title: "Governance", text: "Lineage, access control, audit and regulatory obligations." },
            { icon: "bi-currency-rupee", title: "Total cost", text: "Licences, hosting and skills needed to run it after we leave." },
          ],
        },
      ],
    },
    {
      slug: "harness",
      title: "Open-Source Harness & Internal Tooling",
      menuLabel: "Open-Source Harness",
      icon: "bi-tools",
      summary: "Our internal tooling on proven open-source frameworks — portable, inspectable and yours to keep.",
      headline: "Proven open-source components, assembled with GoClever's internal tooling into a production-ready AI harness.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Build on open foundations",
          title: "No black boxes. No lock-in.",
          paragraphs: [
            "An AI harness is everything around the model: connectors, retrieval, tools, agent orchestration, guardrails, evaluation, observability and the interfaces people use. Getting it right is most of the work.",
            "We combine widely adopted open-source projects with GoClever's internal accelerators — connector kits, evaluation templates, agent blueprints and deployment scripts — so you get production quality quickly and can inspect, extend and own every component.",
          ],
          points: [
            "Deploy in your cloud account or on-premises",
            "Swap models and vector stores without rewriting agents",
            "Open standards: MCP for tools, OpenTelemetry for traces",
            "Infrastructure as code and CI/CD from day one",
          ],
        },
        { type: "chips", title: "The open-source landscape we work with", subtitle: "We pick the smallest set of components that meets your needs", groups: harnessGroups },
        {
          type: "features",
          title: "GoClever internal accelerators",
          cols: 3,
          tone: "tint",
          items: [
            { icon: "bi-plug", title: "Connector kit", text: "Pre-built ingestion for drives, wikis, helpdesks, CRMs, ERPs and Indian business tools." },
            { icon: "bi-diagram-3", title: "Agent blueprints", text: "Tested templates for the 12 department playbooks, ready to adapt." },
            { icon: "bi-clipboard-check", title: "Evaluation templates", text: "Golden-question sets, rubric graders and regression gates for CI." },
            { icon: "bi-speedometer", title: "AI control room", text: "Dashboards for usage, quality, cost and safety across every agent." },
            { icon: "bi-shield-lock", title: "Guardrail packs", text: "PII redaction, prompt-injection defences and policy checks." },
            { icon: "bi-cloud-arrow-up", title: "Deployment scripts", text: "Terraform/CDK and container recipes for AWS, Azure, GCP and on-prem." },
          ],
        },
      ],
    },
    {
      slug: "models",
      title: "Mainstream Models We Deploy",
      menuLabel: "Models & Platforms",
      icon: "bi-cpu",
      summary: "Claude, GPT, Gemini, Llama, Mistral, Qwen, Cohere and Indic models — routed per task.",
      headline: "The right model for every task, accessed through the cloud you trust — with routing, fallbacks and cost control.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Model-agnostic by design",
          title: "Choose models per task, not per vendor",
          paragraphs: [
            "No single model is best at everything. Long-document reasoning, fast classification, coding, Indian languages and on-premises deployment each favour different models and price points.",
            "We place a model gateway in front of every agent, so each task is routed to the right model, failures fall back automatically and spend is tracked by team and use case.",
          ],
          points: ["Benchmarked on your own tasks, not leaderboards", "Enterprise terms: no training on your data", "Cloud, private endpoints or self-hosted open weights", "Budgets and alerts per department"],
        },
        { type: "table", title: "Model families we work with", columns: ["Model family", "Typical strengths", "How we deploy it"], rows: modelFamilies, note: "Model names are trademarks of their respective owners. We track new releases and re-benchmark periodically." },
        {
          type: "features",
          title: "Deployment options",
          cols: 3,
          items: [
            { icon: "bi-cloud", title: "Managed cloud AI", text: "Amazon Bedrock, Azure AI Foundry and Google Vertex AI inside your own cloud tenancy." },
            { icon: "bi-hdd-rack", title: "Self-hosted open weights", text: "Llama, Mistral, Qwen or Gemma on vLLM in your VPC or data centre for strict data residency." },
            { icon: "bi-shuffle", title: "Hybrid", text: "Sensitive steps on private models, complex reasoning on frontier APIs — routed automatically." },
          ],
        },
      ],
    },
    {
      slug: "governance",
      title: "AI Security & Governance",
      menuLabel: "Security & Governance",
      icon: "bi-shield-check",
      summary: "Access control, data protection, evaluation and audit — responsible AI built in.",
      headline: "Enterprise AI your security team, auditors and regulators can trust.",
      blocks: [
        {
          type: "features",
          title: "Controls we implement",
          cols: 3,
          items: [
            { icon: "bi-key", title: "Identity & access", text: "SSO, role-based access and permission-aware retrieval mirrored from source systems." },
            { icon: "bi-eye-slash", title: "Data protection", text: "PII detection and redaction, encryption in transit and at rest, data residency in India where required." },
            { icon: "bi-bug", title: "Threat defences", text: "Prompt-injection and data-exfiltration defences aligned to the OWASP Top 10 for LLM applications." },
            { icon: "bi-clipboard-data", title: "Evaluation", text: "Accuracy, groundedness and safety tests run before every release and continuously in production." },
            { icon: "bi-journal-text", title: "Audit trail", text: "Every prompt, retrieval, tool call and approval logged and retained per your policy." },
            { icon: "bi-person-check", title: "Human oversight", text: "Approval gates and escalation rules for high-impact actions." },
          ],
        },
        {
          type: "chips",
          title: "Frameworks we align with",
          groups: [
            { label: "Regulation & standards", icon: "bi-bank", items: ["India DPDP Act 2023", "ISO/IEC 42001 (AI management)", "ISO/IEC 27001", "EU AI Act (for EU exposure)", "RBI / SEBI / IRDAI guidance where applicable"] },
            { label: "Security frameworks", icon: "bi-shield", items: ["OWASP Top 10 for LLM Apps", "NIST AI RMF", "MITRE ATLAS"] },
          ],
        },
        {
          type: "checklist",
          title: "Governance deliverables",
          columns: [
            { title: "Policy", items: ["Acceptable-use policy for AI", "Model and vendor approval process", "Data classification for AI use"] },
            { title: "Process", items: ["Use-case intake and risk review", "Release checklist with evaluation gates", "Incident response for AI failures"] },
            { title: "Evidence", items: ["Model cards and system documentation", "Evaluation reports per release", "Audit log retention and reviews"] },
          ],
        },
      ],
    },
    {
      slug: "roadmap",
      title: "Enterprise AI Implementation Roadmap",
      menuLabel: "Implementation Roadmap",
      icon: "bi-signpost-split",
      summary: "The 30-60-90-day plan, roles and milestones for an organisation-wide roll-out.",
      headline: "A practical, phased roadmap that gets value into production in 90 days and scales safely after that.",
      blocks: [
        {
          type: "steps",
          title: "First 90 days",
          items: [
            { title: "Days 0–30: Foundation", text: "AI council formed, readiness assessment, use-case portfolio, data access agreed, Knowledge Book design, governance policy drafted." },
            { title: "Days 31–60: First value", text: "Knowledge Book live for priority teams, first agent team in shadow mode, evaluation suite and dashboards running." },
            { title: "Days 61–90: Production", text: "Agent team in production with KPIs, champions trained, second wave of departments prioritised, 12-month roadmap signed off." },
          ],
        },
        {
          type: "features",
          title: "Roles on both sides",
          cols: 2,
          items: [
            { icon: "bi-person-badge", title: "Your team", text: "Executive sponsor, process owners per department, IT/security lead, data steward and AI champions." },
            { icon: "bi-people", title: "GoClever team", text: "Engagement lead, AI architect, knowledge engineer / ontologist, agent engineers, QA & evaluation lead and change manager." },
          ],
        },
        {
          type: "checklist",
          title: "Months 4–12: scale",
          columns: [
            { title: "Expand", items: ["Add 2–3 departments per quarter", "Extend Knowledge Book coverage", "Connect more systems as agent tools"] },
            { title: "Industrialise", items: ["Platform hardening and cost optimisation", "Self-service agent builder for power users", "Quarterly model re-benchmarking"] },
            { title: "Embed", items: ["AI literacy programme for all staff", "Champions community", "Value tracking reported to leadership"] },
          ],
        },
      ],
    },
    {
      slug: "industry-adoption",
      title: "How Industry Leaders Use AI, Agents & Ontology",
      menuLabel: "Industry Adoption",
      icon: "bi-building",
      summary: "What the biggest names in banking, retail, industry and tech have done — and the lessons for you.",
      headline: "Lessons from public AI programmes at the world's leading companies — applied to your organisation.",
      blocks: [
        {
          type: "intro",
          eyebrow: "The pattern behind the headlines",
          title: "Leaders invest in knowledge, context and governance — not just models",
          paragraphs: [
            "Across banking, retail, aerospace, pharma and technology, the most successful AI programmes share three traits: a curated knowledge base the AI is grounded in, a semantic or ontology layer that encodes how the business works, and a governed platform that lets many teams build safely.",
            "GoClever packages those same patterns — Knowledge Book, Enterprise Ontology and Agent Teams — for mid-size and large enterprises that want leader-grade results without leader-sized budgets.",
          ],
        },
        { type: "companies", title: "Public AI initiatives at leading companies", items: industryAdopters, note: ADOPTION_NOTE },
        {
          type: "features",
          title: "What this means for you",
          cols: 3,
          tone: "tint",
          items: [
            { icon: "bi-journal-bookmark", title: "Start with knowledge", text: "Morgan Stanley and Thomson Reuters show that curated content is the foundation.", href: "/ai-integration/knowledge-book" },
            { icon: "bi-bezier2", title: "Invest in context", text: "Airbus, Amazon and AstraZeneca show the power of ontologies and knowledge graphs.", href: "/ai-integration/ontology" },
            { icon: "bi-people-fill", title: "Scale with a platform", text: "JPMorgan and Goldman Sachs show one governed platform beats scattered pilots.", href: "/ai-integration/agent-teams" },
          ],
        },
      ],
    },
  ],
};
