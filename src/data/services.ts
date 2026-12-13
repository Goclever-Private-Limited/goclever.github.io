export type ServiceFeature = {
  icon: string;
  title: string;
  text: string;
};

export type Service = {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  intro: string;
  features: ServiceFeature[];
  tech: string[];
};

export const services: Service[] = [
  {
    slug: "web-app-development",
    icon: "bi-phone",
    title: "Web & Mobile App Development",
    tagline: "Cross-platform apps and responsive websites, shipped end to end",
    intro:
      "We design, build and maintain the digital products people use every day — Flutter apps, Angular web applications backed by FastAPI and Go services, delivered by one team from first sketch to launch and beyond.",
    features: [
      {
        icon: "bi-phone",
        title: "Mobile apps",
        text: "Cross-platform Flutter apps with one clean codebase for Android and iOS — booking, ordering, matchmaking, citizen services and more.",
      },
      {
        icon: "bi-layout-text-window-reverse",
        title: "Web apps & portals",
        text: "Responsive web applications and portals built on Angular with FastAPI and Go backends — clean, dependable code.",
      },
      {
        icon: "bi-diagram-3",
        title: "End-to-end delivery",
        text: "Requirements, design, development, testing and deployment handled by a single accountable team.",
      },
      {
        icon: "bi-arrow-repeat",
        title: "Maintenance & upgrades",
        text: "Ongoing fixes, feature additions and platform upgrades long after launch day.",
      },
    ],
    tech: ["angular", "flutter", "fastapi", "golang", "aws"],
  },
  {
    slug: "custom-business-software",
    icon: "bi-shop",
    title: "Custom Software for Business",
    tagline: "Workflow software and internal tools built around how your organisation works",
    intro:
      "Every organisation runs on workflows — approvals, bookings, registers, service requests and field operations. We build business applications and internal tools that make them faster, auditable and AI-ready, for a single team or an entire enterprise.",
    features: [
      {
        icon: "bi-window-stack",
        title: "Internal tools & portals",
        text: "Admin panels, employee portals and dashboards that replace spreadsheets and email chains.",
      },
      {
        icon: "bi-diagram-2",
        title: "Workflow automation",
        text: "Approvals, routing and notifications — with AI assistance where it saves real time.",
      },
      {
        icon: "bi-people",
        title: "Citizen & community apps",
        text: "Grievance, complaint and community apps that connect citizens and members with public bodies and institutions.",
      },
      {
        icon: "bi-sliders",
        title: "Tailored workflows",
        text: "Software shaped around how your business actually works — not the other way round.",
      },
    ],
    tech: ["fastapi", "gin", "angular"],
  },
  {
    slug: "ecommerce-solutions",
    icon: "bi-cart3",
    title: "E-commerce & Online Stores",
    tagline: "Stores that sell, ship and settle without drama",
    intro:
      "From catalogue to checkout to delivery, we build online stores that are easy for your customers to buy from and easy for you to run.",
    features: [
      {
        icon: "bi-shop-window",
        title: "Storefront & catalogue",
        text: "Fast, mobile-friendly storefronts with clean product catalogues and search.",
      },
      {
        icon: "bi-credit-card-2-front",
        title: "Payments & checkout",
        text: "Secure payment gateway integration with GST-ready invoicing.",
      },
      {
        icon: "bi-box-seam",
        title: "Inventory & orders",
        text: "Stock, orders and fulfilment managed from one simple admin panel.",
      },
      {
        icon: "bi-scooter",
        title: "Delivery & ordering",
        text: "Food ordering, delivery flows and store-locator experiences for brands, retailers and restaurants.",
      },
    ],
    tech: ["angular", "fastapi", "gin", "aws"],
  },
  {
    slug: "education-platforms",
    icon: "bi-mortarboard",
    title: "Education & Institutions",
    tagline: "Software that helps academies and institutions run their day",
    intro:
      "Institutes juggle admissions, fees, classes, exams and parents every single day. We build the platforms that hold all of it together, simply and dependably.",
    features: [
      {
        icon: "bi-bank",
        title: "Institute management",
        text: "Admissions, students, staff, fees and reports in one institute management system.",
      },
      {
        icon: "bi-easel",
        title: "Learning management",
        text: "Courses, lessons, assignments and assessments with a lightweight LMS.",
      },
      {
        icon: "bi-calendar-check",
        title: "Attendance & timetables",
        text: "Daily attendance, timetables and schedules that staff actually keep updated.",
      },
      {
        icon: "bi-chat-heart",
        title: "Parent communication",
        text: "Notices, results and updates that reach parents where they already are — their phones.",
      },
    ],
    tech: ["angular", "flutter", "fastapi", "aws"],
  },
  {
    slug: "cloud-solutions",
    icon: "bi-cloud-check",
    title: "Cloud & Hosting Solutions",
    tagline: "Dependable, correctly-sized infrastructure on AWS",
    intro:
      "Products that people rely on every day need infrastructure that stays up and recovers well. We set up, host and look after cloud infrastructure that is simple to run and correctly sized to what you actually need.",
    features: [
      {
        icon: "bi-cloud-arrow-up",
        title: "Hosting & deployment",
        text: "Websites, apps and APIs deployed on AWS with sensible, automated release pipelines.",
      },
      {
        icon: "bi-lightning-charge",
        title: "Serverless backends",
        text: "FastAPI and Go (Gin) services on AWS with managed data, queues and notifications — without building it all from scratch.",
      },
      {
        icon: "bi-shield-check",
        title: "Monitoring & backups",
        text: "Uptime monitoring, alerts and backups, so problems are found before customers find them.",
      },
      {
        icon: "bi-cash-coin",
        title: "Cost optimisation",
        text: "Right-sized infrastructure you pay for what you use — not what a sales deck promised.",
      },
    ],
    tech: ["aws", "fastapi", "golang"],
  },
  {
    slug: "crm-consulting",
    icon: "bi-people",
    title: "Salesforce & CRM Solutions",
    tagline: "CRMs your team will actually use",
    intro:
      "A CRM only works when your team keeps using it after the consultant leaves. We implement and customise Salesforce around the way your business already works, then train your people to run it themselves.",
    features: [
      {
        icon: "bi-diagram-2",
        title: "Implementation",
        text: "Salesforce setup configured around your sales, service and support processes.",
      },
      {
        icon: "bi-wrench-adjustable",
        title: "Customisation",
        text: "Custom objects, fields, flows and reports that match how your team actually tracks work.",
      },
      {
        icon: "bi-plug",
        title: "Integrations",
        text: "Connect your website, email and other tools so data flows into one place.",
      },
      {
        icon: "bi-mortarboard",
        title: "Training & handover",
        text: "Practical training and documentation so your team runs the CRM without us.",
      },
    ],
    tech: ["salesforce", "angular", "python"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
