import { aiIntegration } from "./ai-integration";
import { consumerExperience } from "./consumer-experience";
import { productConsulting } from "./product-consulting";
import { industries } from "./industries";
import type { Page, Section } from "./types";

/** Every data-driven section, in menu order. */
export const sections: Section[] = [aiIntegration, consumerExperience, productConsulting, industries];

/** The three bookable GoClever service verticals. */
export const verticals = [aiIntegration, consumerExperience, productConsulting];

export const pageHref = (section: Section, page: Page) => (page.slug ? `/${section.slug}/${page.slug}` : `/${section.slug}`);

export { aiIntegration, consumerExperience, productConsulting, industries };
