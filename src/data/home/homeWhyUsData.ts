export type HomeWhyUsData = {
  title: string;
  titleHighlight: string;
  description: string;
  points: string[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeWhyUsData: HomeWhyUsData = {
  title: "What Sets Us",
  titleHighlight: "Apart?",
  description:
    "We don't believe in selling one-size-fits-all packages blindly. As a full-service digital marketing agency and technology consultancy, we understand your business, identify what it needs and recommend solutions that are practical, purposeful and worth your investment.",
  points: [
    "Integrated Marketing, Technology & AI Expertise",
    "Customised, Goal-Oriented Strategies",
    "Technology-Driven Execution",
    "Transparent Reporting & Communication",
    "Consultation-First Approach",
    "Solutions That Deliver Value for Your Investment",
  ],
};
