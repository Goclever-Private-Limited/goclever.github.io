import type { Block, Page, Section } from "./types";

type IndustryInput = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  headline: string;
  context: string;
  ai: { title: string; text: string }[];
  ontology: string[];
  experience: string[];
  quality: string[];
};

const industryPage = (i: IndustryInput): Page => {
  const blocks: Block[] = [
    {
      type: "intro",
      eyebrow: i.name,
      title: "Where AI creates value",
      paragraphs: [i.context],
      aside: { title: "Ontology starting points", items: i.ontology },
    },
    {
      type: "features",
      title: "AI integration use cases",
      cols: 3,
      items: i.ai.map((u) => ({ icon: "bi-stars", title: u.title, text: u.text })),
    },
    {
      type: "checklist",
      title: "Across all three GoClever services",
      columns: [
        { title: "AI integration", items: i.ai.slice(0, 3).map((u) => u.title) },
        { title: "Consumer experience", items: i.experience },
        { title: "Product quality", items: i.quality },
      ],
    },
    { type: "cta", title: `Planning AI in ${i.name.toLowerCase()}?`, text: "Book a session with our experts to map your highest-value opportunities." },
  ];
  return { slug: i.slug, title: `AI & Digital Experience for ${i.name}`, menuLabel: i.name, icon: i.icon, summary: i.summary, headline: i.headline, blocks };
};

