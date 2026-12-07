// All site copy and structured data lives here.
import { alessioWinners } from "./deep-dives";

export const portfolioTotals = {
  winners: "400",
  adsInTwelveMonths: "1,000+",
  markets: "6",
};

const skinVera = alessioWinners.find(winner => winner.id === "W569")!;

export const site = {
  name: "Jason Cedrick",
  role: "AI Videos, Organic Videos & Motion Graphics",
  email: "jcp.professional.work@gmail.com",
  whatsapp: "+639955098146",
  whatsappDisplay: "+63 995 509 8146",
  linkedin: "https://www.linkedin.com/in/jasonceddy/",
  instagram: "https://www.instagram.com/centralceddy",
  location: "Davao, Philippines",
  timezone: "GMT+8",
  available: true,
  metaDescription:
    "AI Videos, organic video editing and motion graphics for brands and creators. Explore product demos, real-person UGC, podcast edits and animated stories by Jason Cedrick.",
};

export const upworkRecord = {
  profile: "https://www.upwork.com/freelancers/~0185bbf5b9ce9463d8",
  badge: "Top Rated",
  jobSuccess: "100%",
  rating: "4.8/5",
  reviewCount: 13,
};

export const hero = {
  headline:
    "AI Videos. Organic Videos. Motion Graphics.",
  subhead:
    "Video creative for brands and creators: AI-led product demos, real-person content and animated stories. My work for Alessio generated €325K revenue and €190K profit after ad spend across 5 markets.",
  availability:
    "Currently available for short-term projects and ongoing creative retainers.",
  reel: [
    { src: "https://jasonceddy.b-cdn.net/reel-3.mp4", poster: "", label: "Reel 01" },
    { src: "https://jasonceddy.b-cdn.net/0721%20(1)(12).mp4", poster: "", label: "Reel 02" },
    { src: "https://jasonceddy.b-cdn.net/IMG_1001.MP4", poster: "", label: "Reel 03" },
    { src: "https://jasonceddy.b-cdn.net/IMG_1346.MP4", poster: "", label: "Reel 04" },
    { src: "https://jasonceddy.b-cdn.net/reel-2.mp4", poster: "", label: "Reel 05" },
    // ── New slots — paste your Cloudinary URL between the quotes on each `src` line ──
   { src: "https://jasonceddy.b-cdn.net/9_15.mp4", poster: "", label: "Reel 06" },
    { src: "https://jasonceddy.b-cdn.net/AD%203%20SLOSS%20CITY.mp4", poster: "", label: "Reel 07" },
    { src: "https://jasonceddy.b-cdn.net/Melvin.mp4", poster: "", label: "Reel 08" },
    { src: "https://jasonceddy.b-cdn.net/Reel%201%20(Moon%20Restaurant).mp4", poster: "", label: "Reel 09" },
    { src: "https://jasonceddy.b-cdn.net/UGC%2031%20-%20Lia%20Ad%2013%20-%20H1.mov", poster: "", label: "Reel 10" },
  ],
};

export const stats = {
  primary: [
    { value: "€190K", label: "profit after ad spend · Alessio Commerce" },
    { value: "€325K", label: "revenue · Alessio Commerce" },
    { value: portfolioTotals.winners, label: "winning ads across clients" },
    { value: "7,285", label: "purchases · Alessio Commerce" },
    { value: portfolioTotals.markets, label: "markets across clients" },
  ],
  secondary: [
    { value: portfolioTotals.adsInTwelveMonths, label: "ads produced in 12 months across clients" },
    { value: "2,715", label: "conversions · Grit Media sample" },
    { value: `${(skinVera.revenue / skinVera.spend).toFixed(2)}×`, label: "SkinVera ROAS · Alessio Commerce" },
    { value: "5", label: "languages localized" },
  ],
};

export const about = {
  intro: "Creative work is the thing I'd do for free. I just got good enough at it that people pay.",
  photo: "https://jasonceddy.b-cdn.net/portfolio-d498eca27da2c8b0.jpg",
  paragraphs: [
    "I'm Jason Cedrick, 21, based in the Philippines. I produce short-form video content for two kinds of clients: eCommerce brands that need ad creative that actually converts, and founders building authority through personal branding content.",
    "For Alessio Commerce, a multi-product eCommerce business, my work drove €325K in revenue, €190K in profit after ad spend, and 7,285 purchases across five markets. For Grit Media’s US insurance account, I produced 300+ ads in 12 months.",
    "I run lean. Full production from concept to delivery, no waiting on you for raw footage, scripts, or research. AI tools, stock platforms, and creative direction handle the sourcing. You hand me a brief, you get a finished ad ready to launch.",
    "Right now I'm a one-person creative team building toward an agency. The systems and bar I work at are already there.",
  ],
};

