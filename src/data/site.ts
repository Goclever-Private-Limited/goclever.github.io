export const site = {
  name: "Go Clever Pvt Ltd",
  cin: "U62011PN2026PTC263084",
  title: "Go Clever Pvt Ltd",
  description:
    "Go Clever Pvt Ltd builds simple, dependable and safe digital products for individuals, local businesses and institutions across India.",
  keywords: "goclever, go clever, digital products, india, local business, record keeping, learning tools",
  email: "office@goclever.in",
  phone: "+91 2079685672",
  phoneHref: "+912079685672",
  address: "401 Pancard Road, Haveli, S No 33/2/71 Silviana Flat, Baner Gaon, Pune - 411045, Maharashtra",
  mapSrc:
    "https://maps.google.com/maps?q=401%20Pancard%20Road%2C%20Haveli%2C%20S%20No%2033/2/71%20Silviana%20Flat%2C%20Baner%20Gaon%2C%20Pune%20-%20411045%2C%20Maharashtra&z=16&output=embed",
  mapLink: "https://maps.app.goo.gl/QZbsK842rHCDjNjx5",
};

export const nav = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Mission", href: "#mission" },
  { label: "What We Build", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
];

export const heroSlides = ["e", "d", "a", "b", "c"];

export const aboutPoints = [
  "30+ Projects",
  "5+ different digital platforms",
  "100+ satisfied vendors and their customers",
  "20+ different clients and customers",
];

export const services = [
  {
    icon: "bi-journal-text",
    title: "Personal record-keeping & learning",
    text: "Simple tools for individuals to keep their own records and learn at their own pace, so everyday routines take fewer steps.",
  },
  {
    icon: "bi-shop",
    title: "Shops, salons, clinics & restaurants",
    text: "Products for the daily workflows of local businesses, so routine tasks take less time and happen with fewer errors.",
  },
  {
    icon: "bi-mortarboard",
    title: "Academies & institutions",
    text: "Digital tools that help academies and institutions run their day-to-day work smoothly and dependably.",
  },
  {
    icon: "bi-people",
    title: "Societies",
    text: "Straightforward products for the routine tasks that societies handle every day.",
  },
];

export const technologies = [
  "android",
  "angular",
  "aws",
  "django",
  "firebase",
  "ionic",
  "javascript",
  "php",
  "python",
  "salesforce",
  "typescript",
  "wordpress",
];

export type PortfolioFilter = "web" | "app" | "card";

export const portfolio: {
  image: string;
  alt: string;
  title: string;
  type: string;
  filter: PortfolioFilter;
  url: string;
  width?: number;
  height?: number;
}[] = [
  { image: "ajobs", alt: "Anandam Jobs", title: "Anandam Jobs", type: "Web Portal", filter: "web", url: "https://anandamjobs.com" },
  { image: "cowin", alt: "Cowin App", title: "Cowin App, Vaccine auto booking App", type: "App", filter: "app", url: "https://cowin.goclever.in" },
  { image: "dineinme", alt: "Dine In Me", title: "Dine In Me", type: "App and Web", filter: "card", url: "https://dineinme.com", width: 800, height: 391 },
  { image: "eagroshop", alt: "Eagroshop", title: "E Commerce Web Site", type: "Web Portal", filter: "web", url: "https://eagroshop.com" },
  { image: "ecampusips", alt: "ecampusips", title: "Institute Management System", type: "App and Web", filter: "card", url: "https://ecampusips.in" },
  { image: "kkmasale", alt: "KK Masale", title: "KK Masale", type: "App", filter: "app", url: "https://kkmasale.com" },
  { image: "lmsips", alt: "LMS IPS", title: "E Commerce Web Site", type: "Web Portal", filter: "web", url: "https://lms.ecampusips.in" },
  { image: "mcnarkhed", alt: "Complaint Management System", title: "Narkhed Citizen App", type: "App", filter: "app", url: "https://mcnarkhed.org" },
  { image: "mportal", alt: "Matrimony App", title: "Matrimony App", type: "App", filter: "app", url: "https://mportal.goclever.in" },
  { image: "mysalon", alt: "Salon Assist", title: "Salon & Spa Assistant App", type: "Web and App", filter: "card", url: "https://lms.ecampusips.in" },
  { image: "lmsips", alt: "LMS IPS", title: "Library Management System", type: "Web Portal", filter: "web", url: "https://lms.ecampusips.in" },
];

export const team: {
  name: string;
  role: string;
  image: string;
  linkedin?: string;
}[] = [
  { name: "Ritwik Singh", role: "CEO / Co-Founder / Product Owner", image: "team3.webp" },
  { name: "Nidhi Soni", role: "QA Engineer Lead", image: "nidhi.png", linkedin: "https://www.linkedin.com/in/nidhi-soni-6a4719132/" },
  { name: "Anuj Sulakhiya", role: "Full Stack Engineer", image: "team1.jpg" },
  { name: "Gitesh Sharma", role: "Fullstack Software Engineer", image: "team1.jpg", linkedin: "https://www.linkedin.com/in/gitesh-sharma15" },
];

export const mission = {
  title: "Our Mission",
  text: "Goclever builds owned digital products \u2014 personal record-keeping and learning tools, and the daily workflows of local shops, salons, clinics, restaurants, academies, societies and institutions \u2014 so that routine tasks take less time, fewer steps and fewer errors. A Goclever product succeeds when people complete what they came to do, come back and rely on it again. Improving the digital consumer experience in these ordinary moments is the standard against which every product, project and role is judged.",
};

export const vision = {
  title: "Our Vision",
  text: "Goclever aims to become a company that individuals, local businesses and institutions across India can rely on every day for digital products that are simple, dependable and safe. That trust is earned through behaviour the customer can see: products that stay up and recover well, personal and business information that is collected sparingly and protected properly, honest pricing and commitments kept. By compounding this trust across its portfolio, the Company is building a durable, India-first digital business that keeps improving everyday work and life as it grows.",
};

export const commitments = [
  { icon: "bi-lightning-charge", title: "Simple", text: "Routine tasks in less time, fewer steps and fewer errors." },
  { icon: "bi-shield-check", title: "Dependable", text: "Products that stay up and recover well." },
  { icon: "bi-lock", title: "Safe", text: "Personal and business information collected sparingly and protected properly." },
  { icon: "bi-patch-check", title: "Honest", text: "Honest pricing and commitments kept." },
];
