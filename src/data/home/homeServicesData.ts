export type HomeService = { title: string; description: string; href: string };

export type HomeServicesData = {
  badge: string;
  subtitle: string;
  title: string;
  titleHighlight: string;
  buttonLabel: string;
  services: HomeService[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeServicesData: HomeServicesData = {
  badge: "Our Core Services",
  subtitle: "Marketing × Technology × Artificial Intelligence",
  title: "The MTAI Advantage: Power Trio Behind",
  titleHighlight: "Business Growth.",
  buttonLabel: "Explore More",
  services: [
    { title: "Digital Marketing Services", href: "/digital-marketing", description: "Boost your brand visibility, maximise qualified leads and drive more conversions by leveraging tried-and-tested advanced SEO, paid advertising, social media, content marketing and AI-powered search optimisation strategies." },
    { title: "Website Development Services", href: "/web-development", description: "Create minimalistic, mobile-responsive, fast-loading and SEO-friendly websites with modern UI/UX and seamless functionality. Our advanced web development services drive conversions by delivering unforgettable user experiences." },
    { title: "Software Development Services", href: "/software-and-app-development", description: "Simplify your everyday business operations with our software development services, including custom-built software, CRM and ERP systems, workflow automation and scalable business applications. It’s all built around your unique requirements." },
    { title: "App Development Services", href: "/software-and-app-development", description: "Turn your ideas into easy-to-use development solutions with our app development services, including custom-built, feature-rich Android, iOS and cross-platform applications that are powered by intuitive interfaces and seamless integrations." },
    { title: "AI Solutions", href: "/ai-solutions", description: "Put AI to work for your business with smart chatbots, AI agents, generative AI tools, custom integrations and automated workflows. Our advanced AI Solutions not only save you time but also simplify everyday business operations effectively." },
  ],
};
