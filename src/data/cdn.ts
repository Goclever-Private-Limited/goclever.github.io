/**
 * Third-party libraries served from the jsDelivr CDN (https://www.jsdelivr.com) rather than
 * bundled from node_modules.
 *
 * - Versions are pinned, so jsDelivr serves each file as immutable with a one-year cache
 *   (GitHub Pages only allows ten minutes for our own files).
 * - Every file carries a Subresource Integrity hash: the browser refuses a copy that does not
 *   match, so a compromised CDN cannot inject code. Load them with crossorigin="anonymous".
 *
 * To upgrade a library, change its version below and recompute the hash:
 *   curl -sL <href> | openssl dgst -sha384 -binary | openssl base64 -A
 */
export interface CdnAsset {
  href: string;
  integrity: string;
}

export const CDN_ORIGIN = "https://cdn.jsdelivr.net";

const npm = (path: string, sha384: string): CdnAsset => ({
  href: `${CDN_ORIGIN}/npm/${path}`,
  integrity: `sha384-${sha384}`,
});

/** Stylesheets every page needs, in cascade order (site CSS is loaded after these). */
export const globalStyles: CdnAsset[] = [
  npm("bootstrap@5.3.9/dist/css/bootstrap.min.css", "yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"),
  npm("aos@2.3.4/dist/aos.css", "/rJKQnzOkEo+daG0jMjU1IwwY9unxt1NBw3Ef2fmOJ3PW/TfAg2KXVoWwMZQZtw9"),
];

/*
 * Web fonts: Fontsource variable fonts (https://fontsource.org) from jsDelivr.
 * The @font-face rules are written inline in Base.astro rather than loading Fontsource's
 * stylesheets, which saves four render-blocking requests and lets the main files be
 * preloaded. Only the latin and latin-ext subsets are declared (latin-ext covers ₹).
 * Metric-matched fallbacks for these families live in src/styles/font-fallbacks.css.
 */
const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const LATIN_EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

interface WebFont {
  family: string;
  pkg: string;
  version: string;
  style: "normal" | "italic";
  weight: string;
  /** Preload the latin file: used above the fold on every page. */
  preload: boolean;
}

const webFonts: WebFont[] = [
  { family: "Open Sans Variable", pkg: "open-sans", version: "5.3.1", style: "normal", weight: "300 800", preload: true },
  { family: "Open Sans Variable", pkg: "open-sans", version: "5.3.1", style: "italic", weight: "300 800", preload: false },
  { family: "Raleway Variable", pkg: "raleway", version: "5.3.1", style: "normal", weight: "100 900", preload: true },
  { family: "Montserrat Variable", pkg: "montserrat", version: "5.3.1", style: "normal", weight: "100 900", preload: true },
];

const fontUrl = (f: WebFont, subset: "latin" | "latin-ext") =>
  `${CDN_ORIGIN}/npm/@fontsource-variable/${f.pkg}@${f.version}/files/${f.pkg}-${subset}-wght-${f.style}.woff2`;

/** Font files to preload on every page. */
export const fontPreloads: string[] = webFonts.filter((f) => f.preload).map((f) => fontUrl(f, "latin"));

/** @font-face rules for every web font, to inline in the page head. */
export const fontFaceCss: string = webFonts
  .flatMap((f) =>
    ([["latin-ext", LATIN_EXT], ["latin", LATIN]] as const).map(
      ([subset, range]) =>
        `@font-face{font-family:"${f.family}";font-style:${f.style};font-display:swap;font-weight:${f.weight};` +
        `src:url(${fontUrl(f, subset)}) format("woff2-variations");unicode-range:${range}}`,
    ),
  )
  .join("\n");

/** Animate-on-scroll: used on every page, exposes window.AOS. */
export const aosJs = npm("aos@2.3.4/dist/aos.js", "n1AULnKdMJlK1oQCLNDL9qZsDgXtH6jRYFCpBtWFc+a9Yve0KSoMn575rk755NJZ");

/** Technology slider (service pages): exposes window.Swiper with all modules. */
export const swiperCss = npm("swiper@14.5.0/swiper-bundle.min.css", "fUnAtQPxQ7U5dhcUbIzJm5V3AGnYQhtrktokNKYScpmqJjw/hepx4WQeyLnYDLbt");
export const swiperJs = npm("swiper@14.5.0/swiper-bundle.min.js", "rnalo01fNoZA3sGRvx+gKm85r3QtYc3t9NxUIBih/L+zZ37kxQY8Ry8lRB5+GDyQ");

/** Portfolio lightbox: exposes window.GLightbox. */
export const glightboxCss = npm("glightbox@3.3.1/dist/css/glightbox.min.css", "GPAzSuZc0kFvdIev6wm9zg8gnafE8tLso7rsAYQfc9hAdWCpOcpcNI5W9lWkYcsd");
export const glightboxJs = npm("glightbox@3.3.1/dist/js/glightbox.min.js", "MZZbZ6RXJudK43v1qY1zOWKOU2yfeBPatuFoKyHAaAgHTUZhwblRTc9CphTt4IGQ");

/** Portfolio filter grid: exposes window.Isotope. */
export const isotopeJs = npm("isotope-layout@3.0.6/dist/isotope.pkgd.min.js", "vtH+5pZsjdWxaTWlFSCrWM6i0TIG0HKOqJbPo91LB35dvWpVzuWdJeVoNweP+eoY");
