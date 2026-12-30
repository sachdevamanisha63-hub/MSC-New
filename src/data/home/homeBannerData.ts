export type HomeBannerData = {
  title: string;
  titleHighlight: string;
  description: string;
  descriptionHighlight: string;
  primaryButton: { label: string; href: string };
  secondaryButton: { label: string; href: string };
};

export const homeBannerData: HomeBannerData = {
  title: "Grow Smarter with India’s leading",
  titleHighlight: "Digital Marketing Agency.",
  description:
    "Be seen where it matters, beat your competitors, rank higher on Google, attract quality leads, get sales, engagement and followers faster and in the right way with our full-service Digital Marketing Agency. We turn your Potential into",
  descriptionHighlight: "REAL GROWTH!",
  primaryButton: { label: "Book a Free Consultation", href: "/contact" },
  secondaryButton: { label: "Explore Our Portfolio", href: "/case-studies" },
};
