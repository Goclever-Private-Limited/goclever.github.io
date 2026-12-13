import type { BookingKey } from "./content/types";

/**
 * Expert-meeting booking configuration.
 *
 * Fees here are DISPLAY values only. The amount actually charged is decided
 * server-side by the PayU hash service (integrations/payu-worker), which must
 * hold the same plan table — never trust an amount sent from the browser.
 */
export type Plan = {
  key: BookingKey;
  code: string;
  name: string;
  short: string;
  icon: string;
  fee: number;
  durationMin: number;
  covers: string[];
  topics: string[];
  askUrl: boolean;
};

export const plans: Record<BookingKey, Plan> = {
  "ai-integration": {
    key: "ai-integration",
    code: "AI",
    name: "AI Integration Strategy Session",
    short: "AI Integration",
    icon: "bi-stars",
    fee: 4999,
    durationMin: 60,
    covers: [
      "AI readiness review of your teams, data and systems",
      "Top 3 use cases ranked by value and feasibility",
      "Knowledge Book and ontology starting plan",
      "Recommended models, harness and rough budget",
    ],
    topics: [
      "Organisation-wide AI strategy",
      "Knowledge Book / internal knowledge base",
      "Ontology & knowledge graph",
      "Agent teams for a department",
      "AI for management & leadership",
      "Model selection & private deployment",
      "AI security & governance",
    ],
    askUrl: false,
  },
  "consumer-experience": {
    key: "consumer-experience",
    code: "CX",
    name: "Consumer App Experience Review",
    short: "Consumer App Experience",
    icon: "bi-phone-vibrate",
    fee: 2999,
    durationMin: 45,
    covers: [
      "Live walkthrough of your app with a UX and engineering expert",
      "Top friction points in onboarding, search and checkout",
      "Quick wins you can ship in 30 days",
      "Recommended next steps and effort estimate",
    ],
    topics: [
      "UX audit & redesign",
      "Performance & crashes",
      "Onboarding & retention",
      "Checkout & payments",
      "AI features for our app",
      "Accessibility",
    ],
    askUrl: true,
  },
  "product-consulting": {
    key: "product-consulting",
    code: "QA",
    name: "Product Quality Consultation",
    short: "QA & Product Consulting",
    icon: "bi-clipboard2-check",
    fee: 2999,
    durationMin: 45,
    covers: [
      "Review of your product, release process and known issues",
      "Risk-based test scope for the end-to-end report",
      "Automation, performance and security recommendations",
      "Fixed-price proposal for the full engagement",
    ],
    topics: [
      "Full end-to-end user journey report",
      "Functional & regression testing",
      "Test automation",
      "Performance & load testing",
      "Security & privacy review",
      "AI feature evaluation",
    ],
    askUrl: true,
  },
};

export const planList = Object.values(plans);

/** Meeting slots in IST, Monday–Saturday. */
export const timeSlots = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

export const companySizes = ["1–50", "51–200", "201–1,000", "1,001–5,000", "5,000+"];

export const meetingModes = ["Google Meet", "Microsoft Teams", "Zoom", "Phone call", "In person (Pune)"];

/** Booking is possible from tomorrow up to this many days ahead. */
export const BOOKING_WINDOW_DAYS = 45;

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

/**
 * Payment configuration (public, build-time). See .env.example.
 *  - PUBLIC_PAYU_MODE: "test" | "live" — which PayU endpoint the hash service targets.
 *  - PUBLIC_PAYU_HASH_ENDPOINT: URL of the serverless hash service. When set, checkout
 *    posts to PayU's hosted checkout with a server-generated hash (recommended).
 *  - PUBLIC_PAYU_LINK_AI / _CX / _QA: optional PayU payment links (no server needed).
 *  - PUBLIC_PAYU_DEMO: "true" enables a simulated sandbox checkout (always on in dev).
 */
export const paymentConfig = {
  mode: (import.meta.env.PUBLIC_PAYU_MODE ?? "test") as "test" | "live",
  hashEndpoint: (import.meta.env.PUBLIC_PAYU_HASH_ENDPOINT ?? "") as string,
  links: {
    AI: (import.meta.env.PUBLIC_PAYU_LINK_AI ?? "") as string,
    CX: (import.meta.env.PUBLIC_PAYU_LINK_CX ?? "") as string,
    QA: (import.meta.env.PUBLIC_PAYU_LINK_QA ?? "") as string,
  } as Record<string, string>,
  demo: import.meta.env.DEV || import.meta.env.PUBLIC_PAYU_DEMO === "true",
};
