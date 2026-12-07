import { site } from "./site";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface LegalDocument {
  title: string;
  slug: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

const company = `${site.name} (CIN: ${site.cin})`;
const contactLine = `${site.name}, ${site.address}. Email: ${site.email}. Telephone: ${site.phone}.`;

export const terms: LegalDocument = {
  title: "Terms and Conditions",
  slug: "terms-and-conditions",
  summary:
    "These terms apply to every website, application, product and service operated by Go Clever Pvt Ltd.",
  updated: "7 December 2026",
  sections: [
    {
      heading: "About these terms",
      paragraphs: [
        `These Terms and Conditions ("Terms") govern your access to and use of all websites, mobile and web applications, products, platforms and related services (together, the "Services") owned or operated by ${company} ("Go Clever", "we", "us" or "our").`,
        "Some products or projects may have their own supplementary terms or policies. Where they do, those apply to that product in addition to these Terms, and prevail over them for that product if they conflict.",
      ],
    },
    {
      heading: "Acceptance and eligibility",
      paragraphs: [
        "By accessing or using the Services you agree to these Terms. If you do not agree, please do not use the Services.",
        "You must be legally capable of entering into a binding contract under applicable Indian law. If you are under 18, you may use the Services only under the supervision and with the consent of a parent or legal guardian.",
      ],
    },
    {
      heading: "Accounts and security",
      items: [
        "Provide accurate and current information when you create an account.",
        "Keep your login credentials confidential and do not share your account.",
        "Tell us promptly if you suspect unauthorised use of your account.",
        "You are responsible for activity that takes place under your account, unless it results from our failure to protect it.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["You agree not to:"],
      items: [
        "use the Services for any unlawful, fraudulent or harmful purpose;",
        "attempt to gain unauthorised access to the Services, other accounts, systems or networks;",
        "introduce malware, or interfere with or disrupt the security, integrity or performance of the Services;",
        "scrape, copy, reverse engineer or resell the Services except as expressly permitted;",
        "upload content that is unlawful, infringing, defamatory, abusive or that violates another person's rights.",
      ],
    },
    {
      heading: "Pricing, fees and payments",
      paragraphs: [
        "Where a Service is paid, the applicable price, billing period and any taxes (including GST) are shown before you commit. We aim to keep our pricing honest and clear, and we will not charge you amounts that were not disclosed to you.",
        "Refunds, cancellations and trial terms, where applicable, are described on the relevant product or order page and apply in addition to these Terms.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The Services, including their software, design, text, graphics, logos and trademarks, are owned by Go Clever or its licensors and are protected by applicable intellectual property laws. Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable right to use the Services for their intended purpose.",
        "Work built for a client under a separate agreement is governed by that agreement.",
      ],
    },
    {
      heading: "Your content and data",
      paragraphs: [
        "You retain ownership of the content and information you submit to the Services. You grant us a limited licence to host, process and display it solely to operate, secure and improve the Services for you.",
        "How we handle personal information is described in our Privacy Policy.",
      ],
    },
    {
      heading: "Third-party services and links",
      paragraphs: [
        "The Services may integrate with, or link to, third-party services such as payment, hosting, analytics or mapping providers. We do not control those services and are not responsible for their content, availability or practices. Your use of them is subject to their own terms.",
      ],
    },
    {
      heading: "Availability and changes",
      paragraphs: [
        "We work to keep the Services available and to recover quickly from disruptions, but we do not guarantee uninterrupted or error-free operation. We may modify, suspend or discontinue any part of the Services, and will give reasonable notice where practical.",
      ],
    },
    {
      heading: "Disclaimers",
      paragraphs: [
        'To the maximum extent permitted by law, the Services are provided "as is" and "as available", without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose and non-infringement, except those that cannot be excluded under applicable law.',
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the maximum extent permitted by law, Go Clever will not be liable for any indirect, incidental, special, consequential or punitive damages, or for loss of profits, revenue, data or goodwill, arising from your use of the Services. Our total liability for any claim relating to the Services is limited to the amount you paid us for the relevant Service in the twelve months before the claim arose, or INR 10,000 if you paid nothing.",
        "Nothing in these Terms excludes liability that cannot be excluded under applicable law.",
      ],
    },
    {
      heading: "Indemnity",
      paragraphs: [
        "You agree to indemnify Go Clever against claims, losses and expenses (including reasonable legal fees) arising from your breach of these Terms or your misuse of the Services.",
      ],
    },
    {
      heading: "Suspension and termination",
      paragraphs: [
        "You may stop using the Services at any time. We may suspend or terminate your access if you breach these Terms, if required by law, or to protect the Services and other users. Provisions that by their nature should survive termination will do so.",
      ],
    },
    {
      heading: "Governing law and disputes",
      paragraphs: [
        "These Terms are governed by the laws of India. We encourage you to contact us first so we can try to resolve any concern informally. Subject to applicable law, the courts at Pune, Maharashtra have exclusive jurisdiction over any dispute arising from these Terms or the Services.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        'We may update these Terms from time to time. The "Last updated" date above shows when they were last revised. Continued use of the Services after a change means you accept the updated Terms.',
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [contactLine],
    },
  ],
};

export const privacy: LegalDocument = {
  title: "Privacy Policy",
  slug: "privacy-policy",
  summary:
    "How Go Clever Pvt Ltd collects, uses and protects personal information across all of its websites, applications and products.",
  updated: "7 December 2026",
  sections: [
    {
      heading: "Scope",
      paragraphs: [
        `This Privacy Policy explains how ${company} ("Go Clever", "we", "us" or "our") handles personal information when you use our websites, applications, products and services (the "Services"). It applies to all Go Clever projects and sites unless a product publishes its own privacy notice, in which case that notice applies to that product.`,
        "We collect personal information sparingly, only for clear purposes, and protect it properly.",
      ],
    },
    {
      heading: "Information we collect",
      items: [
        "Information you give us: such as your name, email address, phone number, account details, and the content or records you enter into a product.",
        "Information from your use of the Services: such as device and browser type, pages viewed, approximate location derived from IP address, and error or performance logs.",
        "Business information: where a product serves a business, details of that business and its customers that the business chooses to store in the product.",
        "Communications: messages you send us, for example through a contact form or email.",
      ],
    },
    {
      heading: "How we use information",
      items: [
        "to provide, operate and maintain the Services you ask for;",
        "to create and manage your account and respond to your requests;",
        "to keep the Services secure, prevent fraud and fix problems;",
        "to understand how the Services are used so we can make them simpler and more dependable;",
        "to send service-related notices, and marketing communications only where you have agreed;",
        "to meet our legal and regulatory obligations.",
      ],
    },
    {
      heading: "Consent and lawful use",
      paragraphs: [
        "We process personal information with your consent or for other uses permitted by applicable law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. Where we rely on consent, you can withdraw it at any time, which will not affect processing that has already taken place.",
      ],
    },
    {
      heading: "Sharing of information",
      paragraphs: [
        "We do not sell your personal information. We share it only:",
      ],
      items: [
        "with service providers who help us run the Services (for example hosting, communication, payment and analytics providers), under appropriate confidentiality and security commitments;",
        "where required by law, court order or a lawful request from a public authority;",
        "to protect the rights, safety and security of our users, the public or Go Clever;",
        "in connection with a merger, acquisition or restructuring, with notice where required.",
      ],
    },
    {
      heading: "Cookies and analytics",
      paragraphs: [
        "Our websites may use cookies and similar technologies, including Google Analytics, to understand traffic and improve our Services. You can control cookies through your browser settings; some features may not work if you disable them.",
      ],
    },
    {
      heading: "Data retention",
      paragraphs: [
        "We keep personal information only for as long as needed for the purposes described in this policy, to provide the Services, or as required by law. When it is no longer needed we delete or anonymise it.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "We use reasonable technical and organisational safeguards to protect personal information against unauthorised access, loss, misuse or alteration. No system is completely secure, so we cannot guarantee absolute security, but we work to detect, contain and recover from incidents quickly.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["Subject to applicable law, you may:"],
      items: [
        "ask for a summary of the personal information we hold about you;",
        "ask us to correct inaccurate or incomplete information;",
        "ask us to erase your information when it is no longer needed;",
        "withdraw consent you have given;",
        "nominate another person to exercise your rights in the event of your death or incapacity;",
        "make a complaint about how your information is handled.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Our Services are not directed at children under 18. We do not knowingly collect personal information from a child without verifiable consent of a parent or legal guardian. If you believe a child has provided us information, please contact us and we will take appropriate action.",
      ],
    },
    {
      heading: "Third-party services and transfers",
      paragraphs: [
        "Our providers may process information on servers located inside or outside India. Where information is transferred, we take steps to ensure it remains protected as required by applicable law. Third-party sites and services we link to have their own privacy practices, which we do not control.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        'We may update this policy from time to time. The "Last updated" date above shows the latest revision. For material changes we will give notice through the Services where appropriate.',
      ],
    },
    {
      heading: "Grievance and contact",
      paragraphs: [
        `For questions, requests or complaints about your personal information, contact us at: ${contactLine}`,
      ],
    },
  ],
};
