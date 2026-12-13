import type { Section } from "./types";

export const consumerExperience: Section = {
  slug: "consumer-experience",
  name: "Consumer App Experience Improvement",
  navLabel: "Consumer Apps",
  icon: "bi-phone-vibrate",
  tagline: "Make your consumer app faster, simpler and stickier",
  description:
    "We audit, redesign and re-engineer consumer apps and websites so customers finish what they came to do, come back and recommend you — with research-backed UX, performance engineering and practical AI features.",
  booking: "consumer-experience",
  pages: [
    {
      slug: "",
      title: "Consumer App Experience Improvement",
      menuLabel: "Overview",
      icon: "bi-phone-vibrate",
      summary: "UX audits, performance, onboarding, retention, accessibility and AI features for consumer apps.",
      headline: "Turn downloads into daily habits: we find what frustrates your users and fix it — design, code and data.",
      blocks: [
        {
          type: "intro",
          eyebrow: "Experience is the product",
          title: "Customers judge you in the first 30 seconds",
          paragraphs: [
            "Slow screens, confusing sign-up, failed payments and unhelpful search quietly drain revenue. Users rarely complain — they simply leave and rate you lower.",
            "GoClever combines UX research, engineering and analytics to find the moments that matter in your app and improve them measurably. We have built and run consumer products ourselves — matrimony, food ordering, salon booking, citizen services and e-commerce — so we know where real users struggle.",
          ],
          points: [
            "Evidence-based: session analytics, funnels, reviews and user interviews",
            "Fixes shipped, not just reported — our engineers implement them",
            "Built for Indian users: low-end devices, patchy networks, UPI, vernacular",
            "Every change tied to a metric you care about",
          ],
          aside: {
            title: "Metrics we move",
            items: ["Activation and onboarding completion", "Checkout and payment success", "Crash-free sessions and app start time", "Day-7 and Day-30 retention", "App-store rating and review sentiment"],
          },
        },
        {
          type: "features",
          title: "What we improve",
          cols: 3,
          items: [
            { icon: "bi-search-heart", title: "UX research & audit", text: "Heuristic review, funnel analysis and usability testing that pinpoint friction.", href: "/consumer-experience/ux-audit" },
            { icon: "bi-lightning-charge", title: "Performance & reliability", text: "Faster launches, smoother screens and fewer crashes on every device.", href: "/consumer-experience/performance" },
            { icon: "bi-person-plus", title: "Onboarding & retention", text: "Sign-up, activation, notifications and loyalty loops that keep users coming back.", href: "/consumer-experience/retention" },
            { icon: "bi-cart-check", title: "Conversion & checkout", text: "Simpler carts, trusted payments and recovery flows that lift completed orders.", href: "/consumer-experience/conversion" },
            { icon: "bi-robot", title: "AI-powered features", text: "Smart search, recommendations, chat support and personalisation that users actually use.", href: "/consumer-experience/ai-features" },
            { icon: "bi-universal-access", title: "Accessibility & inclusion", text: "WCAG 2.2 compliance, Indian languages and designs that work for everyone.", href: "/consumer-experience/accessibility" },
          ],
        },
        {
          type: "steps",
          title: "Our experience improvement sprint",
          items: [
            { title: "Measure", duration: "Week 1", text: "Instrument analytics, review crash and performance data, read store reviews and support tickets." },
            { title: "Diagnose", duration: "Week 2", text: "Expert UX audit, funnel drop-off analysis and 5–8 user interviews or usability sessions." },
            { title: "Prioritise", duration: "Week 3", text: "An impact-vs-effort backlog with design prototypes for the top opportunities." },
            { title: "Ship & test", duration: "Weeks 4–8", text: "Our engineers implement fixes with A/B tests or staged roll-outs." },
            { title: "Report", duration: "Ongoing", text: "Monthly experience scorecard showing what changed and what it earned." },
          ],
        },
        {
          type: "stats",
          items: [
            { value: "30+", label: "Products delivered by our team" },
            { value: "5+", label: "Consumer platforms built and run" },
            { value: "100+", label: "Vendors and their customers served" },
            { value: "20+", label: "Clients across India" },
          ],
        },
        {
          type: "faq",
          items: [
            { q: "Do you only audit, or do you also build?", a: "Both. You can take the audit report to your own team, or have GoClever designers and engineers implement the improvements." },
            { q: "Which platforms do you work with?", a: "Android, iOS, Flutter, React Native, web apps and PWAs, with backends in Python, Go, Node.js and more." },
            { q: "How soon will we see results?", a: "Quick wins such as performance fixes and checkout simplifications usually ship within the first 4–6 weeks." },
          ],
        },
      ],
    },
    {
      slug: "ux-audit",
      title: "UX Research & Experience Audit",
      menuLabel: "UX Research & Audit",
      icon: "bi-search-heart",
      summary: "Find exactly where and why users struggle — with evidence, not opinions.",
      headline: "A structured, evidence-based audit of your app's experience with a prioritised fix plan.",
      blocks: [
        {
          type: "features",
          title: "What the audit covers",
          cols: 3,
          items: [
            { icon: "bi-list-check", title: "Heuristic review", text: "Every key screen assessed against established usability heuristics and platform guidelines." },
            { icon: "bi-funnel", title: "Funnel analysis", text: "Drop-off at each step of sign-up, search, checkout and core tasks." },
            { icon: "bi-camera-video", title: "Usability testing", text: "Moderated sessions with real target users, recorded and synthesised." },
            { icon: "bi-chat-quote", title: "Voice of customer", text: "App-store reviews, support tickets and social mentions clustered into themes." },
            { icon: "bi-grid-1x2", title: "Information architecture", text: "Navigation, labels and content structure tested for findability." },
            { icon: "bi-palette", title: "Visual & brand consistency", text: "Design system gaps, inconsistent components and readability issues." },
          ],
        },
        {
          type: "checklist",
          title: "You receive",
          columns: [
            { title: "Findings", items: ["Issue log with severity and screenshots", "Annotated journey maps", "Top 10 friction points ranked by impact"] },
            { title: "Recommendations", items: ["Clickable prototypes for key fixes", "Copy and microcopy improvements", "Design system clean-up plan"] },
            { title: "Plan", items: ["Impact-vs-effort roadmap", "Metrics to track for each fix", "Readout session with your team"] },
          ],
        },
      ],
    },
    {
      slug: "performance",
      title: "App Performance & Reliability",
      menuLabel: "Performance & Reliability",
      icon: "bi-lightning-charge",
      summary: "Faster start-up, smoother scrolling, fewer crashes — even on budget phones and 3G.",
      headline: "Engineering for speed and stability on the devices and networks your customers really use.",
      blocks: [
        {
          type: "features",
          title: "Where we make apps faster",
          cols: 3,
          items: [
            { icon: "bi-rocket-takeoff", title: "App start time", text: "Cold-start profiling, lazy loading and smaller bundles." },
            { icon: "bi-speedometer2", title: "Core Web Vitals", text: "LCP, INP and CLS improvements for web apps and landing pages." },
            { icon: "bi-wifi-1", title: "Offline & poor networks", text: "Caching, retries and offline-first patterns for patchy connectivity." },
            { icon: "bi-bug", title: "Crash & ANR reduction", text: "Crash analytics triage and fixes to raise crash-free sessions." },
            { icon: "bi-server", title: "API latency", text: "Backend profiling, query tuning, caching and CDN configuration." },
            { icon: "bi-battery-charging", title: "Battery & data usage", text: "Lean background work, image optimisation and efficient sync." },
          ],
        },
        {
          type: "chips",
          title: "Tools we use",
          groups: [
            { label: "Measurement", icon: "bi-graph-up", items: ["Firebase Crashlytics & Performance", "Lighthouse & PageSpeed Insights", "Android Vitals", "Sentry", "OpenTelemetry"] },
            { label: "Engineering", icon: "bi-gear", items: ["Flutter DevTools", "Android Studio Profiler", "Xcode Instruments", "Chrome DevTools", "k6 load tests"] },
          ],
        },
      ],
    },
    {
      slug: "retention",
      title: "Onboarding, Engagement & Retention",
      menuLabel: "Onboarding & Retention",
      icon: "bi-person-plus",
      summary: "Design the first-run experience and the habits that keep users coming back.",
      headline: "Help new users reach value quickly — then give them reasons to return.",
      blocks: [
        {
          type: "features",
          title: "Retention levers",
          cols: 2,
          items: [
            { icon: "bi-door-open", title: "Frictionless sign-up", text: "OTP and social login, progressive profiling and fewer mandatory fields." },
            { icon: "bi-lightbulb", title: "Time-to-value", text: "Guided first tasks that show the core benefit in the first session." },
            { icon: "bi-bell", title: "Respectful notifications", text: "Behaviour-based push, WhatsApp and email that inform rather than nag." },
            { icon: "bi-trophy", title: "Loyalty & habit loops", text: "Rewards, streaks, referrals and saved preferences that make returning easy." },
          ],
        },
        {
          type: "steps",
          title: "How we run retention experiments",
          items: [
            { title: "Cohort analysis", text: "Identify where and when users churn, by segment and acquisition channel." },
            { title: "Hypotheses", text: "Form testable ideas from data and user interviews." },
            { title: "Experiments", text: "Run A/B tests with guardrail metrics." },
            { title: "Scale winners", text: "Roll out what works; document what does not." },
          ],
        },
      ],
    },
    {
      slug: "conversion",
      title: "Conversion & Checkout Optimisation",
      menuLabel: "Conversion & Checkout",
      icon: "bi-cart-check",
      summary: "Remove friction from carts, payments and bookings to lift completed orders.",
      headline: "Every extra step costs orders. We design checkouts customers trust and finish.",
      blocks: [
        {
          type: "features",
          title: "What we optimise",
          cols: 3,
          items: [
            { icon: "bi-bag", title: "Cart & product pages", text: "Clear pricing, delivery dates, reviews and trust signals." },
            { icon: "bi-credit-card", title: "Payments", text: "UPI intent flows, saved methods, gateway fallbacks and failure recovery with PayU, Razorpay and others." },
            { icon: "bi-calendar-check", title: "Bookings", text: "Slot pickers, reminders and rescheduling that reduce no-shows." },
            { icon: "bi-arrow-counterclockwise", title: "Recovery", text: "Abandoned-cart and failed-payment journeys over WhatsApp, SMS and email." },
            { icon: "bi-receipt", title: "Invoices & GST", text: "Accurate, automatic GST invoices and order communication." },
            { icon: "bi-shield-check", title: "Trust & safety", text: "Clear policies, secure forms and fraud checks that do not punish genuine users." },
          ],
        },
      ],
    },
    {
      slug: "ai-features",
      title: "AI-Powered Features for Consumer Apps",
      menuLabel: "AI Features for Apps",
      icon: "bi-robot",
      summary: "Smart search, recommendations, AI support and personalisation that customers value.",
      headline: "Practical AI features that make your app easier to use — not gimmicks.",
      blocks: [
        {
          type: "features",
          title: "Features we build",
          cols: 3,
          items: [
            { icon: "bi-search", title: "Semantic & voice search", text: "Understands typos, synonyms, Hinglish and spoken queries." },
            { icon: "bi-stars", title: "Recommendations", text: "Personalised products, content and offers based on behaviour." },
            { icon: "bi-chat-dots", title: "AI support assistant", text: "In-app and WhatsApp assistant grounded in your policies, with human hand-off." },
            { icon: "bi-image", title: "Visual & document AI", text: "Photo search, receipt scanning, ID and document capture." },
            { icon: "bi-translate", title: "Vernacular experiences", text: "Real-time translation and Indian-language interfaces." },
            { icon: "bi-magic", title: "Generated content", text: "Product descriptions, summaries and smart replies — reviewed by your rules." },
          ],
        },
        { type: "cta", title: "Want AI features without the risk?", text: "We pair every AI feature with evaluation, guardrails and analytics so you know it is helping." },
      ],
    },
    {
      slug: "accessibility",
      title: "Accessibility & Inclusive Design",
      menuLabel: "Accessibility",
      icon: "bi-universal-access",
      summary: "WCAG 2.2 compliance and inclusive design for every user, language and ability.",
      headline: "Apps that work for everyone — including the 1 in 6 people worldwide living with a disability.",
      blocks: [
        {
          type: "features",
          title: "Accessibility services",
          cols: 3,
          items: [
            { icon: "bi-clipboard-check", title: "WCAG 2.2 audit", text: "Automated and manual testing against WCAG 2.2 AA success criteria." },
            { icon: "bi-ear", title: "Screen-reader testing", text: "TalkBack, VoiceOver and NVDA tested on real journeys." },
            { icon: "bi-palette2", title: "Inclusive design", text: "Contrast, touch targets, motion and readable typography." },
            { icon: "bi-type", title: "Language & literacy", text: "Plain language, icons with labels and Indian-language support." },
            { icon: "bi-tools", title: "Remediation", text: "Our engineers fix the issues and add accessibility checks to CI." },
            { icon: "bi-mortarboard", title: "Team training", text: "Practical training for designers, developers and QA." },
          ],
        },
      ],
    },
  ],
};
