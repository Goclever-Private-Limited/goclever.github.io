import type { Section } from "./types";

export const productConsulting: Section = {
  slug: "product-consulting",
  name: "Product Quality Consultancy",
  navLabel: "QA & Consulting",
  icon: "bi-clipboard2-check",
  tagline: "Independent QA and a full end-to-end report on how your product really performs for users",
  description:
    "Our consultants test your existing website or app the way your customers use it — functional, cross-device, performance, security, accessibility and AI behaviour — and deliver a complete end-to-end report with prioritised fixes.",
  booking: "product-consulting",
  pages: [
    {
      slug: "",
      title: "Product Quality Consultancy",
      menuLabel: "Overview",
      icon: "bi-clipboard2-check",
      summary: "End-to-end QA testing and a full user-journey report for your existing online product.",
      headline:
        "Know exactly how your product behaves for real users — and what to fix first — with an independent, end-to-end quality report.",
      blocks: [
        {
          type: "intro",
          eyebrow: "An outside-in view",
          title: "Your team is too close to the product. We are not.",
          paragraphs: [
            "Internal teams test what they built; customers use it in ways nobody planned. Bugs that only appear on a particular phone, a slow network, an expired session or an unusual payment route quietly cost you customers and reputation.",
            "GoClever's QA consultants run your existing product through every critical user journey — across devices, browsers, networks and edge cases — and deliver a full end-to-end report: what breaks, how often it would affect users, the business impact and the exact steps to fix it.",
          ],
          points: [
            "Independent testing led by our Quality Assurance Expert",
            "Real devices, real networks, real user journeys",
            "Functional, performance, security, accessibility and AI checks",
            "Clear severity, business impact and fix guidance for every issue",
          ],
          aside: {
            title: "Ideal when",
            items: ["Before a major launch or fundraise", "After a redesign or migration", "When ratings or conversions drop", "When users report issues you cannot reproduce", "Before handing over a vendor-built product"],
          },
        },
        {
          type: "features",
          title: "Consulting services",
          cols: 3,
          items: [
            { icon: "bi-check2-square", title: "End-to-end QA testing", text: "Functional, regression, integration and cross-device testing of every key flow.", href: "/product-consulting/qa-testing" },
            { icon: "bi-map", title: "User journey report", text: "The full end-to-end report on how your product performs for real users.", href: "/product-consulting/user-journey-report" },
            { icon: "bi-robot", title: "Test automation", text: "Playwright, Appium and API suites wired into your CI pipeline.", href: "/product-consulting/automation" },
            { icon: "bi-shield-lock", title: "Performance & security", text: "Load testing, OWASP-based security review and privacy checks.", href: "/product-consulting/performance-security" },
            { icon: "bi-cpu", title: "AI feature evaluation", text: "Accuracy, safety and red-team testing for chatbots and AI features.", href: "/product-consulting/ai-evaluation" },
            { icon: "bi-file-earmark-text", title: "Sample report", text: "See the structure and depth of the report you will receive.", href: "/product-consulting/sample-report" },
          ],
        },
        {
          type: "steps",
          title: "How a quality engagement works",
          items: [
            { title: "Scope", duration: "Day 1–2", text: "Agree on platforms, journeys, environments, test accounts and success criteria." },
            { title: "Explore", duration: "Week 1", text: "Exploratory and scripted testing of all critical journeys on real devices." },
            { title: "Stress", duration: "Week 2", text: "Performance, security, accessibility and edge-case testing." },
            { title: "Report", duration: "Week 2–3", text: "Full end-to-end report with severity, impact, evidence and fixes." },
            { title: "Fix & verify", duration: "Optional", text: "We help fix issues and re-test until they are resolved." },
          ],
        },
        {
          type: "faq",
          items: [
            { q: "Do you need access to our source code?", a: "No. Most of the engagement is black-box testing of your live or staging product. Code access helps for automation and root-cause analysis but is optional." },
            { q: "Will testing affect our production users?", a: "We test on staging where possible. In production we use agreed test accounts, avoid load tests and follow your change-window rules." },
            { q: "Can you sign an NDA?", a: "Yes. We sign NDAs and follow your data-handling requirements; test data containing personal information is never retained after the engagement." },
          ],
        },
      ],
    },
    {
      slug: "qa-testing",
      title: "End-to-End QA Testing",
      menuLabel: "End-to-End QA Testing",
      icon: "bi-check2-square",
      summary: "Functional, regression, integration and cross-device testing of every critical flow.",
      headline: "Thorough, structured testing of your product across devices, browsers and real-world conditions.",
      blocks: [
        {
          type: "features",
          title: "Testing types",
          cols: 3,
          items: [
            { icon: "bi-ui-checks", title: "Functional testing", text: "Every feature validated against requirements and expected behaviour." },
            { icon: "bi-arrow-repeat", title: "Regression testing", text: "Make sure new releases do not break what already worked." },
            { icon: "bi-phone", title: "Cross-device & browser", text: "Popular Android and iOS devices, Chrome, Safari, Edge and Firefox." },
            { icon: "bi-plug", title: "API & integration", text: "Payment gateways, SMS/WhatsApp, maps, CRMs and third-party APIs." },
            { icon: "bi-compass", title: "Exploratory testing", text: "Experienced testers hunt for unexpected behaviour and edge cases." },
            { icon: "bi-globe2", title: "Localisation", text: "Translations, number and date formats, and right-to-left where relevant." },
          ],
        },
        {
          type: "chips",
          title: "Test coverage matrix",
          groups: [
            { label: "Platforms", icon: "bi-display", items: ["Android 10–15", "iOS 16+", "Desktop web", "Mobile web", "PWA", "Tablets"] },
            { label: "Conditions", icon: "bi-wifi", items: ["4G / 3G / offline", "Low-memory devices", "Dark mode", "Large fonts", "Interrupted sessions"] },
            { label: "Journeys", icon: "bi-signpost", items: ["Sign-up & login", "Search & browse", "Cart & payment", "Booking & cancellation", "Profile & settings", "Notifications"] },
          ],
        },
      ],
    },
    {
      slug: "user-journey-report",
      title: "Full End-to-End User Journey Report",
      menuLabel: "User Journey Report",
      icon: "bi-map",
      summary: "A complete report on how your product performs for real users, journey by journey.",
      headline: "One document that tells leadership, product and engineering exactly how your product performs for users — and what to do next.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Beyond a bug list",
          title: "A report built for decisions",
          paragraphs: [
            "A long spreadsheet of bugs does not tell you where you are losing customers. Our end-to-end report follows each user journey from first visit to repeat use and scores it for reliability, speed, usability, accessibility and trust.",
            "Each finding includes reproduction steps, evidence, affected devices, estimated user impact and a recommended fix — so leadership sees the priorities and engineers can start immediately.",
          ],
          points: ["Executive summary with an overall quality score", "Journey-by-journey scorecards", "Severity and business impact for every issue", "30-60-90-day fix roadmap"],
        },
        {
          type: "checklist",
          title: "Report contents",
          columns: [
            { title: "For leadership", items: ["Executive summary & quality score", "Top risks to revenue and reputation", "Benchmark against best practice", "Investment recommendations"] },
            { title: "For product & design", items: ["Journey maps with friction points", "Usability and accessibility findings", "Copy and content issues", "Opportunity backlog"] },
            { title: "For engineering", items: ["Defect log with reproduction steps", "Device/browser compatibility matrix", "Performance and security findings", "Automation recommendations"] },
          ],
        },
      ],
    },
    {
      slug: "automation",
      title: "Test Automation",
      menuLabel: "Test Automation",
      icon: "bi-robot",
      summary: "Automated UI, API and mobile suites in your CI pipeline — so quality scales with releases.",
      headline: "Catch regressions in minutes, not after release, with maintainable automated test suites.",
      blocks: [
        {
          type: "features",
          title: "Automation we set up",
          cols: 3,
          items: [
            { icon: "bi-window", title: "Web UI automation", text: "Playwright or Cypress suites for critical journeys across browsers." },
            { icon: "bi-phone", title: "Mobile automation", text: "Appium, Flutter integration tests and Maestro on real-device clouds." },
            { icon: "bi-braces", title: "API testing", text: "Contract and integration tests with Postman/Newman, REST Assured or pytest." },
            { icon: "bi-git", title: "CI/CD integration", text: "Tests run on every pull request in GitHub Actions, GitLab CI or Jenkins." },
            { icon: "bi-eye", title: "Visual regression", text: "Screenshot comparisons to catch layout and styling breaks." },
            { icon: "bi-stars", title: "AI-assisted testing", text: "AI agents help generate and maintain test cases under QA review." },
          ],
        },
      ],
    },
    {
      slug: "performance-security",
      title: "Performance, Security & Privacy Testing",
      menuLabel: "Performance & Security",
      icon: "bi-shield-lock",
      summary: "Load testing, OWASP-based security review and DPDP-aligned privacy checks.",
      headline: "Make sure your product stays fast under load and keeps customer data safe.",
      blocks: [
        {
          type: "features",
          title: "What we test",
          cols: 3,
          items: [
            { icon: "bi-speedometer", title: "Load & stress", text: "k6 and JMeter tests that find your breaking point before a sale or campaign does." },
            { icon: "bi-shield-exclamation", title: "Web & API security", text: "Review aligned to the OWASP Top 10 and OWASP API Security Top 10." },
            { icon: "bi-phone-vibrate", title: "Mobile security", text: "Checks based on the OWASP Mobile Application Security guidelines." },
            { icon: "bi-person-lock", title: "Privacy & consent", text: "Data collection, consent and retention reviewed against India's DPDP Act 2023." },
            { icon: "bi-key", title: "Authentication", text: "Session handling, OTP flows, password policies and access control." },
            { icon: "bi-cloud-check", title: "Configuration", text: "Headers, TLS, storage buckets and secrets exposure." },
          ],
        },
        { type: "cta", title: "Testing is performed only with written authorisation", text: "We agree scope, environments and timing in writing before any security or load testing begins." },
      ],
    },
    {
      slug: "ai-evaluation",
      title: "AI Feature Evaluation & Red Teaming",
      menuLabel: "AI Feature Evaluation",
      icon: "bi-cpu",
      summary: "Test chatbots and AI features for accuracy, safety, bias and prompt-injection resistance.",
      headline: "Know whether your AI feature is helping or hurting — before your customers tell you.",
      blocks: [
        {
          type: "features",
          title: "Evaluation areas",
          cols: 3,
          items: [
            { icon: "bi-bullseye", title: "Accuracy & grounding", text: "Are answers correct and supported by your sources?" },
            { icon: "bi-shield-x", title: "Prompt injection", text: "Can users or documents trick the assistant into unsafe behaviour?" },
            { icon: "bi-eye-slash", title: "Data leakage", text: "Does the system reveal personal or confidential information?" },
            { icon: "bi-people", title: "Bias & tone", text: "Consistent, respectful behaviour across languages and user groups." },
            { icon: "bi-arrow-left-right", title: "Hand-off quality", text: "Does it escalate to a human at the right time?" },
            { icon: "bi-graph-up", title: "Regression suite", text: "An evaluation set you keep and run on every model or prompt change." },
          ],
        },
      ],
    },
    {
      slug: "sample-report",
      title: "Sample End-to-End Quality Report",
      menuLabel: "Sample Report",
      icon: "bi-file-earmark-text",
      summary: "See how we grade severity, impact and journeys in our end-to-end report.",
      headline: "An illustrative outline of the report you receive at the end of a quality engagement.",
      blocks: [
        {
          type: "table",
          title: "Severity scale",
          columns: ["Severity", "Definition", "Typical response"],
          rows: [
            ["Critical", "Blocks a core journey (login, payment, booking) or exposes data", "Fix immediately; hot-fix release"],
            ["High", "Major feature broken or wrong for many users; no easy workaround", "Fix in the next release"],
            ["Medium", "Feature works with a workaround or affects fewer users", "Plan within the next 2–3 sprints"],
            ["Low", "Cosmetic, copy or minor usability issue", "Backlog; batch with related work"],
          ],
        },
        {
          type: "table",
          title: "Illustrative journey scorecard",
          subtitle: "Example layout only — not real client data",
          columns: ["Journey", "Reliability", "Speed", "Usability", "Accessibility", "Top issue"],
          rows: [
            ["Sign-up & OTP login", "Good", "Fair", "Good", "Needs work", "OTP field not announced by screen readers"],
            ["Search & product listing", "Good", "Needs work", "Fair", "Fair", "Filters reset after back navigation"],
            ["Cart & UPI payment", "Needs work", "Good", "Fair", "Fair", "Payment status unclear when UPI app is closed early"],
            ["Order tracking", "Good", "Good", "Good", "Fair", "No push notification on delivery delay"],
          ],
        },
        {
          type: "checklist",
          title: "Report sections",
          columns: [
            { title: "1–3", items: ["Executive summary", "Scope, environments and devices", "Overall quality score and trend"] },
            { title: "4–6", items: ["Journey scorecards", "Defect log with evidence", "Performance and security findings"] },
            { title: "7–9", items: ["Accessibility findings", "Recommendations and roadmap", "Appendix: test cases and data"] },
          ],
        },
      ],
    },
  ],
};
