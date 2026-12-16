import Link from "next/link";

const characterMedia = {
  ai: { poster: "https://jasonceddy.b-cdn.net/portfolio-452cb83ed29ed46b.webp", webm: "https://jasonceddy.b-cdn.net/portfolio-7837fc53048e2e85.webm", mp4: "https://jasonceddy.b-cdn.net/portfolio-07c37e855ee548f6.mp4" },
  organic: { poster: "https://jasonceddy.b-cdn.net/portfolio-922d1e53452f3858.webp", webm: "https://jasonceddy.b-cdn.net/portfolio-e47b13cd8cdb35fd.webm", mp4: "https://jasonceddy.b-cdn.net/portfolio-6c8fa20876d38beb.mp4" },
  motion: { poster: "https://jasonceddy.b-cdn.net/portfolio-306595a124b6c104.webp", webm: "https://jasonceddy.b-cdn.net/portfolio-bb3a7ae6d16450c2.webm", mp4: "https://jasonceddy.b-cdn.net/portfolio-71d7c26fad94e6bb.mp4" },
};

const cards = [
  { title: "AI UGC", slug: "ai-videos", media: characterMedia.ai, detail: "Creator-style demos and animated product stories that don't scream AI." },
  { title: "Organic Videos", slug: "organic-videos", media: characterMedia.organic, detail: "Talking-head cuts, tier lists, and raw creator footage built to hold attention." },
  { title: "Motion Graphics", slug: "motion-graphics", media: characterMedia.motion, detail: "Kinetic type and clean UI launches." },
];

export function ServiceCards() {
  return cards.map(({ title, slug, media, detail }) => {
    return (
      <Link key={slug} className="service-cover" href={`/services/${slug}`}>
        <div className="service-icon-stage" aria-hidden="true">
          <video muted loop playsInline preload="none" poster={media.poster}>
            <source src={media.webm} type="video/webm; codecs=vp9" />
            <source src={media.mp4} type="video/mp4" />
          </video>
        </div>
        <div className="service-description">
          <h3>{title}<span aria-hidden="true">↗</span></h3>
          <p>{detail}</p>
        </div>
      </Link>
    );
  });
}