export type Service = {
  id: string;
  title: string;
  audience: string;
  body: string;
};

export const services: Service[] = [
  {
    id: "ai-videos",
    title: "AI Videos",
    audience: "For brands that need AI UGC and animated stories.",
    body: "AI UGC, character animation, animated product stories, product demonstrations, unboxing sequences and lifestyle visuals. From the opening hook to the product close-up, each edit is built around your brief and brand.",
  },
  {
    id: "organic-videos",
    title: "Organic Videos",
    audience: "For brands, founders and creators.",
    body: "Real-person UGC, podcast clips, talking-head edits, vlogs and event recaps. Editing, captions, B-roll and pacing for social feeds, with variants for paid campaigns when needed. Content planning and social management are also available.",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    audience: "For products and stories that benefit from animation.",
    body: "Animated typography, graphic overlays and visual design for video. AI-generated character stories are grouped separately under AI Videos.",
  },
  {
    id: "localization",
    title: "Localization & Translation",
    audience: "For brands going international.",
    body: "Ad creative adapted into German, Danish, Swedish, French, Hebrew and English, including currencies, measurements and regional references.",
  },
  {
    id: "production",
    title: "Full Creative Production",
    audience: "From the brief to the finished video.",
    body: "Concept, scripting, sourcing, AI-generated assets, voiceover, editing and delivery. One production workflow across all three specialties.",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  tag: string;
  brief: string;
  did: string;
  results: { label: string; value: string }[];
  highlight?: string;
  image?: string;
  imageHint: string;
  featured?: boolean;
  brandSource?: { label: string; href: string };
  videoCollection?: boolean;
  hasDeepDive?: boolean;
  proof?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "arya", client: "Arya",
    tag: "DTC · Relationship wellness · UGC",
    brief: "Arya offers guided intimacy experiences for couples. I helped its creative team scale ad production by cutting creator footage, product demos, and alternate hooks for testing.",
    did: "Vertical video production and editing.", imageHint: "",
    videoCollection: true,
    results: [{ value: "5", label: "Featured edits" }, { value: "300K+", label: "People using Arya¹" }],
    brandSource: { label: "¹ Audience reported by Arya", href: "https://www.arya.fyi/mothersday/" },
  },
  {
    "slug": "kudos",
    "client": "Kudos",
    "tag": "US shopping rewards · Video editing",
    "brief": "I edited five creator ads for Kudos. In the street skit, I cut from the conversation to the app. The rewards explainer opens with multiple characters before moving into a product walkthrough.",
    "did": "Video editing",
    "imageHint": "",
    "results": [
      {
        "value": "5",
        "label": "Creator edits"
      }
    ],
    brandSource: { label: "Kudos reports 500,000+ members and 10,000+ reviews", href: "https://www.joinkudos.com/explore" },
    "videoCollection": true
  },
  {
    "slug": "weward",
    "client": "WeWard",
    "tag": "Walking rewards · Video editing",
    "brief": "I edited videos for WeWard, the app that rewards people for walking.",
    "did": "Video editing",
    "imageHint": "",
    "results": [],
    "brandSource": {
      "label": "About WeWard",
      "href": "https://www.wewardapp.com/"
    }
  },
  {
    "slug": "bidbus",
    "client": "Bidbus",
    "tag": "Automotive marketplace · Video editing",
    "brief": "I edited videos for Bidbus, where local dealers bid on cars listed by their owners.",
    "did": "Video editing",
    "imageHint": "",
    "results": [],
    "brandSource": {
      "label": "About Bidbus",
      "href": "https://www.bidbus.com/"
    }
  },
  {
    "slug": "globalcomix",
    "client": "GlobalComix",
    "tag": "Digital publishing · Video editing",
    "brief": "I edited videos for GlobalComix, the digital reading platform for comics and manga.",
    "did": "Video editing",
    "imageHint": "",
    "results": [],
    "brandSource": {
      "label": "About GlobalComix",
      "href": "https://globalcomix.com/"
    }
  },
  {
    slug: "sawinery", client: "Sawinery",
    tag: "Woodworking · Holiday gifting · AI animation",
    brief: "Sawinery makes tools and publishes reviews for woodworkers. I helped expand its holiday gift campaign with three animated stories, each edited for vertical and square placements.",
    did: "Vertical video production and editing.", imageHint: "",
    videoCollection: true,
    results: [{ value: "3", label: "Ad concepts" }, { value: "2", label: "Formats per ad" }],
    brandSource: { label: "Sawinery reports a 4.9/5 rating from 300+ verified brand reviews", href: "https://www.sawinery.net/products/gifts-for-woodworkers?variant=52384903856404" },
  },
  {
    slug: "rosani", client: "Rosani",
    tag: "Haircare · AI Videos · Product demos",
    brief: "Three creator-led edits from Rosani’s hair breakage campaign, pairing on-camera hooks with product and hair-detail shots.",
    did: "Vertical video production and editing.", imageHint: "",
    videoCollection: true,
    results: [{ value: "3", label: "Creator edits" }, { value: "9:16", label: "Format" }],
  },
  {
    slug: "alessio-commerce",
    client: "Alessio Commerce Ltd",
    tag: "eCommerce · DTC · Performance Ads · 16 months",
    brief:
      "Scale short-form ad creative output across 5 international markets without sacrificing performance. High-velocity testing, multiple product lines, localized variants.",
    did: "Built a high-volume creative pipeline. Hook-first frameworks, problem-solution structure, localized for each market, tested aggressively, doubled down on winners. Full production from sourcing to delivery, including localized voiceovers and language adaptation.",
    results: [
      { label: "winning ads", value: "101" },
      { label: "revenue", value: "€325,376" },
      { label: "profit after ad spend", value: "€190,567" },
      { label: "purchases", value: "7,285" },
      { label: "avg ROAS", value: "2.41x" },
      { label: "markets", value: "5" },
    ],
    highlight:
      "EnduroFlex (Germany) — single creative generated €30,228 revenue and €14,698 profit after ad spend from 814 purchases in 60 days at 1.95x ROAS.",
    imageHint: "EnduroFlex winning ad still or Meta dashboard screenshot",
    featured: true,
    hasDeepDive: true,
  },
  {
    slug: "grit-media",
    client: "Grit Media Collective LLC",
    tag: "Ad Agency · Insurance Vertical · US Market · 12 months",
    brief:
      "Sustained high-velocity ad creative output for a performance-driven ad agency client. Insurance vertical, US market. Multiple ad concepts, multiple variants per concept, weekly delivery.",
    did: "Built a production system to deliver 25 to 35 short-form video ads per month, every month. Mixed live-action B-roll, AI-generated assets, and voiceover-driven hooks. Maintained creative quality while hitting agency-level volume.",
    results: [
      { label: "ads produced", value: "300+" },
      { label: "verified winners", value: "70" },
      { label: "attributed revenue", value: "$57,714" },
      { label: "profit after ad spend", value: "$15,005" },
      { label: "conversions", value: "2,715" },
      { label: "peak ROI", value: "32.8%" },
    ],
    highlight:
      "Sustained volume of 25-35 production-ready ads per month with measurable ROI across multiple concepts. Production capability typically reserved for full teams.",
    imageHint: "Ads Manager grid screenshot or winning creative still",
    featured: true,
    hasDeepDive: true,
  },
  {
    slug: "temporary-inked",
    client: "TemporaryInked",
    tag: "DTC · Consumer Products · Short-Form Ads · 10 months",
    brief:
      "Short-form ad content for a realistic temporary tattoo brand across TikTok, Instagram Reels, and YouTube Shorts. Fast-paced, scroll-stopping, conversion-focused.",
    did: "Trend-aware, fast-paced edits emphasizing the commitment-free appeal of the product. Hook-led structure, aesthetic storytelling, on-brand pacing. Multiple winning concepts driving purchases at an efficient CPA.",
    results: [
      { label: "30-day store revenue", value: "£61,803" },
      { label: "CPA range", value: "$20-30" },
      { label: "FB followers", value: "13K" },
      { label: "platforms", value: "3" },
    ],
    highlight:
      "Store dashboard showed £61,803 in total store revenue from 1,627 orders over 30 days during active ad campaigns, with multiple ads driving purchases in the $20-30 CPA range.",
    imageHint: "Shopify revenue dashboard + winning ad stills (from PDF p.3)",
    featured: true,
    hasDeepDive: true,
  },
  {
    slug: "ibb",
    client: "Impact Business Breakfast (IBB)",
    tag: "B2B · Authority Brand · Personal Branding · Project-Based",
    brief:
      "Build and execute a content system for a community empowering African entrepreneurs and business leaders. Multi-platform, weekly delivery.",
    did: "Built weekly social calendars. Leadership tips, quotes, polls, infographics, and reels. Layouts and visuals designed for consistent brand identity across Instagram and LinkedIn.",
    results: [
      { label: "IG followers", value: "10,100+" },
      { label: "LinkedIn", value: "1,000+" },
    ],
    highlight:
      "Grew and maintained an active community of 10,100+ Instagram followers and 1,000+ LinkedIn followers with a recognizable, professional brand voice.",
    imageHint: "IBB carousel/infographic designs (from PDF p.9)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-5e72a3198a5a4f4f.png",
      "https://jasonceddy.b-cdn.net/portfolio-b4b7f84280b46a63.png",
      "https://jasonceddy.b-cdn.net/portfolio-595602e1ec473bec.png",
      "https://jasonceddy.b-cdn.net/portfolio-bffbdf1c45d2f7a1.png",
    ],
  },
  {
    slug: "flitsboek",
    client: "FlitsBoek",
    tag: "International Tech · Reading & Audiobook App · Netherlands · Project-Based",
    brief:
      "Promotional video content for a Dutch reading and audiobook app. Book trailers, app walkthroughs, social media clips.",
    did: "Engaging promotional videos aligned with the brand's modern, educational tone. Highlighted key product features and use cases.",
    results: [
      { label: "followers", value: "23.7K" },
      { label: "market", value: "Netherlands" },
    ],
    highlight:
      "Content supported visibility growth and app download campaigns. Worked alongside the marketing team to maintain brand consistency.",
    imageHint: "App promo video still / editing timeline (from PDF p.7)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-41153f79b0b375a2.png",
      "https://jasonceddy.b-cdn.net/portfolio-3dcbf407289fb9c2.png",
      "https://jasonceddy.b-cdn.net/portfolio-fd9f95de07d94eda.png",
    ],
  },
  {
    slug: "sure-health-360",
    client: "Sure Health 360, Sure RN, Sure MD",
    tag: "Healthcare · Local PH Brand · Social Media Growth · 1.5 Years",
    brief:
      "Manage and grow the social presence of a Davao-based medical and wellness clinic. Strategy, content, design, performance review.",
    did: "Created reels, graphics, and carousels promoting wellness services and health education. Maintained brand consistency, professional health-focused identity.",
    results: [
      { label: "IG growth", value: "0 → 5,000+" },
      { label: "reach", value: "48.4K" },
    ],
    highlight:
      "Scaled the brand's Instagram to 5,000+ followers and established a strong, trusted local online presence.",
    imageHint: "Health graphics + Meta Business Suite insights (from PDF p.11)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-22acafa9d67bbd9c.png",
      "https://jasonceddy.b-cdn.net/portfolio-b26073d768d02903.png",
      "https://jasonceddy.b-cdn.net/portfolio-e456957fd7acdb96.png",
      "https://jasonceddy.b-cdn.net/portfolio-42503a3a9179ba85.png",
    ],
  },
  {
    slug: "geobravotv",
    client: "GeoBravoTV",
    tag: "Audience Growth · Creator Strategy · YouTube · Project-Based",
    brief:
      "Grow a YouTube channel from near-zero to a working subscriber base. Social media management, content strategy, optimization.",
    did: "Content strategy built around algorithm-aware formats. Social media management across platforms. Optimization for retention and discovery.",
    results: [
      { label: "subs growth", value: "20 → 2,000" },
      { label: "views", value: "36,000+" },
      { label: "timeframe", value: "1 month" },
    ],
    highlight:
      "Grew the channel from 20 to 2,000 subscribers in 1 month. 36,000+ video views generated during the growth period.",
    imageHint: "YouTube analytics graph + thumbnails (from PDF p.4)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-d81d4f7a4168e08f.png",
    ],
  },
];

