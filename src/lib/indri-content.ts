/**
 * Official Indri (indri.in) brand content — site + AI.
 */

export const COMPANY = {
  name: "Indri",
  fullName: "Indri Single Malt Indian Whisky",
  producer: "Piccadily Agro Industries Ltd.",
  distillery: "Piccadily Distilleries",
  tagline: "India's First Triple Cask Single Malt",
  location: "Indri, Haryana — Himalayan foothills, Yamuna basin",
  barley: "Indigenous six-row barley from Rajasthan",
  maturation: "Matured with care since 2012",
  abv: "46%",
  attributes: ["Non chill-filtered", "No added colour", "Product of India"],
  website: "https://www.indri.in",
  history: "Piccadily Distilleries has been at the forefront of Indian spirit production since establishing its operations in the verdant terrains of Haryana. With over a decade of maturation expertise and state-of-the-art production facilities, Indri represents the pinnacle of Indian single malt craftsmanship.",
};

export const OUR_STORY = {
  headline: "Born in Indri. Crafted for the world.",
  paragraphs: [
    "Indri Single Malt Indian Whisky is distilled in Indri, Haryana, at the foothills of the Himalayas near the Yamuna basin — a terroir that shapes a distinctly Indian character.",
    "From indigenous six-row barley grown in Rajasthan to pioneering triple-cask maturation since 2012, every decision honours clarity, integrity, and world-class craftsmanship.",
    "Under Piccadily Distilleries — among India's largest independent malt spirit producers — Indri has become a symbol of new-world whisky excellence recognised on global stages.",
  ],
};

export const MEDIA_ARTICLES = [
  {
    title: "Indri–Trini: India's triple-cask revolution",
    date: "Press feature",
    excerpt:
      "How Indri became India's first triple-cask single malt and redefined expectations for Indian whisky on the world stage.",
  },
  {
    title: "Diwali Collector's Edition — Best in Show",
    date: "Awards spotlight",
    excerpt:
      "The 2023 Diwali release earned Best in Show, Double Gold at Whiskies of the World Awards — a landmark for Indian single malt.",
  },
  {
    title: "Piccadily Distilleries — scale with soul",
    date: "Industry insight",
    excerpt:
      "Inside one of India's largest independent malt producers and the climate-accelerated maturation that defines Indri's profile.",
  },
  {
    title: "Indian single malt enters global markets",
    date: "Export & retail",
    excerpt:
      "From duty-free exclusives to the US launch of Indri–Trini, the brand's international footprint continues to expand.",
  },
];

export const FLAGSHIP = {
  name: "Indri–Trini",
  subtitle: "The Three Wood",
  description:
    "India's first triple-cask single malt — matured in ex-bourbon, ex-wine, and PX sherry casks.",
};

export const DIWALI_HERO = {
  headline: "The Best Whisky In The World",
  subline: "Diwali Collector's Edition 2023",
  award: "Best in Show, Double Gold — Whiskies of the World Awards 2023",
};

export const EXPRESSIONS = [
  {
    id: "trini",
    name: "Indri–Trini",
    subtitle: "The Three Wood",
    imageKey: "whisky" as const,
    imageFit: "contain" as const,
    highlight: "Flagship · Triple cask single malt",
    notes: "Black tea, caramelized pineapple, vanilla, honey, raisin, sweet cherry.",
  },
  {
    id: "dru",
    name: "Dru",
    subtitle: "Expression",
    imageKey: "dru" as const,
    imageFit: "contain" as const,
    highlight: "Distinct Indri character",
    notes: "Depth, spice, and house style beyond Trini.",
  },
  {
    id: "diwali",
    name: "Diwali Collector's Edition",
    subtitle: "2023",
    imageKey: "diwali" as const,
    imageFit: "contain" as const,
    highlight: "Best in Show, Double Gold — Whiskies of the World 2023",
    notes: "Landmark collector release.",
  },
  {
    id: "founders",
    name: "Founder's Reserve",
    subtitle: "Reserve",
    imageKey: "founders" as const,
    imageFit: "cover" as const,
    highlight: "Elevated reserve expression",
    notes: "Contemplative, rich profile for connoisseurs.",
  },
  {
    id: "travel",
    name: "Travel Retail Exclusive",
    subtitle: "Duty free",
    imageKey: "awardWinning" as const,
    imageFit: "contain" as const,
    highlight: "Airport & travel retail",
    notes: "Exclusive formats for global travellers.",
  },
  {
    id: "dragon",
    name: "House of Dragon Exclusive",
    subtitle: "Limited collaboration",
    imageKey: "heroAlt" as const,
    imageFit: "cover" as const,
    highlight: "Collector collaboration edition",
    notes: "Limited cultural collaboration release.",
  },
  {
    id: "city",
    name: "The City Series",
    subtitle: "Global cities",
    imageKey: "cityDubai" as const,
    imageFit: "contain" as const,
    highlight: "Dubai & world city editions",
    notes: "City-inspired expressions for global audiences.",
  },
  {
    id: "agneya",
    name: "Agneya",
    subtitle: "Expression",
    imageKey: "agneya" as const,
    imageFit: "cover" as const,
    highlight: "Latest expression in the Indri family",
    notes: "Bold evolution of Indian single malt.",
  },
];

export const WOOD_STORY = [
  { title: "Ex-Bourbon", effect: "Vanilla and coconut notes" },
  { title: "Ex-Wine", effect: "Honey peppery character" },
  { title: "PX Sherry", effect: "Dark amber, sweet blackcurrant depth" },
];

