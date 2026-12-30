export type HomeIndustriesData = {
  title: string;
  titleHighlight: string;
  description: string;
  industries: string[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeIndustriesData: HomeIndustriesData = {
  title: "Industry-Specific Solutions,",
  titleHighlight: "Built for Bigger Goals",
  description:
    "Our AI, technology and digital marketing experts work together to understand your industry and find the right solutions to help your business grow.",
  industries: [
    "Healthcare & Wellness", "Education & E-Learning", "Real Estate & Construction",
    "Retail & E-commerce", "Manufacturing & Industrial", "IT & Software",
    "Finance & FinTech", "Hospitality & Tourism", "Food & Restaurant Businesses",
    "Automotive & Transportation", "Professional & Consulting Services", "Beauty, Fashion & Lifestyle",
    "Fitness & Sports", "Logistics & Supply Chain", "Startups & Emerging Businesses",
    "Entertainment & Media", "Travel & Tourism", "Non-Profit & NGOs",
  ],
};