export const process = [
  { n: "01", title: "Brief", body: "We align on goals, audience, market, format, and references. Async-friendly. A 10-minute Loom or a written brief is usually enough." },
  { n: "02", title: "Research & sourcing", body: "I source angles, references, footage, voiceover tracks, and assets from stock platforms, social media, the web, and AI tools. No waiting on you to deliver raw clips." },
  { n: "03", title: "Production", body: "Edit, design, animate, localize. Built in-house using a stack that combines traditional editing tools and modern AI assistants. Multiple variants per concept where useful." },
  { n: "04", title: "Delivery", body: "Ready-to-launch files in every aspect ratio you need. Localized variants if requested. Naming conventions and folder structure that your media buyer or social manager will actually thank you for." },
  { n: "05", title: "Iteration", body: "Performance data feeds the next round. Winners get more variants. Losers get killed. The point is finding the angles that work, fast." },
];

export const stack = {
  ai: [
    "Claude — writing, scripting, strategy",
    "ChatGPT — writing, ideation",
    "Gemini — research, ideation",
    "Nanobanana — image generation",
    "Veo 3 — video generation",
    "Sora 2 — video generation",
    "Higgsfield — video generation",
    "HeyGen — AI avatars, voiceover video",
    "Runway — video generation, editing AI",
  ],
  production: [
    "Buffer — social scheduling",
    "CapCut — short-form editing",
    "Adobe Premiere Pro — editing",
    "After Effects — motion design",
    "DaVinci Resolve — color & finishing",
  ],
};