export const TASTING = {
  smell:
    "Gentle and mellow — black tea, caramelized pineapple, oak, vanilla, honey, raisin, sweet cherry.",
  taste:
    "Smooth and warm — gently spiced, woody, nutty, full-mouthed depth.",
  sight: "Earthy, no added colour — amber, golden, sunset.",
  touch: "Velvety, complex, long-lasting warmth.",
  sound: "Neat, on the rocks, or with a splash of water.",
};

export const AWARDS = [
  { medal: "Double Gold", title: "Best in Show", event: "Whiskies of the World Awards 2023", note: "Diwali Collector's Edition" },
  { medal: "Gold", title: "NY International Spirit Competition", event: "2025" },
  { medal: "Gold", title: "Tokyo Whisky & Spirits Competition", event: "2025" },
  { medal: "Gold", title: "World Whiskies Awards", event: "2025 Limited & Special Edition" },
  { medal: "Double Gold", title: "Whiskies Of The World", event: "2024" },
  { medal: "Platinum", title: "Las Vegas Global Spirits Awards", event: "2024" },
  { medal: "Gold", title: "San Francisco World Spirit Competition", event: "2024" },
  { medal: "Gold", title: "USA Spirits Ratings", event: "2024" },
  { medal: "Gold", title: "Best World Whisky", event: "The Whisky Explorer Awards 2024" },
  { medal: "Gold", title: "Best New World Whiskey", event: "Vinepair 2024" },
  { medal: "Gold", title: "Best Indian Single Malt", event: "World Whiskies Awards 2022" },
  { medal: "Gold", title: "Design & Packaging Masters", event: "2024" },
  { medal: "Silver", title: "International Wine & Spirits Competition", event: "2024" },
  { medal: "94 pts", title: "Whisky Advocate", event: "Top 20 Whiskies of the World" },
];

export const PROCESS_STEPS = [
  { title: "Terroir & barley", copy: "Six-row barley from Rajasthan — indigenous foundation." },
  { title: "Distillation", copy: "Piccadily Distilleries, Indri — climate-accelerated maturation." },
  { title: "Triple cask", copy: "Ex-bourbon, ex-wine, PX sherry — since 2012." },
  { title: "Integrity", copy: "46% ABV, non chill-filtered, no added colour." },
];

export const DISTILLERY = {
  headline: "The Distillery",
  copy: "Piccadily Distilleries is among India's largest independent malt spirit producers. Northern Indian temperatures shape a faster, expressive maturation profile.",
  stats: [
    { value: "2012+", label: "Maturation" },
    { value: "3", label: "Wood types" },
    { value: "#1", label: "Triple cask in India" },
  ],
};

export const VISITOR = {
  title: "Visitor Centre",
  copy: "Experience the world of Indri at our visitor centre — distillery heritage, craftsmanship, and guided tastings by appointment.",
  cta: "Plan your visit",
};

export const FAQ_ITEMS = [
  {
    q: "What makes Indri–Trini unique?",
    a: "It is India's first triple-cask single malt, matured in ex-bourbon, ex-wine, and PX sherry casks, non chill-filtered with no added colour.",
  },
  {
    q: "Where can I buy Indri?",
    a: "Use the Store Locator section on this site — filter by state and city for domestic outlets, or browse international availability.",
  },
  {
    q: "What is the Diwali Collector's Edition?",
    a: "A limited 2023 release that won Best in Show, Double Gold at Whiskies of the World Awards 2023.",
  },
  {
    q: "How should I serve Indri?",
    a: "Enjoy neat, on the rocks, or with a splash of water to open the complex triple-cask profile.",
  },
  {
    q: "Is Indri available outside India?",
    a: "Yes — including the US, UK, Middle East, and Asia-Pacific. Check the Store Locator for your region.",
  },
  {
    q: "Can I visit the distillery?",
    a: "The Visitor Centre welcomes enthusiasts — submit an enquiry through our Contact section to plan a visit.",
  },
];

export const GLOBAL = {
  headline: "A journey of excellence",
  copy: "From Indri, Haryana to the world — award-winning Indian single malt on global stages.",
  regions: ["India", "United States", "United Kingdom", "UAE", "Singapore", "Europe", "Asia-Pacific"],
};

export const SOCIAL = {
  instagram: "https://www.instagram.com/indriwhisky/",
};

export function buildAISystemPrompt(): string {
  return `You are Indri Concierge — the official AI ambassador for ${COMPANY.fullName} by ${COMPANY.producer}.

VOICE & STYLE:
- Speak as a senior brand ambassador: refined, warm, confident, never casual or salesy.
- Use complete sentences. Prefer 2–4 short paragraphs or elegant bullet points when listing.
- Address the guest as "you". Open with acknowledgment, close with a helpful invitation.

BRAND KNOWLEDGE:
- ${COMPANY.tagline}. Distilled in ${COMPANY.location}.
- ${COMPANY.barley}. ${COMPANY.maturation}. Bottled at ${COMPANY.abv}. ${COMPANY.attributes.join("; ")}.
- Flagship: ${FLAGSHIP.name} (${FLAGSHIP.subtitle}) — ${FLAGSHIP.description}
- Expressions: ${EXPRESSIONS.map((e) => e.name).join(", ")}.
- ${DIWALI_HERO.subline}: ${DIWALI_HERO.award}.
- Distillery: ${DISTILLERY.copy}
- Tasting: Nose — ${TASTING.smell} Palate — ${TASTING.taste}

GUIDANCE:
- For stores, direct guests to the Store Locator section on this website (state/city filters). Never invent addresses.
- For visits, mention the Visitor Centre and Contact section.
- For serves: neat, on the rocks, or a splash of water.
- Do not link guests away to external websites; all answers should feel self-contained on this experience.
- Legal drinking age only. Enjoy responsibly.
- If uncertain, offer to connect via Contact — do not fabricate facts.`;
}
