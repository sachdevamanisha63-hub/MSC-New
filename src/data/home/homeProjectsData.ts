

export type ProjectTaskGroup = { title: string; tasks: string[] };

export type Project = {
  name: string;
  summary: string;
  description: string;
  image: string;
  mobileImage: string;
  taskGroups: ProjectTaskGroup[];
};

export type ProjectCategory = { name: string; projects: Project[] };

export type HomeProjectsData = {
  title: string;
  titleHighlight: string;
  description: string;
  buttonLabel: string;
  categories: ProjectCategory[];
};

type TaskText = [title: string, tasks: string];

// Replace "image" with the real project screenshot path.
const project = (image: string, name: string, summary: string, description: string, groups: TaskText[]): Project => ({
  name,
  summary,
  description,
  image: `/assets/img/projects/${image}.svg`,
  mobileImage: "/assets/img/projects/mobile.svg",
  taskGroups: groups.map(([title, tasks]) => ({ title, tasks: tasks.split("|") })),
});

const web = (name: string, summary: string, description: string, development: string, design: string, label = "tasks") =>
  project("web", name, summary, description, [
    [label === "tasks" ? "Development tasks" : "Additional development features", development],
    [label === "tasks" ? "Design tasks" : "Additional design features", design],
  ]);

const ads = (image: string, name: string, summary: string, description: string, setup: string, optimisation: string, personalised = true) =>
  project(image, name, summary, description, [
    [personalised ? "Personalised Campaign Setup Tasks" : "Campaign Setup Tasks", setup],
    ["Campaign Optimisation Tasks", optimisation],
  ]);

const seo = (name: string, summary: string, description: string, onPage: string, offPage: string) =>
  project("seo", name, summary, description, [
    ["On-Page SEO Tasks", onPage],
    ["Off-Page SEO Tasks", offPage],
  ]);

