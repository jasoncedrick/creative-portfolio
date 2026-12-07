"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioTotals, upworkRecord } from "@/lib/content";
import { portfolioVideos } from "@/lib/portfolio";

import Link from "next/link";
import { AnimatedCounter } from "./AnimatedCounter";
import { ServiceCards } from "./ServiceCards";

const upworkReviews = [
  {
    name: "Tami W.",
    project: "Viral Video Ads Editor",
    quote: "Jason is an excellent video ads editor! Would work with him again when the opportunity presents itself.",
  },
  {
    name: "Nino L.",
    project: "Editing my meta ads",
    quote: "great editor",
  },
  {
    name: "Upwork client",
    project: "Video editing, compilation/promotional style",
    quote: "Great work on this project!",
  },
];

const upworkRatedProjects = [
  "Test Project: 2 short promotional reels for App",
  "Video editing ads and organic",
  "Video Editor 101520",
  "Performance Creative Designer – Meta Ads & Short-Form Video",
  "Video Editor for Meta Ads",
];

export function Hero() {
  const previews = useRef<HTMLDivElement>(null);
  const [charactersPaused, setCharactersPaused] = useState(false);

  useEffect(() => {
    const clips = Array.from(previews.current?.querySelectorAll("video") ?? []);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visible = new Set<Element>();

    const updatePlayback = () => {
      for (const clip of clips) {
        if (charactersPaused || reducedMotion.matches || document.hidden || !visible.has(clip)) {
          clip.pause();
        } else {
          void clip.play().catch(() => {});
        }
      }
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      updatePlayback();
    }, { threshold: 0.4 });

    clips.forEach(clip => observer.observe(clip));
    reducedMotion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      clips.forEach(clip => clip.pause());
    };
  }, [charactersPaused]);

  return (
    <section id="services" aria-label="Video editing services">
      <div className="portfolio-hook container-page">
        <div className="hook-heading">
          <h1 className="headline-services">
            <Link href="/services/ai-videos"><b>AI UGC,</b></Link>{" "}<Link href="/services/organic-videos"><b>Organic Videos</b></Link>
            {" "}<span><Link href="/services/motion-graphics"><b>&amp; Motion Graphics</b></Link></span>
            <small className="block mt-3 text-lg md:text-2xl font-sans font-semibold normal-case tracking-normal leading-snug">2,000+ videos made · Averaging 50–70 videos per month</small>
          </h1>
          <div className="hook-pitch">
            <p>I turn product briefs and creator footage into videos for eCommerce brands, founders, and their agencies.</p>
            <a className="btn-primary" href="#contact">Send a project brief ↗</a>
          </div>
        </div>
        <section aria-label="Upwork ratings and client reviews" className="mt-5 max-w-[78rem] border-l-2 border-[color:var(--color-blue)] pl-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
            <h2 className="font-sans text-sm font-semibold">{upworkRecord.badge} on Upwork</h2>
            <span><strong>{upworkRecord.jobSuccess}</strong> Job Success</span>
            <span><strong>{upworkRecord.rating}</strong> from {upworkRecord.reviewCount} reviews</span>
            <a className="underline underline-offset-4" href={upworkRecord.profile}>View on Upwork ↗</a>
          </div>
          <div className="mt-2 grid gap-3 md:grid-cols-[1.5fr_1fr_1fr] sm:gap-5">
            {upworkReviews.map(review => (
              <figure key={review.project} className="min-w-0 text-sm">
                <p className="flex items-center gap-2 text-xs font-semibold">
                  <span aria-hidden="true" className="tracking-widest text-[#ffd477]">★★★★★</span>
                  <span>5.0 out of 5</span>
                </p>
                <blockquote className="mt-1 leading-snug">“{review.quote}”</blockquote>
                <figcaption className="mt-1 text-xs text-[color:var(--color-fg-muted)]">{review.name} · {review.project}</figcaption>
              </figure>
            ))}
          </div>
          <details className="mt-3 text-sm">
            <summary className="inline-block cursor-pointer py-2 font-semibold underline underline-offset-4">
              5 more five-star video projects
            </summary>
            <ul className="mt-2 grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {upworkRatedProjects.map(project => (
                <li key={project} className="flex items-baseline gap-2">
                  <span className="shrink-0 font-semibold text-[#ffd477]">5.0/5</span>
                  <span>{project}</span>
                </li>
              ))}
            </ul>
          </details>
        </section>
        <dl className="hook-results" aria-label="Portfolio results">
          <div><dt>Winning ads across clients</dt><dd><span className="stat-measure">{portfolioTotals.winners}</span><span className="stat-roll" aria-hidden="true"><AnimatedCounter value={portfolioTotals.winners} durationMs={950} once /></span></dd></div>
          <div><dt>Ads in 12 months across clients</dt><dd><span className="stat-measure">{portfolioTotals.adsInTwelveMonths}</span><span className="stat-roll" aria-hidden="true"><AnimatedCounter value={portfolioTotals.adsInTwelveMonths} durationMs={950} once /></span></dd></div>
          <div><dt>Markets across client work</dt><dd><span className="stat-measure">{portfolioTotals.markets}</span><span className="stat-roll" aria-hidden="true"><AnimatedCounter value={portfolioTotals.markets} durationMs={950} once /></span></dd></div>
        </dl>
      </div>
      <div className="opening-stage">
        <div className="opening-collection">
          <h2 className="sr-only">Creative services</h2>
          <div ref={previews} className="selection-grid"><ServiceCards /></div>
        </div>
        <div className="opening-foot">
          <a href="/videos">Browse all {portfolioVideos.length} projects ↓</a>
          <div className="opening-actions">
            <button className="motion-reduce:hidden" type="button" onClick={() => setCharactersPaused(paused => !paused)}>
              {charactersPaused ? "Play characters" : "Pause characters"}
            </button>
            <a href="#work">See the winning ads ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}