export const languages = {
  ready: [
    { code: "DE", name: "German" },
    { code: "DA", name: "Danish" },
    { code: "SV", name: "Swedish" },
    { code: "FR", name: "French" },
    { code: "HE", name: "Hebrew" },
    { code: "EN", name: "English (native fluency)" },
    { code: "TL", name: "Filipino / Tagalog (native)" },
  ],
  markets: ["Germany", "France-Belgium", "France-Canada", "Israel", "Netherlands", "United States", "Philippines"],
};

export type Testimonial = {
  quote?: string;
  result?: string;
  name: string;
  role: string;
  avatar?: string;
  proof?: string[];
};

export const testimonials: Testimonial[] = [
  {
    quote: "Very good job — the quality is good. Now that we're three, we really need you.",
    name: "Alessio Commerce",
    role: "Multi-product eCommerce business (EU)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-11ce917279195d90.png",
      "https://jasonceddy.b-cdn.net/portfolio-45e0e33ba24808d8.png",
      "https://jasonceddy.b-cdn.net/portfolio-47e325678a683ace.png",
      "https://jasonceddy.b-cdn.net/portfolio-5390c73b52d8f847.png",
    ],
  },
  {
    result: "70 verified winning ads and 2,715 conversions across the sampled Grit Media campaigns.",
    name: "Grit Media",
    role: "Performance ad agency (US)",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-aca0b3f1b013193c.png",
      "https://jasonceddy.b-cdn.net/portfolio-1e8bb795c52bc7e3.png",
      "https://jasonceddy.b-cdn.net/portfolio-7563a5c3c25a314d.png",
      "https://jasonceddy.b-cdn.net/portfolio-220646fc3fd79b15.png",
    ],
  },
  {
    quote: "You did so well with the B-roll clips — I love it, good job on your edits.",
    name: "TemporaryInked",
    role: "DTC consumer brand",
    proof: [
      "https://jasonceddy.b-cdn.net/portfolio-89c4801c8838617b.png",
      "https://jasonceddy.b-cdn.net/portfolio-015be6c786737283.png",
      "https://jasonceddy.b-cdn.net/portfolio-626118a5be93e146.png",
      "https://jasonceddy.b-cdn.net/portfolio-87645f5ef868f791.png",
    ],
  },
];

