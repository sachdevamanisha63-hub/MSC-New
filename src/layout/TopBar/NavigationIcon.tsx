const paths = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M18 15a6 6 0 0 1 4 6",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  chat: "M4 5h16v11H9l-5 4z",
  video: "M3 6h12v12H3zM15 10l6-3v10l-6-3z",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  bag: "M5 8h14l-1 13H6zM9 8a3 3 0 0 1 6 0",
  window: "M3 4h18v16H3zM3 9h18",
  phone: "M7 2h10v20H7zM11 18h2",
  cloud: "M7 19a5 5 0 0 1-1-9.900A6 6 0 0 1 17.500 9 5 5 0 0 1 17 19z",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",
  home: "M3 11l9-8 9 8M5 10v11h14V10",
  heart: "M12 21s-9-5.500-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.500-9 12-9 12z",
  book: "M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h14",
};

type IconName = keyof typeof paths;

const icons: Record<string, IconName> = {
  "Digital Marketing": "chart", SEO: "search", "Local SEO": "target", "Technical SEO": "code", "E-commerce SEO": "bag",
  "AI SEO": "spark", "GEO (Generative Engine Optimization)": "spark", "AEO (Answer Engine Optimization)": "chat", "ChatGPT SEO": "chat",
  "PPC (Google, Meta, YouTube)": "target", "Performance Marketing": "chart", "Influencer & Outreach Marketing": "users",
  "Content Marketing": "file", "Social Media Marketing": "chat", "Video Marketing": "video", "Email & WhatsApp Marketing": "mail",
  "Online Reputation Management": "shield", "Conversion Rate Optimization": "chart",
  "Web Development": "code", "WordPress Development": "window", "Shopify Development": "bag", "Laravel Development": "code",
  "React.js / Next.js Development": "chip", "E-Commerce Store Development": "bag", "Custom Landing Page Design": "window",
  "Software & App Development": "window", "Custom Software Development": "code", "SaaS Development": "cloud", "Web App Development": "window",
  "Mobile App Development (iOS & Android)": "phone", "Cloud-Based App Development": "cloud", "API Development & Integration": "link",
  "DevOps & CI/CD Services": "link", "Software Testing (QA)": "shield", "Enterprise Solution Development": "grid",
  "AI Solutions": "spark", "Custom AI Solutions": "chip", "AI Chatbot Development": "chat", "AI Agent Development": "users",
  "AI Voice Assistant Development": "phone", "Generative AI Solutions": "spark", "Machine Learning Solutions": "chip",
  "AI API Integration": "link", "AI-Based Recommendation Systems": "target",
  "CRM & Lead Management": "users", "Restaurant POS + QR Ordering": "bag", "Appointment Booking": "calendar", "Gym Management": "heart",
  "School/College Management": "cap", "Inventory & Billing": "file", "HR & Employee Management": "users", "Helpdesk / Ticketing": "chat",
  "Restaurants & Food": "bag", "Fitness & Wellness": "heart", Education: "cap", "E-commerce & Retail": "bag", "Real Estate": "home",
  Healthcare: "shield", "SaaS & Tech": "cloud",
  Blog: "file", "Guides & Whitepapers": "book", "Free Tools (SEO / AI-visibility audit)": "search", Glossary: "book", FAQs: "chat",
  Company: "home", "Our Process": "link", Team: "users", Careers: "cap",
};

export default function NavigationIcon({ label }: { label: string }) {
  const name = icons[label];
  if (!name) return null;

  return (
    <svg className="navigation-item-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
