export type NavigationItem = {
  label: string;
  href?: string;
  overviewLabel?: string;
  children?: NavigationItem[];
};

const slugify = (label: string) =>
  label
    .replace(/\(.*?\)/g, "")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// every page gets a flat URL made from its name, e.g. /content-marketing
const toHref = (label: string) => `/${slugify(label)}`;

// every page lives directly under the domain, e.g. /wordpress-development
const links = (labels: string[]): NavigationItem[] =>
  labels.map((label) => ({ label, href: `/${slugify(label)}` }));

const group = (label: string, labels: string[]): NavigationItem => ({
  label,
  href: `/${slugify(label)}`,
  children: links(labels),
});

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our Services",
    href: "/services",
    overviewLabel: "Services overview",
    children: [
      {
        label: "Digital Marketing",
        href: toHref("Digital Marketing"),
        children: [
          group("SEO", ["Local SEO", "Technical SEO", "E-commerce SEO"]),
          group("AI SEO", [
            "GEO (Generative Engine Optimization)",
            "AEO (Answer Engine Optimization)",
            "ChatGPT SEO",
          ]),
          ...links([
            "PPC (Google, Meta, YouTube)",
            "Performance Marketing",
            "Influencer & Outreach Marketing",
            "Content Marketing",
            "Social Media Marketing",
            "Video Marketing",
            "Email & WhatsApp Marketing",
            "Online Reputation Management",
            "Conversion Rate Optimization",
          ]),
        ],
      },
      group("Web Development", [
        "WordPress Development",
        "Shopify Development",
        "Laravel Development",
        "React.js / Next.js Development",
        "E-Commerce Store Development",
        "Custom Landing Page Design",
      ]),
      group("Software & App Development", [
        "Custom Software Development",
        "SaaS Development",
        "Web App Development",
        "Mobile App Development (iOS & Android)",
        "Cloud-Based App Development",
        "API Development & Integration",
        "DevOps & CI/CD Services",
        "Software Testing (QA)",
        "Enterprise Solution Development",
      ]),
      group("AI Solutions", [
        "Custom AI Solutions",
        "AI Chatbot Development",
        "AI Agent Development",
        "AI Voice Assistant Development",
        "Generative AI Solutions",
        "Machine Learning Solutions",
        "AI API Integration",
        "AI-Based Recommendation Systems",
      ]),
    ],
  },
  {
    label: "Products",
    href: "/products",
    overviewLabel: "Products overview",
    children: links([
      "CRM & Lead Management",
      "Restaurant POS + QR Ordering",
      "Appointment Booking",
      "Gym Management",
      "School/College Management",
      "Inventory & Billing",
      "HR & Employee Management",
      "Helpdesk / Ticketing",
    ]),
  },
  {
    label: "Industries",
    href: "/industries",
    children: links([
      "Restaurants & Food",
      "Fitness & Wellness",
      "Education",
      "E-commerce & Retail",
      "Real Estate",
      "Healthcare",
      "SaaS & Tech",
    ]),
  },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Resources",
    href: "/resources",
    children: links([
      "Blog",
      "Guides & Whitepapers",
      "Free Tools (SEO / AI-visibility audit)",
      "Glossary",
      "FAQs",
    ]),
  },
  {
    label: "About",
    href: "/about",
    children: links(["Company", "Our Process", "Team", "Careers"]),
  },
  { label: "Contact", href: "/contact" },
];