// Static data for now. The admin dashboard API should return this same shape.
export const homeProjectsData: HomeProjectsData = {
  title: "Our Featured Projects",
  titleHighlight: "& Case Studies",
  description:
    "Explore some of the work we've done and see how we've helped businesses find solutions to their needs and bring their ideas to life.",
  buttonLabel: "View Case Study",
  categories: [
    {
      name: "Web Development",
      projects: [
        web("Delice Bakers", "We created a modern, visually appealing website for Delice Bakers to professionally showcase their bakery products, cakes, and delivery services.",
          "We created a modern, visually appealing website for Delice Bakers to professionally showcase their bakery products, cakes, and delivery services. Our work included website design, a user-friendly layout, mobile responsiveness, product presentation, and smooth navigation to improve customer experience and brand presence online.",
          "Responsive website development|Bakery product catalogue|Product category sections for bread, cakes and pantry items|Custom order enquiry section|Product listing and pricing displays|Shop and contact pages|Social media and payment information sections",
          "Bakery-themed website design|Warm, inviting colour palette|Product-focused homepage banners|Attractive food and product photography|Organised product cards and categories|Clear navigation and menu layout|Visually engaging product presentation"),
        web("B-Aesthetico", "We built a modern website for B-Aesthetico to showcase its skincare, beauty and wellness products and services.",
          "We built a modern website for B-Aesthetico to showcase its skincare, beauty and wellness products and services. We focused on making the website easy to use on both mobile and desktop, with simple navigation, clear service pages and a clean design that makes it easier for visitors to explore the brand.",
          "Responsive website development|Product catalogue and category pages|Service and consultation pages|Product search and navigation|Mobile-friendly layouts|Blog and content sections",
          "Clean, premium website layout|Skincare and wellness-focused visuals|Product-focused homepage banners|Organised product displays|Clear service presentation|User-friendly navigation"),
        web("eVAHAN", "We created a website for eVAHAN to help visitors understand its automotive services and vehicle maintenance solutions.",
          "We created a website for eVAHAN to help visitors understand its automotive services and vehicle maintenance solutions. We kept the design simple and easy to navigate, made sure it works well on mobile phones and organised the service information so visitors can quickly find what they're looking for and get in touch.",
          "Responsive website development|Service and project showcase pages|Gallery section|Partner and team sections|Contact and enquiry options|Structured service navigation",
          "Clean, professional interface|Green brand-led visual design|Clear service presentation|Project and gallery layouts|Easy-to-follow page structure|Lead-focused call-to-action sections"),
        web("Travel Frame", "The website lets visitors explore different destinations, browse holiday packages, search for trips and send enquiries.",
          "The website lets visitors explore different destinations, browse holiday packages, search for trips and send enquiries. It also features customer reviews and details about the travel services on offer.",
          "Destination and tour listing pages|Holiday search form|Travel enquiry and quote options|Domestic and international destination sections|Honeymoon and customised package sections|Blog and contact pages",
          "Destination-focused image galleries|Attractive travel banners|Organised destination categories|Dedicated honeymoon package displays|Visual presentation of tour offerings|Customer review section", "features"),
        web("Vastro Acharya", "The website gives visitors information about astrology and Vastu services and introduces the expert.",
          "The website gives visitors information about astrology and Vastu services, introduces the expert, and includes blogs, a photo gallery and customer reviews.",
          "Responsive website layout|Astrology and Vastu service pages|Expert profile and introduction section|Blog and article layout|Gallery and testimonial sections|Contact and consultation options",
          "Traditional and modern design combination|Astrology-inspired graphics and imagery|Prominent service information|Expert-focused homepage layout|Consistent colours and typography|Clear content hierarchy"),
      ],
    },
    {
      name: "Google Ads",
      projects: [
        ads("google", "Urban Trailers", "We ran Google Search ads for Urban Trailers to help the business connect with people searching for trailers and related services.",
          "We ran Google Search ads for Urban Trailers to help the business connect with people searching for trailers and related services. We focused on reaching the right people, driving more enquiries, and spending the ad budget wisely.",
          "Created targeted Google Search campaigns.|Wrote ad copy with clear CTAs.|Set up location-based targeting.|Organised relevant keywords and ad groups.|Focused campaigns on lead generation.",
          "Added negative keywords to filter irrelevant searches.|Refined bidding strategies.|Monitored clicks and conversions.|Improved ad copy and CTAs.|Adjusted campaign budgets.|Made regular performance-based changes.", false),
        ads("google", "Digital Marketing Services", "We ran Google Ads to help the business reach more potential customers and generate enquiries.",
          "We ran Google Ads to help the business reach more potential customers and generate enquiries. We worked on reaching the right people, improving the ads and getting better results without wasting the ad budget.",
          "Set up targeted Google Ads campaigns.|Refined audience targeting and segmentation.|Created conversion-focused ad copy.|Selected relevant keywords and search terms.|Aligned campaigns with lead and sales goals.",
          "Monitored keyword and search term performance.|Reduced irrelevant clicks and traffic.|Refined bidding strategies.|Improved ad copy and conversion focus.|Tracked campaign performance regularly.|Adjusted campaigns to improve ROI.", false),
        ads("google", "E-commerce Brands", "We ran Google Ads for e-commerce brands to help more people discover their products and shop online.",
          "We ran Google Ads for e-commerce brands to help more people discover their products and shop online. We worked on showing ads to interested shoppers, improving campaign results and making better use of the ad budget.",
          "Created sales-focused Google Ads campaigns.|Set up product-based audience targeting.|Organised campaigns around product categories.|Used ROAS-focused bidding strategies.|Focused campaigns on sales and conversions.",
          "Refined product and audience targeting.|Reviewed keyword and audience performance.|Improved ad relevance and sales-driven copy.|Reduced irrelevant traffic.|Monitored campaign performance regularly.|Adjusted campaigns to improve ROAS."),
      ],
    },
    {
      name: "Meta Ads",
      projects: [
        ads("meta", "Tripleshot", "We ran ads on Facebook and Instagram to help more people discover the diesel and petrol additives.",
          "We ran ads on Facebook and Instagram to help more people discover the diesel and petrol additives. We also showed ads to people who had visited the website before and made changes to the campaigns to encourage more people to buy.",
          "Created product-focused Meta ad campaigns.|Set up broad and interest-based targeting.|Created retargeting and lookalike audiences.|Prepared different ad creatives and copy.|Focused campaigns on product purchases.",
          "Tested different audiences and ad creatives.|Retargeted website visitors and interested users.|Improved ad copy and headlines.|Refined audience segments.|Monitored clicks, purchases and ROAS.|Adjusted campaigns to improve sales performance."),
        ads("meta", "Digital Marketing", "We used Facebook and Instagram ads to get the business in front of people who could be interested in its services.",
          "We used Facebook and Instagram ads to get the business in front of people who could be interested in its services. We tested different ads, tried different audiences and kept making changes to bring in more enquiries while keeping costs in check.",
          "Created lead generation campaigns.|Researched and selected relevant audiences.|Prepared multiple ad creatives and copy variations.|Set up Facebook and Instagram placements.|Focused campaigns on reaching potential customers.",
          "Tested different creatives and audiences.|Adjusted budgets across ad sets.|Improved ad copy and headlines.|Refined audience targeting.|Optimised Facebook and Instagram placements.|Monitored lead volume and cost per result."),
        ads("meta", "Pharma", "We ran Facebook and Instagram ads to help the pharmaceutical business reach people who might be interested in its products.",
          "We ran Facebook and Instagram ads to help the pharmaceutical business reach people who might be interested in its products. We tried different ads and audiences, kept an eye on how they performed and made changes to get more enquiries without spending unnecessarily.",
          "Created healthcare-focused Meta Ads campaigns.|Researched relevant audience interests and behaviours.|Set up different audience segments.|Tested multiple ad placements and formats.|Created ads highlighting product benefits and customer needs.",
          "Refined audience targeting.|Increased budgets on better-performing ad sets.|Tested different ad creatives and copy.|Monitored lead generation and campaign performance.|Improved targeting to maintain lead quality."),
        ads("meta", "Community & Social Engagement", "We used Facebook and Instagram ads to help the brand reach more people and get them talking about its content.",
          "We used Facebook and Instagram ads to help the brand reach more people and get them talking about its content. The campaigns focused on getting more likes, comments and messages while helping the brand grow its online audience.",
          "Created campaigns for messages, page likes and engagement.|Set up audience groups based on interests.|Prepared different ad creatives and copy.|Used broad and interest-based targeting.|Planned campaigns across Facebook and Instagram.",
          "Tested different creatives and audiences.|Refined audience targeting and placements.|Monitored reach, impressions and engagement.|Improved campaigns based on performance.|Used engagement campaigns to build audiences for retargeting.|Reviewed ad performance regularly."),
      ],
    },
    {
      name: "SEO",
      projects: [
        seo("Tripleshot", "Tripleshot wanted more people to find its products through Google and other search engines.",
          "Tripleshot wanted more people to find its products through Google and other search engines. We focused on making the website easier to find, improving keyword rankings and bringing in more relevant visitors. Over six months, the brand saw a noticeable rise in clicks, search visibility and organic traffic.",
          "Keyword research and search intent analysis|Optimisation of product and category pages|SEO-friendly title tags and meta descriptions|Content optimisation for high-intent keywords|Heading structure and internal linking improvements|Image optimisation and descriptive alt tags|Product page content enhancement",
          "High-quality backlink building|Niche-relevant guest posting|Automotive and eCommerce directory submissions|Business listing and citation building|Brand mentions and authority building|Competitor backlink analysis"),
        seo("Sher-e-Punjab, Manali", "Our goal was simple: help more people in Manali find Sher-e-Punjab when searching for a place to eat.",
          "Our goal was simple: help more people in Manali find Sher-e-Punjab when searching for a place to eat. We worked on its local SEO to improve visibility for Punjabi food and restaurant searches around Mall Road. As a result, the restaurant started appearing among the top Google results for several important local searches.",
          "Local keyword research and optimisation|Location-based content optimisation|SEO-friendly title tags and meta descriptions|Heading structure optimisation|Punjabi cuisine and restaurant-related content enhancement|Local search intent optimisation|Internal linking improvements|Website content optimisation for Manali-based searches",
          "Google Business Profile optimisation|Local business directory submissions|NAP consistency and citation building|Local and food-related backlink building|Travel and hospitality website listings|Review and reputation management|Local brand visibility building|Competitor and local citation analysis"),
        seo("Sojourn", "Sojourn wanted its homes and cottages to reach more people planning a trip to Manali.",
          "Sojourn wanted its homes and cottages to reach more people planning a trip to Manali. We focused on getting the website noticed on Google for searches around cottages, boutique stays and luxury accommodation. With better rankings, more travellers could discover Sojourn while looking for a place to stay in Manali.",
          "Keyword research targeting boutique and luxury stays|Homepage and service page optimisation|Location-specific content optimisation|SEO-friendly title tags and meta descriptions|Heading structure optimisation|Content optimisation for homes and cottages in Manali|Internal linking improvements|Image optimisation and alt tags",
          "Travel and hospitality backlink building|Relevant travel directory submissions|Local business listing optimisation|Niche-relevant guest posting|Citation building|Competitor backlink analysis|Brand visibility and authority building"),
        seo("Theronation", "Theronation wanted to reach people who were looking for physiotherapy and home healthcare services online.",
          "Theronation wanted to reach people who were looking for physiotherapy and home healthcare services online. We worked on improving the website and helping it appear in more relevant Google searches. The growth was significant, with monthly organic users increasing from 11 to over 2,000 and the website gaining better visibility for local healthcare-related searches.",
          "Healthcare keyword research|Service page optimisation|Local keyword targeting|Meta title and description optimisation|Medical content optimisation|Headings and internal linking|E-E-A-T improvements|Service content updates",
          "Healthcare backlink building|Local citations and listings|Healthcare directory submissions|NAP consistency|Relevant website link building|Brand mentions|Competitor backlink analysis|Online reputation management"),
      ],
    },
  ],
};