const list: IndustryInput[] = [
  {
    slug: "bfsi",
    name: "Banking, Financial Services & Insurance",
    icon: "bi-bank",
    summary: "Advisor copilots, KYC automation, claims agents and compliant customer service.",
    headline: "Compliant AI for banks, NBFCs, insurers and fintechs — with audit trails regulators expect.",
    context:
      "Financial institutions sit on vast policy, product and customer knowledge but operate under strict regulation. Leaders such as JPMorgan, Morgan Stanley, Goldman Sachs and Bank of America have shown that governed internal AI platforms and grounded assistants deliver value — when security and auditability come first.",
    ai: [
      { title: "Advisor & RM copilot", text: "Answers from product notes, research and policies with citations." },
      { title: "KYC & onboarding agent", text: "Document extraction, verification checks and exception routing." },
      { title: "Claims triage agent", text: "Classifies claims, checks policy terms and flags potential fraud for review." },
      { title: "Collections assistant", text: "Compliant, multilingual reminders and payment-plan options." },
      { title: "Regulatory change agent", text: "Tracks circulars and maps them to impacted policies and processes." },
      { title: "Customer service agent", text: "Handles balance, statement and policy questions with secure hand-off." },
    ],
    ontology: ["Customer, account, policy, claim", "Product & fee rules", "Regulatory obligations", "FIBO alignment"],
    experience: ["Faster digital onboarding", "Clear loan and policy journeys", "Accessible banking apps"],
    quality: ["Payment and UPI flow testing", "Security & privacy review", "AI chatbot red teaming"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "bi-bag",
    summary: "Catalogue enrichment, shopping assistants, support automation and checkout optimisation.",
    headline: "From catalogue to doorstep: AI and experience improvements that lift conversion and loyalty.",
    context:
      "Retailers like Walmart and Amazon have shown that clean product data and knowledge graphs power AI shopping assistants, better search and faster operations. We bring the same patterns to D2C brands, marketplaces and omnichannel retailers in India.",
    ai: [
      { title: "Catalogue enrichment agent", text: "Generates and standardises titles, attributes and descriptions." },
      { title: "AI shopping assistant", text: "Helps customers find, compare and choose products in their language." },
      { title: "Order support agent", text: "Resolves where-is-my-order, returns and refunds questions on WhatsApp." },
      { title: "Demand insight agent", text: "Explains sales trends and stock risks to category managers." },
      { title: "Review intelligence", text: "Turns reviews into product and service improvement actions." },
      { title: "Vendor onboarding agent", text: "Validates seller documents and listings." },
    ],
    ontology: ["Product, variant, attribute", "Customer & order", "Store, warehouse, delivery", "GS1 alignment"],
    experience: ["Search & discovery tuning", "Checkout and UPI optimisation", "Loyalty and retention loops"],
    quality: ["Sale-day load testing", "Cross-device checkout testing", "Payment gateway regression"],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Life Sciences",
    icon: "bi-heart-pulse",
    summary: "Clinical knowledge assistants, patient journeys, documentation and research knowledge graphs.",
    headline: "Safe, privacy-first AI for hospitals, clinics, diagnostics and pharma.",
    context:
      "Healthcare depends on accurate, current knowledge and careful handling of sensitive data. Pharmaceutical leaders such as AstraZeneca use knowledge graphs to connect research; providers use AI to reduce documentation burden and improve patient communication — always with clinicians in control.",
    ai: [
      { title: "Clinical protocol assistant", text: "Staff answers from approved protocols and SOPs, with sources." },
      { title: "Documentation assistant", text: "Drafts discharge summaries and notes for clinician review." },
      { title: "Patient communication agent", text: "Appointment, preparation and follow-up guidance in local languages." },
      { title: "Revenue cycle agent", text: "Insurance pre-authorisation and claims document preparation." },
      { title: "Research knowledge graph", text: "Links literature, trials and internal data for discovery teams." },
      { title: "Pharmacovigilance triage", text: "Identifies potential adverse-event reports for expert review." },
    ],
    ontology: ["Patient, encounter, order", "HL7 FHIR resources", "Drug, condition, procedure", "Clinical guideline rules"],
    experience: ["Booking and reminder journeys", "Report and prescription access", "Accessible patient apps"],
    quality: ["Privacy & consent testing", "Integration testing with HIS/LIS", "AI safety evaluation"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Industrial",
    icon: "bi-gear-wide-connected",
    summary: "Maintenance copilots, SOP assistants, quality agents and industrial knowledge graphs.",
    headline: "Bring decades of engineering know-how to every shift with industrial AI.",
    context:
      "Manufacturers such as Siemens and Airbus show how industrial copilots and operational ontologies connect machines, maintenance history and engineering knowledge. Knowledge retention is urgent as experienced engineers retire.",
    ai: [
      { title: "Maintenance copilot", text: "Troubleshooting guidance from manuals, work orders and past fixes." },
      { title: "Shop-floor SOP assistant", text: "Voice and vernacular answers for operators." },
      { title: "Quality deviation agent", text: "Root-cause suggestions from inspection and process data." },
      { title: "Supplier follow-up agent", text: "Tracks POs, ETAs and certificates." },
      { title: "Engineering change agent", text: "Assesses impact of design changes across BOMs and documents." },
      { title: "Safety incident analysis", text: "Finds patterns across near-miss and incident reports." },
    ],
    ontology: ["Asset, line, sensor", "Work order & failure mode", "BOM & part", "ISO 15926 alignment"],
    experience: ["Dealer and distributor portals", "Field service apps", "Customer service journeys"],
    quality: ["IoT integration testing", "Portal performance testing", "Offline field-app testing"],
  },
  {
    slug: "education",
    name: "Education & EdTech",
    icon: "bi-mortarboard",
    summary: "Tutoring assistants, admissions agents, academic knowledge books and LMS experience.",
    headline: "AI and digital experiences for schools, universities, academies and EdTech platforms.",
    context:
      "Institutions run on admissions, timetables, fees, content and parent communication. GoClever has built institute management and learning platforms, and now adds AI that supports teachers, students and administrators responsibly.",
    ai: [
      { title: "Student help desk", text: "Answers fees, timetable and policy questions 24×7." },
      { title: "Tutoring assistant", text: "Explains concepts from the approved syllabus and course material." },
      { title: "Admissions agent", text: "Guides applicants and checks documents." },
      { title: "Teacher copilot", text: "Drafts lesson plans, quizzes and feedback for teacher review." },
      { title: "Parent communication agent", text: "Personalised progress updates in local languages." },
      { title: "Academic knowledge book", text: "Policies, curricula and handbooks in one searchable place." },
    ],
    ontology: ["Student, course, batch", "Assessment & outcome", "Faculty & timetable", "Fee & scholarship rules"],
    experience: ["LMS usability improvements", "Mobile-first student apps", "Accessible content"],
    quality: ["Exam-day load testing", "LMS regression testing", "Data privacy review"],
  },
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    icon: "bi-cloud",
    summary: "Coding agents, support automation, in-product AI and documentation knowledge books.",
    headline: "Ship faster and support customers better with engineering and product AI.",
    context:
      "Technology companies like Shopify, Uber and Salesforce are embedding agents into their products and their own engineering. We help SaaS teams adopt coding agents safely, automate support from documentation and ship reliable AI features.",
    ai: [
      { title: "Coding agent workflows", text: "Agents that implement, test and review under engineer supervision." },
      { title: "Docs-grounded support", text: "Answers from product docs, release notes and past tickets." },
      { title: "In-product copilot", text: "AI features inside your SaaS, grounded in each customer's data." },
      { title: "Ask-your-data analytics", text: "Natural-language analytics over product and revenue metrics." },
      { title: "Incident assistant", text: "Correlates alerts and drafts post-mortems." },
      { title: "Sales engineering agent", text: "Drafts security questionnaires and RFP answers." },
    ],
    ontology: ["Account, workspace, user", "Feature & plan", "Ticket & incident", "Usage metrics"],
    experience: ["Onboarding and activation", "In-app guidance", "Pricing page conversion"],
    quality: ["Test automation in CI", "API contract testing", "AI feature evaluation"],
  },
  {
    slug: "logistics",
    name: "Logistics & Mobility",
    icon: "bi-truck",
    summary: "Exception agents, driver assistants, customer tracking and route knowledge.",
    headline: "Keep shipments, fleets and customers moving with AI-assisted operations.",
    context:
      "Logistics runs on exceptions — delays, damages, address issues and capacity gaps. AI agents that watch operational data and act through approved tools reduce manual chasing and improve customer communication.",
    ai: [
      { title: "Shipment exception agent", text: "Detects delays and triggers recovery actions." },
      { title: "Customer tracking assistant", text: "Proactive WhatsApp updates and rescheduling." },
      { title: "Driver assistant", text: "Voice guidance on SOPs, documents and incidents." },
      { title: "Freight document agent", text: "Extracts and validates invoices, e-way bills and PODs." },
      { title: "Capacity planning insights", text: "Explains demand and capacity trends." },
      { title: "Claims & damage agent", text: "Gathers evidence and drafts claim responses." },
    ],
    ontology: ["Shipment, consignment, route", "Vehicle & driver", "Hub & warehouse", "SLA rules"],
    experience: ["Tracking page clarity", "Delivery slot selection", "Driver app usability"],
    quality: ["GPS and offline testing", "Peak-load testing", "Integration testing with carriers"],
  },
  {
    slug: "public-sector",
    name: "Government & Public Services",
    icon: "bi-building",
    summary: "Citizen assistants, grievance agents and multilingual service portals.",
    headline: "Accessible, multilingual digital services and responsible AI for citizens.",
    context:
      "Citizens expect public services to be as easy as consumer apps. GoClever has built citizen complaint management apps and brings multilingual assistants, grievance automation and accessible design to public bodies.",
    ai: [
      { title: "Citizen help assistant", text: "Scheme, certificate and service guidance in local languages." },
      { title: "Grievance triage agent", text: "Classifies and routes complaints to the right department." },
      { title: "Document verification agent", text: "Checks applications and flags missing items." },
      { title: "Officer knowledge book", text: "Rules, circulars and procedures in one searchable place." },
      { title: "Field inspection assistant", text: "Guided checklists and photo evidence capture." },
      { title: "Public feedback insights", text: "Themes and hotspots from citizen feedback." },
    ],
    ontology: ["Citizen, application, scheme", "Department & jurisdiction", "Grievance & SLA", "Eligibility rules"],
    experience: ["Accessible portals (WCAG 2.2)", "Vernacular interfaces", "Low-bandwidth design"],
    quality: ["Accessibility audits", "Security review", "Load testing for deadlines"],
  },
];

export const industries: Section = {
  slug: "industries",
  name: "Industries",
  navLabel: "Industries",
  icon: "bi-buildings",
  tagline: "AI integration, consumer experience and product quality for your industry",
  description: "Industry-specific AI use cases, ontology starting points, experience improvements and quality focus areas.",
  pages: [
    {
      slug: "",
      title: "Industries We Serve",
      menuLabel: "All industries",
      icon: "bi-buildings",
      summary: "Industry-specific AI, experience and quality playbooks.",
      headline: "Industry-specific playbooks for AI integration, consumer experience and product quality.",
      blocks: [
        {
          type: "features",
          title: "Choose your industry",
          cols: 4,
          items: list.map((i) => ({ icon: i.icon, title: i.name, text: i.summary, href: `/industries/${i.slug}` })),
        },
      ],
    },
    ...list.map(industryPage),
  ],
};
