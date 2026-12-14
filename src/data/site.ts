import { sections, pageHref } from "./content";

export const site = {
  name: "Go Clever Pvt Ltd",
  brand: "GoClever",
  cin: "U62011PN2026PTC263084",
  title: "GoClever — AI Integration Partner for Enterprises",
  titleSuffix: "GoClever · AI Integration Partner for Enterprises",
  description:
    "We organise company knowledge into a governed Knowledge Book, design enterprise ontologies and deploy AI agent teams for every department — plus consumer app experience improvement and end-to-end product QA consulting.",
  footerAbout:
    "GoClever is an AI integration partner for enterprises. We build Knowledge Books, ontologies and AI agent teams, improve consumer app experiences, and deliver independent end-to-end product quality reports.",
  keywords:
    "AI integration partner for enterprises, enterprise AI, AI agents, AI agent teams, knowledge base, knowledge book, enterprise ontology, knowledge graph, GraphRAG, LLM integration, Claude, GPT, Gemini, Llama, open-source AI, consumer app experience, UX audit, QA testing, end-to-end testing report, GoClever, Go Clever, Pune, India",
  email: "office@goclever.in",
  phone: "+91 2079685672",
  phoneHref: "+912079685672",
  whatsapp: "+91-7000872216",
  /** wa.me deep link (digits only) with a prefilled greeting. */
  whatsappHref: `https://wa.me/917000872216?text=${encodeURIComponent("Hi GoClever, I would like to talk to an expert.")}`,
  address: "401 Silviana, SpaceX Cowork, S No 33/2/71, Pancard Road, Haveli, Baner, Pune - 411045, Maharashtra",
  mapSrc:
    "https://maps.google.com/maps?q=401%20Pancard%20Road%2C%20Haveli%2C%20S%20No%2033/2/71%20Silviana%20Flat%2C%20Baner%20Gaon%2C%20Pune%20-%20411045%2C%20Maharashtra&z=16&output=embed",
  mapLink: "https://maps.app.goo.gl/QZbsK842rHCDjNjx5",
};

export type NavChild = { label: string; href: string; children?: NavChild[] };

export type NavItem = NavChild;

const sectionNav = (index: number): NavItem => {
  const section = sections[index];
  return {
    label: section.navLabel,
    href: `/${section.slug}`,
    children: section.pages.map((page) => ({
      label: page.menuLabel,
      href: pageHref(section, page),
      children: page.anchors?.map((a) => ({ label: a.label, href: `${pageHref(section, page)}#${a.id}` })),
    })),
  };
};

