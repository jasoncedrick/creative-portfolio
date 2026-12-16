export const portfolioCategories = [
  { name: "AI Videos", slug: "ai-videos", description: "AI UGC, AI animation, product demos, fashion visuals and unboxing videos." },
  { name: "Organic Videos", slug: "organic-videos", description: "Real-person UGC, podcast clips, creator edits and event films. Includes content made for paid campaigns." },
  { name: "Motion Graphics", slug: "motion-graphics", description: "Graphic animation, kinetic typography and animated design elements." },
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number]["name"];

export type PortfolioVideo = {
  id: string;
  brand: string;
  title: string;
  category: PortfolioCategory;
  format: string;
  description: string;
  poster: string;
  duration: number;
  orientation: "portrait" | "landscape";
  cuts?: Array<Pick<PortfolioVideo, "src" | "poster" | "title" | "orientation" | "description">>;
  src?: string;
  streamId?: string;
  driveId?: string;
};

// Titles describe the reviewed creative. Performance results belong to verified case studies.
export const portfolioVideos: PortfolioVideo[] = [
  {
    "id": "arya-34fd1fb8",
    "brand": "Arya",
    "title": "18 Years, Still Exciting",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "29-second Meta cut. I led with Rachel's 18-year marriage story so you're already invested before Arya even appears.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-0c1565d4dfaca826.jpg",
    "duration": 29,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/arya-featured.mp4",
    "streamId": "34fd1fb8-5553-425e-9390-f09ea8f1d96d"
  },
  {
    "id": "arya-0f65dcdb",
    "brand": "Arya",
    "title": "Secret List",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Straight into a text message. Once you're curious, I cut clean into the gift box and quiz.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-4f9fb55183325fae.jpg",
    "duration": 64,
    "orientation": "portrait",
    "streamId": "0f65dcdb-c017-4334-8f6d-1ef5710b2cd6"
  },
  {
    "id": "arya-6775b99f",
    "brand": "Arya",
    "title": "Warm, Warmer, Hot",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Three quick visual beats up front so you get how the couples game works fast.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-af36b426a39e4569.jpg",
    "duration": 47,
    "orientation": "portrait",
    "streamId": "6775b99f-7737-4d6a-85b4-3b795a325b90"
  },
  {
    "id": "arya-8a995334",
    "brand": "Arya",
    "title": "Butterflies",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Same creator, brand-new hook. I cut this alternate opening so Arya's media buyer could test two emotional angles head-to-head without shooting new footage.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-5af15a39c45e95c2.jpg",
    "duration": 35,
    "orientation": "portrait",
    "streamId": "8a995334-b72a-4ec9-b555-c9cb4c0cab79"
  },
  {
    "id": "arya-747272e5",
    "brand": "Arya",
    "title": "Fantasyland",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Real living-room energy. I kept the couple's normal night routine intact so it doesn't feel like an ad.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-86c811b0b7517d75.jpg",
    "duration": 58,
    "orientation": "portrait",
    "streamId": "747272e5-141e-418a-b4d0-8bc1b6dae20e"
  },
  {
    "id": "kudos-street",
    "brand": "Kudos",
    "title": "Street-style skit",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Street-side 'which card should I swipe?' debate. I held the banter until the question hooked, then cut straight into the Kudos app.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-3cf8fc6839081ee6.jpg",
    "duration": 45,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Kudos_Ad_v3_Hook2_music.mp4"
  },
  {
    "id": "kudos-rewards",
    "brand": "Kudos",
    "title": "Rewards explainer",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Fast multi-character banter up front, then I slowed the cut down so you can actually follow the app walkthrough.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-71c650a97d1baa78.jpg",
    "duration": 75,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Kudos87_Hook1.mp4"
  },
  {
    "id": "kudos-duo",
    "brand": "Kudos",
    "title": "Liana & Lex",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Liana and Lex trading lines fast. Built to hold a 74-second skit all the way to the branded close.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-1f436fbc9176e128.jpg",
    "duration": 74,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/UGC%20142%20-%20Liana%20%2B%20Lex%20-%20H3.mp4"
  },
  {
    "id": "kudos-car",
    "brand": "Kudos",
    "title": "In-car conversation",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "Parked-car chat. Keeps the credit-card offer casual.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-73b9e0d9a7aa74c7.jpg",
    "duration": 56,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/ugc%20113%20h3.mp4"
  },
  {
    "id": "kudos-talking",
    "brand": "Kudos",
    "title": "Talking-head demo",
    "category": "Organic Videos",
    "format": "UGC ads",
    "description": "I took a straight talking-head read and broke it up with timed app screens so you don't zone out.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-003c05445b1b955b.jpg",
    "duration": 60,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/ugc%20111%20h3.mp4"
  },
  {
    "id": "benjamin-maths-tier-list",
    "brand": "Benjamin Maths",
    "title": "Study methods tier list",
    "category": "Organic Videos",
    "format": "Talking-head / tier list",
    "description": "Live S-to-D tier board on screen. Students watch all 77 seconds just to argue the rankings in the comments.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-2584582d1bd28e9b.jpg",
    "duration": 77,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-6d533cabd57e3e24.mp4"
  },
  {
    "id": "fullclass-tier-list",
    "brand": "FullClass",
    "title": "Student acquisition tier list",
    "category": "Organic Videos",
    "format": "Talking-head / tier list",
    "description": "I turned dry student-acquisition strategy into an 80-second tier list you can follow even on mute.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-3a0766f931def79d.jpg",
    "duration": 80,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-566c176e08e2ca4f.mp4"
  },
  {
    "id": "dog-house",
    "brand": "Dog House",
    "title": "Creator vlog edit",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "Zero rambling. I trimmed a raw creator vlog down to tight comedic beats with punchy captions.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-2ca2ce3054e3cb91.jpg",
    "duration": 55,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/DOG%20HOUSE.mp4"
  },
  {
    "id": "football-recap",
    "brand": "Sports",
    "title": "Game-day recap",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "Crowd roar, quick cuts, closing montage. Pure game-day pace.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-122504ac8db2fc78.jpg",
    "duration": 59,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/0926.mp4"
  },
  {
    "id": "arya-01",
    "brand": "Arya",
    "title": "Podcast cut 01",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "Tight reaction cuts between speakers so a 39-second podcast clip feels native to Reels.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c7c80edd0fd1c667.jpg",
    "duration": 39,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-5e97873edebcb80d.mp4"
  },
  {
    "id": "arya-02",
    "brand": "Arya",
    "title": "Podcast cut 02",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "Zero dead air. I stripped every pause out of a solo podcast take so the punchline lands clean.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-1e97e3817a2cc830.jpg",
    "duration": 36,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-c2f2bb76ef4b0311.mp4"
  },
  {
    "id": "arya-03",
    "brand": "Arya",
    "title": "Podcast cut 03",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "I dragged the boldest line straight to second zero so cold viewers don't swipe past.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-a9b4ff1ba6502f60.jpg",
    "duration": 38,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-6ab0ac13d0d37a37.mp4"
  },
  {
    "id": "event-film",
    "brand": "Events",
    "title": "Celebration film",
    "category": "Organic Videos",
    "format": "Social & podcast",
    "description": "Two and a half minutes of candid room energy in 16:9. No stiff posed shots, just real moments.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-a2fce9491809daa5.jpg",
    "duration": 150,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/1001%281%29.mp4"
  },
  {
    "id": "sawinery-b2d4ee14",
    "brand": "Sawinery",
    "title": "The Dog Knows",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Told through the shop dog's eyes. I wanted a woodworking gift story that hits emotionally even if you've never touched a saw in your life.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c2e68db273a1c168.jpg",
    "duration": 78,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/sawinery-dog-knows.mp4",
    "streamId": "b2d4ee14-b001-4c7d-9555-9a8cb15fa17f"
  },
  {
    "id": "sawinery-494fa5bb",
    "brand": "Sawinery",
    "title": "Twenty Birthdays",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Twenty birthdays of gratitude in 72 seconds. Built for holiday shoppers buying a gift for dad.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-6d8f3faf03d894f4.jpg",
    "duration": 72,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/sawinery-twenty-birthdays.mp4",
    "streamId": "494fa5bb-0f96-4cfa-a040-e5677333f29e"
  },
  {
    "id": "sawinery-f2ac7587",
    "brand": "Sawinery",
    "title": "Pop Quiz",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Garage game-show hook. Keeps a 65-second gift pitch playful.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-f12cc856c4096867.jpg",
    "duration": 65,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/sawinery-pop-quiz.mp4",
    "streamId": "f2ac7587-338e-4cfd-b29f-146fec19b945"
  },
  {
    "id": "sawinery-song",
    "brand": "Sawinery",
    "title": "A gift story, set to music",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Original animated song cut straight into real woodworking demos.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-40753b06c2b4fb99.jpg",
    "duration": 160,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20AI%20SONG%20AND%20ANIMATION%20%5B9x16%5D%20V1.mp4"
  },
  {
    "id": "rosani-dded024a",
    "brand": "Rosani",
    "title": "Breakage · Cut 03",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "18-second cold-traffic cut. Hits hair breakage right away, then drops in clean product proof.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-483886308d50e872.jpg",
    "duration": 18,
    "orientation": "portrait",
    "streamId": "dded024a-257a-4cbb-9918-6689d76ed951"
  },
  {
    "id": "rosani-ddac0e1a",
    "brand": "Rosani",
    "title": "Breakage · Cut 07",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "Bathroom daylight and tight hair shots. I paced it so it blends right into a real TikTok feed.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c690ed8291c86513.jpg",
    "duration": 23,
    "orientation": "portrait",
    "streamId": "ddac0e1a-7146-4ff1-895f-98a0a7e512eb"
  },
  {
    "id": "rosani-6beaf398",
    "brand": "Rosani",
    "title": "Breakage · Cut 11",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "18 seconds, zero fluff. Straight from the breakage pain point into the on-camera demo.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-6f46985665f37904.jpg",
    "duration": 18,
    "orientation": "portrait",
    "streamId": "6beaf398-fdb5-46ac-89a6-5658c84b1d68"
  },
  {
    "id": "kova-fashion",
    "brand": "KOVA New York",
    "title": "Fashion collection",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "Fabric close-ups cut into a street-to-storefront fashion reel. No physical shoot needed.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-4bc2a868772d46df.jpg",
    "duration": 48,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%200814%20%282%29%281%29.mov"
  },
  {
    "id": "temporary-inked-ai",
    "brand": "TemporaryInked",
    "title": "Tattoo lifestyle creative",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "20 seconds of tight skin and tattoo close-ups so you can see they don't look fake.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c305463e152e04a8.jpg",
    "duration": 20,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/IMG_1346.MP4"
  },
  {
    "id": "calendar-unboxing",
    "brand": "Sister Advent Calendar",
    "title": "Gift reveal",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "13 seconds flat. Creator opener straight into tabletop gift reveals.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-0ca388203d6b196d.jpg",
    "duration": 13,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20hf_20261012_203143_1a7a9d41-be1b-46db-bf70-b97fd5011424.mp4"
  },
  {
    "id": "calendar-pov",
    "brand": "Sister Advent Calendar",
    "title": "POV unboxing",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "First-person POV unboxing. Pure visual curiosity.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-929aea3e6ad3d297.jpg",
    "duration": 12,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20hf_20261013_122828_1eb0756a-e00a-4bba-8db6-777a07123f4d.mp4"
  },
  {
    "id": "calendar-shopping",
    "brand": "Sister Advent Calendar",
    "title": "Shopping to unboxing",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "Store aisle to tabletop reveal in 10 seconds.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-b9a85b9e2dd4bfa3.jpg",
    "duration": 10,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20hf_20261013_141059_c68a7cec-2e86-447b-9554-edfd4127f5c2.mp4"
  },
  {
    "id": "haircare-avatar",
    "brand": "Haircare",
    "title": "Avatar product demo",
    "category": "AI Videos",
    "format": "AI product & UGC",
    "description": "19-second bathroom demo pairing a talking presenter with a clear product proof shot.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-d49d232753a6b20b.jpg",
    "duration": 19,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20Copy%20of%20breakage%20avatar%201%20.mp4"
  },
  {
    "id": "venus-drops",
    "brand": "Venus Drops",
    "title": "Animated product story",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Stylized 3D character story built to hold attention for 92 seconds before landing the beauty product close.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-256c53312d8ed33d.jpg",
    "duration": 92,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20PIXAR%20VENUS%20DROPS.mp4"
  },
  {
    "id": "cleen-story",
    "brand": "Cleen",
    "title": "Character-led product story",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "96-second character arc. I let the story earn your attention before cutting to the real product.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-8eaabe407bdd4f3b.jpg",
    "duration": 96,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20406.A.mov"
  },
  {
    "id": "gutclear",
    "brand": "GutClear",
    "title": "Animated explainer",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Stylized anatomy visuals showing what's happening inside the body before pitching the fix.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-8d41fb9417a5cb40.jpg",
    "duration": 69,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20Copy%20of%20GutClear%202%20-%20UK%20-%20Jester.mp4"
  },
  {
    "id": "fuelcharge",
    "brand": "FuelCharge",
    "title": "Automotive product creative",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Under-the-hood engine mechanics made clear in 34 seconds.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-375c004126b91120.jpg",
    "duration": 34,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20FuelCharge%203%20-%20UK%20-%20Jester.mp4"
  },
  {
    "id": "skeleton-demo",
    "brand": "Oral care",
    "title": "Skeleton character hook",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Quirky 3D skeleton hook that stops the scroll, then cuts clean into the real device demo.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-3607b743ac96b8cf.jpg",
    "duration": 54,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20video%202%20hook%203.mp4"
  },
  {
    "id": "tonsil-demo",
    "brand": "Oral care",
    "title": "Product explainer",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Tricky oral-care niche explained fast. I combined clear anatomy shots, a presenter, and real device footage.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-ab3ed6ddefb30fb7.jpg",
    "duration": 42,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20TONSIL%202.mp4"
  },
  {
    "id": "wet-rag",
    "brand": "Woodworking",
    "title": "The wet rag explainer",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "92-second character explainer turning a simple woodworking trick into a full story.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-e062e57e2d844227.jpg",
    "duration": 92,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20AI%20WET%20RAG%20Ad%20V2-R4.mp4.mp4"
  },
  {
    "id": "skincare-animation",
    "brand": "Skincare",
    "title": "Animated explainer concept",
    "category": "AI Videos",
    "format": "AI animation",
    "description": "Animated story up front with a presenter overlay so viewers don't drop off at the midpoint.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-0ad17ff12243286e.jpg",
    "duration": 89,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/Copy%20of%20trial%20video.mp4"
  },
  {
    "id": "motion-1Dbi6vEhdg0ixiC6LCBmrgUAtNMQjvzKD",
    "brand": "Sievly",
    "title": "Launch video",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "40-second SaaS launch film. I turned scattered customer feedback cards into crisp dimensional UI motion.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-5492f3e6dd420d49.jpg",
    "duration": 40,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-89832b39e9369f53.mp4"
  },
  {
    "id": "motion-1H3hf1GppuUoxsBtlQm62mbtiHtwf2T31",
    "brand": "Sunrelay",
    "title": "Product relaunch",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "Animated global time zones and clean product screens for Sunrelay's relaunch, delivered with two vertical social cutdowns.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-be756f7a6652092a.jpg",
    "duration": 33,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-f0105bdaba58b0cc.mp4",
    "cuts": [
      {
        "src": "https://jasonceddy.b-cdn.net/portfolio-af20fa98aeb4fe8f.mp4",
        "poster": "https://jasonceddy.b-cdn.net/portfolio-d96b2c9b35a90994.jpg",
        "title": "Launch cutdown",
        "orientation": "portrait",
        "description": "Animated map, time-zone markers and product messaging in a vertical launch cutdown."
      },
      {
        "src": "https://jasonceddy.b-cdn.net/portfolio-64759329ccec0e6b.mp4",
        "poster": "https://jasonceddy.b-cdn.net/portfolio-6d561a61fe33420b.jpg",
        "title": "Relaunch cutdown",
        "orientation": "portrait",
        "description": "A vertical edit combining call tiles, a recording interface and an animated map."
      }
    ]
  },
  {
    "id": "motion-1qTYyFLKarWAgHZ2aogUXjjikaXyTGZE3",
    "brand": "Neapline",
    "title": "Launch video",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "Live cash-flow lines and floating invoice cards. Makes finance software actually look sharp.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-a9275971dab6afb8.jpg",
    "duration": 34,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-6f676645b43cc1b0.mp4"
  },
  {
    "id": "motion-1NtKgxQNJKwWpzU0TzNGTMvLqtntJsAYA",
    "brand": "Ebbline",
    "title": "Launch video",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "27-second launch film moving from clean revenue charts straight into a laptop reveal.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-233e360b49fef7ae.jpg",
    "duration": 27,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-cb73cd9249416883.mp4"
  },
  {
    "id": "motion-1Q3WVwkH7dlR_AFcdzGLQJsIcgarf_PWX",
    "brand": "Oddfit",
    "title": "Launch video",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "60-second HR launch blending bold brand shapes, real lifestyle footage, and UI sequences.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c1293d3e9e4f8db2.jpg",
    "duration": 60,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-a5c4210f8177de21.mp4"
  },
  {
    "id": "motion-1XevefU6ylqCCl67M21VeTlgGIMoROSJN",
    "brand": "Pagewren",
    "title": "SaaS explainer",
    "category": "Motion Graphics",
    "format": "SaaS explainer",
    "description": "Follows one alert through an incident timeline and live status page in 23 seconds.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-3c7fea45822dfce0.jpg",
    "duration": 23,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-0ee4d72d796350ce.mp4"
  },
  {
    "id": "motion-1ArHl_Jwfuf4jFgsnud0lfnxuHxTMIRg5",
    "brand": "Calmqueue",
    "title": "Support workflow explainer",
    "category": "Motion Graphics",
    "format": "SaaS explainer",
    "description": "Support tickets flowing from backlog to drafted replies. Zero walls of text.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-8d8795c096f9f058.jpg",
    "duration": 22,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-3b066f59d8cb1576.mp4"
  },
  {
    "id": "motion-12uOIk-fmhKWuEG_LolZTTdeYqTgZUxaS",
    "brand": "Shiftlark",
    "title": "Launch video",
    "category": "Motion Graphics",
    "format": "Product launch",
    "description": "17-second vertical launch built for social feeds with floating shift cards and mobile UI.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c9c8ba982e38814b.jpg",
    "duration": 17,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-a647df3879200ac6.mp4"
  },
  {
    "id": "motion-1AvFoKc5fFhMGn-TLNmUk33smh91LRqkx",
    "brand": "Mintbrief",
    "title": "Meeting recap explainer",
    "category": "Motion Graphics",
    "format": "SaaS explainer",
    "description": "Messy call tiles and waveforms turned into crisp action items in 23 seconds.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-4762a7f9491fb40c.jpg",
    "duration": 23,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-aaa0bfa1fe63ff46.mp4"
  },
  {
    "id": "motion-1Svm7uR6v5VizGfYI6Gh2tmmV_YPKtRtK",
    "brand": "Azolife",
    "title": "Flicker reel",
    "category": "Motion Graphics",
    "format": "Brand motion",
    "description": "7-second lifestyle flicker reel snapping hard into the Azolife mark.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-c7f3bd71e3270121.jpg",
    "duration": 7,
    "orientation": "portrait",
    "src": "https://jasonceddy.b-cdn.net/portfolio-9af2797110d4adc5.mp4"
  },
  {
    "id": "motion-1E9ZhGA7qMWXMe0Fr55aJVyhdtGtUvLAo",
    "brand": "Azolife",
    "title": "Logo animation",
    "category": "Motion Graphics",
    "format": "Logo animation",
    "description": "Organic shape morph into the Azolife logo. Seven seconds, done.",
    "poster": "https://jasonceddy.b-cdn.net/portfolio-40829ca252b971cd.jpg",
    "duration": 7,
    "orientation": "landscape",
    "src": "https://jasonceddy.b-cdn.net/portfolio-3662601db34e3726.mp4"
  }
];
