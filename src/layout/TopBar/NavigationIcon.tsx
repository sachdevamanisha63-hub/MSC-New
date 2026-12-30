import { FiAward, FiBarChart2, FiBook, FiCalendar, FiCloud, FiCode, FiCpu, FiFileText, FiGrid, FiHeart, FiHome, FiLink, FiMail, FiMessageSquare, FiMonitor, FiSearch, FiShield, FiShoppingBag, FiSmartphone, FiTarget, FiUsers, FiVideo, FiZap } from "react-icons/fi";

const iconComponents = {
  grid: FiGrid,
  search: FiSearch,
  spark: FiZap,
  target: FiTarget,
  chart: FiBarChart2,
  users: FiUsers,
  file: FiFileText,
  chat: FiMessageSquare,
  video: FiVideo,
  mail: FiMail,
  shield: FiShield,
  code: FiCode,
  bag: FiShoppingBag,
  window: FiMonitor,
  phone: FiSmartphone,
  cloud: FiCloud,
  link: FiLink,
  chip: FiCpu,
  calendar: FiCalendar,
  cap: FiAward,
  home: FiHome,
  heart: FiHeart,
  book: FiBook,
};

type IconName = keyof typeof iconComponents;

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

  const Icon = iconComponents[name];
  return <Icon className="navigation-item-icon" size={16} aria-hidden="true" />;
}
