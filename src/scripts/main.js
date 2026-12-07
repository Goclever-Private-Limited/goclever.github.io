import Swiper from "swiper";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import AOS from "aos";
import GLightbox from "glightbox";
import Isotope from "isotope-layout";

const $ = (selector, all = false) =>
  all ? [...document.querySelectorAll(selector)] : document.querySelector(selector);

const on = (type, selector, listener, all = false) => {
  const els = $(selector, all);
  if (!els) return;
  if (all) els.forEach((el) => el.addEventListener(type, listener));
  else els.addEventListener(type, listener);
};

const onScroll = (listener) => document.addEventListener("scroll", listener);

// Active nav link on scroll
const navLinks = $("#navbar .scrollto", true);
const updateActiveNav = () => {
  const position = window.scrollY + 200;
  navLinks.forEach((link) => {
    if (!link.hash) return;
    const section = $(link.hash);
    if (!section) return;
    const active = position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight;
    link.classList.toggle("active", active);
  });
};
window.addEventListener("load", updateActiveNav);
onScroll(updateActiveNav);

// Smooth scroll accounting for the fixed header
const scrollTo = (selector) => {
  const header = $("#header");
  const target = $(selector);
  if (!header || !target) return;
  window.scrollTo({ top: target.offsetTop - header.offsetHeight, behavior: "smooth" });
};

// Sticky header
const header = $("#header");
if (header) {
  const headerTop = header.offsetTop;
  const next = header.nextElementSibling;
  const updateHeader = () => {
    const stuck = headerTop - window.scrollY <= 0;
    header.classList.toggle("fixed-top", stuck);
    next?.classList.toggle("scrolled-offset", stuck);
  };
  window.addEventListener("load", updateHeader);
  onScroll(updateHeader);
}

// Back to top
const backToTop = $(".back-to-top");
if (backToTop) {
  const updateBackToTop = () => backToTop.classList.toggle("active", window.scrollY > 100);
  window.addEventListener("load", updateBackToTop);
  onScroll(updateBackToTop);
}

// Mobile nav
on("click", ".mobile-nav-toggle", function () {
  $("#navbar").classList.toggle("navbar-mobile");
  this.classList.toggle("bi-list");
  this.classList.toggle("bi-x");
  this.setAttribute("aria-expanded", String(this.classList.contains("bi-x")));
});

on(
  "click",
  ".navbar .dropdown > a",
  function (e) {
    if ($("#navbar").classList.contains("navbar-mobile")) {
      e.preventDefault();
      this.nextElementSibling.classList.toggle("dropdown-active");
    }
  },
  true,
);

on(
  "click",
  ".scrollto",
  function (e) {
    if (!this.hash || !$(this.hash)) return;
    e.preventDefault();
    const navbar = $("#navbar");
    if (navbar.classList.contains("navbar-mobile")) {
      navbar.classList.remove("navbar-mobile");
      const toggle = $(".mobile-nav-toggle");
      toggle.classList.add("bi-list");
      toggle.classList.remove("bi-x");
      toggle.setAttribute("aria-expanded", "false");
    }
    scrollTo(this.hash);
  },
  true,
);

window.addEventListener("load", () => {
  if (window.location.hash && $(window.location.hash)) scrollTo(window.location.hash);
});

// Sliders
const autoplay = { delay: 5000, disableOnInteraction: false };
const pagination = { el: ".swiper-pagination", type: "bullets", clickable: true };

new Swiper(".hero-slider", {
  modules: [Autoplay, EffectFade],
  speed: 1000,
  loop: true,
  effect: "fade",
  autoplay,
});

new Swiper(".clients-slider", {
  modules: [Autoplay, Pagination],
  speed: 400,
  loop: true,
  autoplay,
  slidesPerView: "auto",
  pagination,
  breakpoints: {
    320: { slidesPerView: 2, spaceBetween: 20 },
    480: { slidesPerView: 3, spaceBetween: 20 },
    640: { slidesPerView: 4, spaceBetween: 20 },
    992: { slidesPerView: 6, spaceBetween: 20 },
  },
});

// Portfolio filter + lightbox
window.addEventListener("load", () => {
  const container = $(".portfolio-container");
  if (container) {
    const iso = new Isotope(container, { itemSelector: ".portfolio-item", layoutMode: "fitRows" });
    const filters = $("#portfolio-flters li", true);
    filters.forEach((filter) => {
      filter.addEventListener("click", (e) => {
        e.preventDefault();
        filters.forEach((f) => f.classList.remove("filter-active"));
        filter.classList.add("filter-active");
        iso.arrange({ filter: filter.getAttribute("data-filter") });
        iso.once("arrangeComplete", () => AOS.refresh());
      });
    });
  }
});

GLightbox({ selector: ".portfolio-lightbox" });

// Contact form: opens the visitor's mail client with the message prefilled
const form = $("#contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = String(data.get("subject") ?? "");
    const body = `Name: ${data.get("name") ?? ""}\nEmail: ${data.get("email") ?? ""}\n\n${data.get("message") ?? ""}`;
    const to = form.dataset.to ?? "";
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector(".sent-message")?.classList.add("d-block");
  });
}

// Animate on scroll
window.addEventListener("load", () => {
  AOS.init({ duration: 1000, easing: "ease-in-out", once: true, mirror: false });
});
