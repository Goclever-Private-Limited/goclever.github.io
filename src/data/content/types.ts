/**
 * Content model for the data-driven marketing pages.
 * Every vertical page is a list of blocks rendered by `components/blocks/Blocks.astro`.
 */

export type Feature = {
  icon: string;
  title: string;
  text: string;
  points?: string[];
  href?: string;
};

export type Step = { title: string; text: string; duration?: string };

export type Company = { name: string; sector: string; initiative: string; lesson: string };

export type Department = {
  id: string;
  icon: string;
  name: string;
  summary: string;
  agents: { name: string; text: string }[];
  sources: string[];
  kpis: string[];
  humanCheckpoint: string;
};

export type Faq = { q: string; a: string };

export type Block =
  | {
      type: "intro";
      eyebrow?: string;
      title: string;
      paragraphs: string[];
      points?: string[];
      aside?: { title: string; items: string[] };
    }
  | { type: "features"; id?: string; title: string; subtitle?: string; items: Feature[]; cols?: 2 | 3 | 4; tone?: "light" | "tint" | "dark" }
  | { type: "steps"; id?: string; title: string; subtitle?: string; items: Step[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "table"; id?: string; title: string; subtitle?: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "companies"; id?: string; title: string; subtitle?: string; items: Company[]; note?: string }
  | { type: "chips"; id?: string; title: string; subtitle?: string; groups: { label: string; icon?: string; items: string[] }[] }
  | { type: "departments"; title: string; subtitle?: string; items: Department[] }
  | { type: "checklist"; id?: string; title: string; subtitle?: string; columns: { title: string; items: string[] }[] }
  | { type: "quote"; text: string; by: string }
  | { type: "faq"; title?: string; items: Faq[] }
  | { type: "cta"; title: string; text: string };

export type Page = {
  /** URL segment under the section; empty string for the section overview. */
  slug: string;
  title: string;
  menuLabel: string;
  icon: string;
  /** Short line used on cards, menus and meta description. */
  summary: string;
  /** Page header subtitle. */
  headline: string;
  blocks: Block[];
  /** Optional nested menu items shown as a sub-submenu in the header. */
  anchors?: { label: string; id: string }[];
};

export type BookingKey = "ai-integration" | "consumer-experience" | "product-consulting";

export type Section = {
  slug: string;
  name: string;
  navLabel: string;
  icon: string;
  tagline: string;
  description: string;
  booking?: BookingKey;
  pages: Page[];
};
