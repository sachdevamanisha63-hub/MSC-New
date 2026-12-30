export type HomeFaqsData = {
  title: string;
  faqs: { question: string; answer: string }[];
};

// Static data for now. The admin dashboard API should return this same shape.
export const homeFaqsData: HomeFaqsData = {
  title: "FAQs",
  faqs: [
    {
      question: "Do you work with startups, small businesses and established companies?",
      answer: "Absolutely, yes! From startups trying to find their direction to well-established enterprises seeking expansion, increased market share and a competitive advantage, we would love to work with your business.",
    },
    {
      question: "Can I hire you for just one service, or do I need to choose a complete package?",
      answer: "Yes, you can come to us for just one service or multiple services. We don't believe in fixed packages or offering solutions you don't need. We'll first understand what you're looking for and then suggest what works best for your business.",
    },
    {
      question: "Will you sign an NDA before discussing my project?",
      answer: "Yes, we understand that some business ideas and information are confidential. Your privacy matters to us, and we're happy to sign an NDA to ensure your project details and shared information remain protected.",
    },
    {
      question: "How frequently will I receive project updates and performance reports?",
      answer: "We keep you in the loop at every step. We'll share regular updates on how your project is progressing and provide performance reports at agreed intervals, depending on the services you're using. You'll always know what's happening and how things are coming along.",
    },
    {
      question: "Can you work with my existing website, software or in-house team?",
      answer: "Of course! We'll first take a look at what you already have, understand how things are working and suggest any changes or improvements that might help. We're also happy to work with your existing team and support them wherever needed.",
    },
    {
      question: "Do you provide ongoing support and maintenance after project delivery?",
      answer: "Yes, absolutely! We don't believe in ending the relationship once a project is delivered. We're here to help with ongoing support, maintenance and improvements whenever needed. We value long-term partnerships and want to grow alongside your business.",
    },
    {
      question: "Can you work with businesses outside India?",
      answer: "Yes, we would love to! We are a leading digital marketing agency that works with businesses across the globe. No matter where you're based, we can connect through online meetings, collaborate remotely and work together to bring your business goals to life.",
    },
    {
      question: "How long does it take to start and complete a project?",
      answer: "Every project is different, so the time required depends on what you need and how much work is involved. Once we understand your requirements, we'll give you a clear idea of the timeline and keep you updated as the work progresses.",
    },
  ],
};
