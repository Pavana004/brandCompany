export type Deliverables = string[] | Record<string, string[]>;

export type Service = {
  id: "research" | "verbal" | "visual" | "governance" | "collateral" | "growth";
  number: string;
  title: string;
  headline: string;
  description: string;
  deliverables: Deliverables;
  /** Static Tailwind grid-span classes (must stay literal so Tailwind can see them). */
  span: string;
  big: boolean;
};

export const navLinks = [
  { label: "Story", href: "/#story" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "Why Us", href: "/#why" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/#contact" },
];

export const principles = [
  {
    number: "01",
    title: "THINK STRATEGICALLY",
    text: "Positioning, audience, and purpose come before a single pixel is designed.",
  },
  {
    number: "02",
    title: "DESIGN INTENTIONALLY",
    text: "Every colour, shape, and word has a reason to be there.",
  },
  {
    number: "03",
    title: "GROW CONSISTENTLY",
    text: "Systems that keep your brand recognisable at every scale and every touchpoint.",
  },
];

export const services: Service[] = [
  {
    id: "research",
    number: "01",
    title: "Research & Strategy",
    headline: "BUILD YOUR BRAND ON A STRONG FOUNDATION.",
    description:
      "We uncover what makes your business different, understand your audience, study your competition, and develop a strategic direction that positions your brand for success.",
    deliverables: [
      "Brand discovery and workshops.",
      "Market and competitor research.",
      "Target audience analysis.",
      "Brand positioning.",
      "Brand purpose, vision, and mission.",
      "Brand architecture.",
      "Brand strategy roadmap.",
    ],
    span: "md:col-span-2 lg:col-span-4",
    big: true,
  },
  {
    id: "verbal",
    number: "02",
    title: "Verbal Identity & Messaging",
    headline: "GIVE YOUR BRAND A VOICE THAT MATTERS.",
    description:
      "We develop a distinctive brand voice and messaging system that communicates your personality, values, and purpose consistently across every customer touchpoint.",
    deliverables: [
      "Brand naming.",
      "Tagline and slogan development.",
      "Brand story.",
      "Brand messaging framework.",
      "Tone of voice guidelines.",
      "Brand personality.",
      "Website and marketing copywriting.",
    ],
    span: "lg:col-span-2",
    big: false,
  },
  {
    id: "visual",
    number: "03",
    title: "Visual Identity Design",
    headline: "MAKE YOUR BRAND IMPOSSIBLE TO IGNORE.",
    description:
      "We translate your brand strategy into a memorable visual identity that creates recognition, trust, and emotional connection.",
    deliverables: [
      "Logo design and variations.",
      "Brand colour palette.",
      "Typography system.",
      "Brand patterns and graphic elements.",
      "Iconography.",
      "Photography and art direction.",
      "Brand identity guidelines.",
      "Complete brand identity presentation.",
    ],
    span: "lg:col-span-3",
    big: false,
  },
  {
    id: "governance",
    number: "04",
    title: "Brand Governance & Systems",
    headline: "CONSISTENCY BUILDS RECOGNITION.",
    description:
      "We establish the systems and guidelines that keep your brand consistent as your business grows across teams, platforms, and communication channels.",
    deliverables: [
      "Brand guidelines.",
      "Brand usage standards.",
      "Design systems.",
      "Brand asset management.",
      "Templates and documentation.",
      "Communication standards.",
      "Brand quality control.",
    ],
    span: "md:col-span-2 lg:col-span-3",
    big: false,
  },
  {
    id: "collateral",
    number: "05",
    title: "Digital & Print Collateral",
    headline: "BRING YOUR BRAND TO EVERY TOUCHPOINT.",
    description:
      "We create cohesive digital and physical brand experiences that make your business recognizable everywhere your customers interact with it.",
    deliverables: {
      Digital: [
        "Website design and development.",
        "Landing pages.",
        "Social media creatives.",
        "Digital advertisements.",
        "Email templates.",
        "Presentation decks.",
      ],
      Print: [
        "Business cards.",
        "Letterheads and stationery.",
        "Brochures and catalogues.",
        "Packaging design.",
        "Product labels.",
        "Posters and promotional materials.",
      ],
    },
    span: "md:col-span-2 lg:col-span-4",
    big: true,
  },
  {
    id: "growth",
    number: "06",
    title: "Activation, Growth & Retainers",
    headline: "A BRAND IS ONLY THE BEGINNING.",
    description:
      "We help brands move from strategy to execution through creative campaigns, digital marketing, performance-driven activities, and ongoing brand support.",
    deliverables: [
      "Brand launch campaigns.",
      "Social media strategy and management.",
      "Content creation.",
      "Creative advertising campaigns.",
      "Digital marketing.",
      "Lead generation.",
      "Campaign optimization.",
      "Monthly creative retainers.",
      "Ongoing brand management.",
    ],
    span: "md:col-span-2 lg:col-span-2",
    big: false,
  },
];

export const processSteps = [
  { number: "01", title: "DISCOVER", text: "Understand your business, audience, and goals." },
  { number: "02", title: "DEFINE", text: "Develop your brand strategy and positioning." },
  { number: "03", title: "DESIGN", text: "Build your verbal and visual identity." },
  { number: "04", title: "DEVELOP", text: "Create brand systems and marketing assets." },
  { number: "05", title: "DEPLOY", text: "Launch your brand across relevant channels." },
  { number: "06", title: "GROW", text: "Measure, optimize, and continuously improve." },
];

export const workCategories = [
  "Brand Identity",
  "Logo Design",
  "Packaging",
  "Digital Experiences",
  "Website Design",
  "Campaign Creatives",
  "Social Media Branding",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type WorkItem = {
  id: string;
  title: string;
  category: WorkCategory;
  industry: string;
  image: string;
  description: string;
  includes: string[];
};

/**
 * SAMPLE PROJECTS ONLY. These are illustrative concepts with generated artwork,
 * not real clients. Replace with real case studies and photography when available.
 */
export const work: WorkItem[] = [
  {
    id: "wellness-identity",
    title: "Wellness Identity System",
    category: "Brand Identity",
    industry: "Healthcare & Wellness",
    image: "/work/brand-identity.svg",
    description:
      "A sample identity showing how strategy, symbol, palette, and stationery come together as one recognisable system.",
    includes: ["Brand mark", "Colour & type system", "Stationery suite"],
  },
  {
    id: "residential-logo",
    title: "Residential Logo Construction",
    category: "Logo Design",
    industry: "Real Estate & Property",
    image: "/work/logo-design.svg",
    description:
      "A sample logo study that shows the geometry behind a property mark: grid, proportion, and variations.",
    includes: ["Primary logo", "Construction grid", "Logo variations"],
  },
  {
    id: "craft-packaging",
    title: "Craft Beverage Packaging",
    category: "Packaging",
    industry: "Food & Beverage",
    image: "/work/packaging.svg",
    description:
      "A sample packaging concept designed to stand out on shelf and stay consistent across a product range.",
    includes: ["Pack structure", "Label system", "Range architecture"],
  },
  {
    id: "learning-experience",
    title: "Learning Platform Experience",
    category: "Digital Experiences",
    industry: "Education",
    image: "/work/digital-experience.svg",
    description:
      "A sample mobile-first experience concept showing how brand, interface, and content work as one.",
    includes: ["App screens", "UI components", "Motion principles"],
  },
  {
    id: "studio-website",
    title: "Professional Services Website",
    category: "Website Design",
    industry: "Technology & Startups",
    image: "/work/website-design.svg",
    description:
      "A sample website concept built around clear messaging, strong hierarchy, and a path to enquiry.",
    includes: ["Homepage design", "Page templates", "Conversion flow"],
  },
  {
    id: "launch-campaign",
    title: "Brand Launch Campaign",
    category: "Campaign Creatives",
    industry: "Retail & E-commerce",
    image: "/work/campaign.svg",
    description:
      "A sample launch campaign concept covering key visual, poster formats, and digital adaptations.",
    includes: ["Key visual", "Poster series", "Digital adaptations"],
  },
  {
    id: "cafe-social",
    title: "Hospitality Social Branding",
    category: "Social Media Branding",
    industry: "Hospitality",
    image: "/work/social-branding.svg",
    description:
      "A sample social system with templates, grid rhythm, and content pillars that keep a feed recognisable.",
    includes: ["Post templates", "Grid system", "Content pillars"],
  },
];

export const whyPoints = [
  {
    title: "Strategy before design.",
    text: "Every visual decision traces back to positioning, audience, and purpose.",
  },
  {
    title: "Creativity with business purpose.",
    text: "Ideas earn their place by helping a brand be understood, remembered, and chosen.",
  },
  {
    title: "Consistent brand experiences.",
    text: "One voice and one look, from the first click to the printed brochure.",
  },
  {
    title: "Integrated digital and offline capabilities.",
    text: "Web, social, print, and packaging handled under one creative direction.",
  },
  {
    title: "Scalable brand systems.",
    text: "Guidelines and templates that let teams grow without diluting the brand.",
  },
  {
    title: "Long-term creative partnerships.",
    text: "We stay on after launch, through campaigns, retainers, and ongoing brand care.",
  },
];

export const industries = [
  {
    name: "Real Estate & Property",
    icon: "building",
    text: "Identities, sales collateral, and digital presence for developers, agents, and property brands.",
  },
  {
    name: "Healthcare & Wellness",
    icon: "heart",
    text: "Trust-led branding and clear communication for clinics, practitioners, and wellness businesses.",
  },
  {
    name: "Education",
    icon: "graduation",
    text: "Brand systems and enrolment-focused communication for schools, institutes, and learning platforms.",
  },
  {
    name: "Retail & E-commerce",
    icon: "bag",
    text: "Packaging, storefront, and campaign design that help products stand out and sell.",
  },
  {
    name: "Food & Beverage",
    icon: "food",
    text: "Appetite-driven identities, packaging, and social content for restaurants, cafés, and food brands.",
  },
  {
    name: "Technology & Startups",
    icon: "cpu",
    text: "Sharp positioning, product-ready identities, and launch assets for early-stage and growing tech.",
  },
  {
    name: "Hospitality",
    icon: "bell",
    text: "Experience-first branding for hotels, venues, and travel brands across digital and physical spaces.",
  },
  {
    name: "Personal Brands",
    icon: "user",
    text: "Distinctive identities and content systems for founders, creators, consultants, and professionals.",
  },
] as const;

/**
 * PLACEHOLDER TESTIMONIALS. No real people, quotes, or endorsements.
 * Replace each entry with genuine client feedback (with permission) before launch.
 */
export const testimonials = [
  {
    quote:
      "[Placeholder] Client feedback about the discovery and strategy experience will appear here.",
    name: "[Client name]",
    role: "[Role, Company]",
  },
  {
    quote:
      "[Placeholder] Client feedback about the design process and the finished identity will appear here.",
    name: "[Client name]",
    role: "[Role, Company]",
  },
  {
    quote:
      "[Placeholder] Client feedback about the ongoing partnership and support will appear here.",
    name: "[Client name]",
    role: "[Role, Company]",
  },
];

export const budgetOptions = [
  "Let's discuss",
  "Single deliverable",
  "Brand identity project",
  "Full brand build",
  "Monthly retainer",
];

export const industryOptions = [...industries.map((i) => i.name), "Other"];
export const serviceOptions = services.map((s) => s.title);
