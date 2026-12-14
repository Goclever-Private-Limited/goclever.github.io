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
  npm("@fontsource-variable/open-sans@5.3.1/wght.css", "gtn5ODU7MqEpwgWHXhhiA1sc/jGmvvt15GXX5BlSr3uxJU/rld2PxQfZlqt1LBZe"),
  npm("@fontsource-variable/open-sans@5.3.1/wght-italic.css", "gIG7s/eR+OYmGUtzDEo1FUy21BIcxa1zrDQRD7fnaYrLfFnNexcTydO9gB033b9b"),
  npm("@fontsource-variable/raleway@5.3.1/wght.css", "To50rBKI9fv4VAmSed/lC85/jvUPHKoY5vwGF+2FmFOsGfPIPjZQ5fFhucGzKryX"),
  npm("@fontsource-variable/montserrat@5.3.1/wght.css", "8jDOv+ApqxPcTcTiickyn3l0lr/mHWtyOHCPEt1u4BpmwMPabmeiJ4CzYRHuAb4w"),
  npm("bootstrap@5.3.9/dist/css/bootstrap.min.css", "yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"),
  npm("aos@2.3.4/dist/aos.css", "/rJKQnzOkEo+daG0jMjU1IwwY9unxt1NBw3Ef2fmOJ3PW/TfAg2KXVoWwMZQZtw9"),
];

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
