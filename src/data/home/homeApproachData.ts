export type HomeApproachData = {
  badge: string;
  title: string;
  titleHighlight: string;
  steps: { title: string; description: string }[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeApproachData: HomeApproachData = {
  badge: "Our Approach",
  title: "From First Conversation",
  titleHighlight: "to Lasting Growth",
  steps: [
    { title: "Discover", description: "We know your business, goals and areas where support is required." },
    { title: "Strategise", description: "We create a plan with everything that takes you closer to your goals." },
    { title: "Build", description: "We execute the plan with the right marketing, technology and AI solutions." },
    { title: "Launch", description: "Once done, we finally put your solutions to work and get things moving." },
    { title: "Optimise", description: "We don't stop here. We keep analysing and making improvements." },
  ],
};
