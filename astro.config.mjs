// @ts-check
import { defineConfig } from "astro/config";
import bootstrapIconsSubset from "./scripts/bootstrap-icons-subset.mjs";

export default defineConfig({
  site: "https://goclever.in",
  integrations: [bootstrapIconsSubset()],
});
