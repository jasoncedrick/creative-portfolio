import type { PortfolioCategory } from "./portfolio";
export type ServicePage = {
  slug: string; title: PortfolioCategory; eyebrow: string; intro: string; detail: string;
  cover: string; deliverables: string[]; reelIds: string[]; videoIds?: string[]; note?: string;
};
export const servicePages: ServicePage[] = [
  {
    slug: "ai-videos", title: "AI Videos", eyebrow: "AI UGC / ANIMATION / PRODUCT",
    intro: "From an AI creator to a fully animated story.",
    detail: "Creator-style product demos, character-led animation and AI product visuals. Explore the different ways I turn a product brief into video.",
    cover: "https://jasonceddy.b-cdn.net/portfolio-40753b06c2b4fb99.jpg",
    deliverables: ["AI UGC and avatar videos", "AI animation and character stories", "Product demos and lifestyle visuals", "Hook variations and localized edits"],
    reelIds: ["haircare-avatar", "sawinery-song", "calendar-unboxing"],
  },
  {
    slug: "organic-videos", title: "Organic Videos", eyebrow: "REAL PEOPLE / SOCIAL / STORYTELLING",
    intro: "Real people. Stories worth watching.",
    detail: "UGC, podcast clips, vlogs and event films shaped through pacing, captions and a strong opening. This collection includes real-person content used in both organic posts and paid campaigns.",
    cover: "https://jasonceddy.b-cdn.net/portfolio-2ca2ce3054e3cb91.jpg",
    deliverables: ["Real-person UGC and talking-head edits", "Podcast clips and personal-brand content", "Vlogs, events and social recaps", "Captions, B-roll and alternate hooks"],
    reelIds: ["benjamin-maths-tier-list", "fullclass-tier-list", "dog-house"],
  },
  {
    slug: "motion-graphics", title: "Motion Graphics", eyebrow: "SAAS / PRODUCT LAUNCHES / BRAND MOTION",
    intro: "Make the message visible.",
    detail: "SaaS explainers, product launches and brand animation. Interfaces, typography and dimensional elements come together to show how a product works and why it matters.",
    cover: "https://jasonceddy.b-cdn.net/portfolio-5492f3e6dd420d49.jpg",
    deliverables: ["SaaS and product explainer videos", "Product launches and social cutdowns", "Interface and data animation", "Logo animation and brand motion"],
    reelIds: ["motion-1Dbi6vEhdg0ixiC6LCBmrgUAtNMQjvzKD", "motion-12uOIk-fmhKWuEG_LolZTTdeYqTgZUxaS", "motion-1E9ZhGA7qMWXMe0Fr55aJVyhdtGtUvLAo"],
  },
];