export const faqs = [
  { q: "What's your typical turnaround?", a: "Standard ads ship in 2 to 4 business days from brief. Rush turnaround is available depending on scope. Retainer clients get priority slots in the production schedule." },
  { q: "Do you require raw footage from me?", a: "No. I run full production from scratch. Stock platforms, AI-generated assets, social media references, and web sourcing handle the assets. You can provide raw footage if you have it, but you don't have to." },
  { q: "Can you produce in my brand's language?", a: "Yes. I localize ads in German, Danish, Swedish, French, Hebrew, and English. Other languages on request." },
  { q: "What's your pricing?", a: "Project pricing depends on scope, volume, and turnaround. Retainer pricing depends on monthly creative output. Email me with what you're working on and I'll send a quote within 24 hours." },
  { q: "Do you work with agencies or only direct brands?", a: "Both. I work directly with DTC brands and founders, and I also handle white-label production for agencies that need extra creative capacity." },
  { q: "What size of brand do you work best with?", a: "DTC brands spending €10K+ per month on paid social, founders with an active audience or a plan to build one, and agencies running multiple client accounts. If you're earlier stage, message me anyway. I'm selective but not snobbish." },
  { q: "Where are you based and what timezones do you work?", a: "Philippines (GMT+8). I work with clients across Europe, North America, and the Middle East. Async-friendly. Real-time calls available within reasonable overlap." },
];
