export type HomeAboutData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  descriptionHighlight: string;
  descriptionEnd: string;
  pillars: string[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeAboutData: HomeAboutData = {
  badge: "About Us",
  title: "Don't Just Take Our Word for It.",
  titleHighlight: "See What We Bring to the Table.",
  description: "We're a full-service digital marketing agency bringing Marketing, Technology and AI together under",
  descriptionHighlight: "ONE ROOF.",
  descriptionEnd:
    "With the right experience, trusted partnerships and a hands-on approach, we help brands grow their presence, strengthen their capabilities, find new opportunities and lead their industries.",
  pillars: ["Marketing", "Technology", "AI"],
};