export const companyLinks: NavChild[] = [
  { label: "About GoClever", href: "/about" },
  { label: "Why GoClever", href: "/why-goclever" },
  { label: "Engagement Models", href: "/engagement-models" },
  { label: "Engineering Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Academy", href: "/academy" },
  { label: "Career", href: "/career" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const nav: NavItem[] = [
  sectionNav(0),
  sectionNav(1),
  sectionNav(2),
  sectionNav(3),
  { label: "Insights", href: "/blog" },
  { label: "Company", href: "/about", children: companyLinks },
];

export const bookNav: NavItem = {
  label: "Book an Expert",
  href: "/book",
  children: [
    { label: "AI Integration Strategy", href: "/book/ai-integration" },
    { label: "Consumer App Experience", href: "/book/consumer-experience" },
    { label: "QA & Product Consulting", href: "/book/product-consulting" },
  ],
};

export const importantLinks: NavChild[] = [
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const aboutPoints = [
  "30+ Projects",
  "5+ different digital platforms",
  "100+ satisfied vendors and their customers",
  "20+ different clients and customers",
];

export const technologies = [
  "angular",
  "flutter",
  "dart",
  "golang",
  "gin",
  "fastapi",
  "python",
  "django",
  "typescript",
  "javascript",
  "aws",
  "salesforce",
];

export type PortfolioFilter = "web" | "app" | "card" | "ai";

export const portfolio: {
  image: string;
  alt: string;
  title: string;
  type: string;
  filter: PortfolioFilter;
  /** Live link; omit for products without a public URL. */
  url?: string;
  width?: number;
  height?: number;
}[] = [
  { image: "ai-headcount", alt: "Office Head Count AI dashboard with live camera occupancy counts", title: "Office Head Count AI", type: "AI · Computer Vision", filter: "ai", width: 1200, height: 900 },
  { image: "ai-mediscan", alt: "MediScan Entry app reading a medicine strip into stock", title: "MediScan Entry", type: "AI · Vision OCR", filter: "ai", width: 1200, height: 900 },
  { image: "ai-mandi-forecast", alt: "Mandi Bhav AI crop price forecast dashboard", title: "Mandi Bhav AI", type: "AI · Time-Series Forecasting", filter: "ai", width: 1200, height: 900 },
  { image: "api-deployer", alt: "API Deployer deployment dashboard", title: "API Deployer", type: "Web Platform · DevOps", filter: "web", width: 1200, height: 900 },
  { image: "goclever-academy", alt: "GoClever Academy learning app screens", title: "GoClever Academy App", type: "App", filter: "app", url: "/academy", width: 1200, height: 900 },
  { image: "life-checker", alt: "Life Checker app screens", title: "Life Checker App", type: "App", filter: "app", width: 1200, height: 900 },
  { image: "card-circle", alt: "Card Circle digital visiting card app screens", title: "Card Circle App", type: "App", filter: "app", width: 1200, height: 900 },
  { image: "ajobs", alt: "Anandam Jobs", title: "Anandam Jobs", type: "Web Portal", filter: "web", url: "https://anandamjobs.com" },
  { image: "cowin", alt: "Cowin App", title: "Cowin App, Vaccine auto booking App", type: "App", filter: "app", url: "https://cowin.goclever.in" },
  { image: "dineinme", alt: "Dine In Me", title: "Dine In Me", type: "App and Web", filter: "card", url: "https://dineinme.com", width: 1200, height: 900 },
  { image: "eagroshop", alt: "Eagroshop", title: "E Commerce Web Site", type: "Web Portal", filter: "web", url: "https://eagroshop.com" },
  { image: "ecampusips", alt: "ecampusips", title: "Institute Management System", type: "App and Web", filter: "card", url: "https://ecampusips.in" },
  { image: "kkmasale", alt: "KK Masale", title: "KK Masale", type: "App", filter: "app", url: "https://kkmasale.com" },
  { image: "mcnarkhed", alt: "Complaint Management System", title: "Narkhed Citizen App", type: "App", filter: "app", url: "https://mcnarkhed.org" },
  { image: "mportal", alt: "Matrimony App", title: "Matrimony App", type: "App", filter: "app", url: "https://mportal.goclever.in" },
  { image: "mysalon", alt: "Salon Assist", title: "Salon & Spa Assistant App", type: "Web and App", filter: "card", url: "https://lms.ecampusips.in" },
];

export const team: {
  name: string;
  role: string;
  /** One-line description of what this person owns for clients. */
  summary: string;
  /** The GoClever vertical this person leads. */
  practice: { label: string; href: string };
  image: string;
  linkedin?: string;
}[] = [
  {
    name: "Ritwik Singh",
    role: "AI Business Strategy Expert",
    summary: "Turns business goals into an AI roadmap leadership can fund: where AI pays back, what to build first and how to measure it.",
    practice: { label: "AI Integration Partner", href: "/ai-integration" },
    image: "ritwik.webp",
  },
  {
    name: "Gitesh Sharma",
    role: "AI Systems Engineering Expert",
    summary: "Engineers the agents, retrieval pipelines and app integrations that put AI inside the products your customers use every day.",
    practice: { label: "Consumer App Experience", href: "/consumer-experience" },
    image: "gitesh.webp",
    linkedin: "https://www.linkedin.com/in/gitesh-sharma15",
  },
  {
    name: "Nidhi Soni",
    role: "Quality Assurance Expert",
    summary: "Runs your product through every real user journey, across devices, networks and edge cases, and reports what breaks, its impact and the fix.",
    practice: { label: "Product Quality Consultancy", href: "/product-consulting" },
    image: "nidhi.webp",
    linkedin: "https://www.linkedin.com/in/nidhi-soni-6a4719132/",
  },
];

export const mission = {
  title: "Our Mission",
  text: "GoClever helps organisations put AI and digital products to work where it counts. We organise company knowledge into a governed Knowledge Book and deploy AI agent teams for every department, management and employee; we make consumer apps faster, simpler and more rewarding to use; and we independently test live products end to end so leaders know exactly how they perform for real users. An engagement succeeds when it shows up in numbers the business already tracks — hours saved, conversions gained, incidents avoided and defects caught before customers find them.",
};

export const vision = {
  title: "Our Vision",
  text: "To be the partner organisations trust to make AI work for every team and every customer — on their knowledge, their tools and their terms. We see every company becoming AI-native: knowledge that is organised and governed, agents that work alongside people with clear permissions, products customers enjoy using, and quality proven with evidence rather than assumed. Built from India for organisations everywhere, on open-source foundations and the best mainstream models, with nothing locked in.",
};

export const commitments = [
  { icon: "bi-bullseye", title: "Outcome-led", text: "Every engagement is tied to a KPI the business already tracks." },
  { icon: "bi-shuffle", title: "Model-agnostic", text: "The right mainstream or open-source model per task, with no vendor lock-in." },
  { icon: "bi-shield-lock", title: "Secure by design", text: "Least-privilege access, audit trails and data that stays under your control." },
  { icon: "bi-clipboard-data", title: "Evidence over opinion", text: "Measured results, independent testing and honest reporting." },
];
