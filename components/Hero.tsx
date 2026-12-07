"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioTotals } from "@/lib/content";
import { portfolioVideos } from "@/lib/portfolio";

import Link from "next/link";
import { AnimatedCounter } from "./AnimatedCounter";
import { ServiceCards } from "./ServiceCards";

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
        <figure className="mt-5 grid max-w-[68ch] gap-2 border-l-2 border-[color:var(--color-blue)] pl-4">
          <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold">
            <span aria-hidden="true" className="tracking-widest text-[#ffd477]">★★★★★</span>
            <span>5.0 out of 5 · Upwork client review</span>
          </p>
          <blockquote className="text-sm leading-relaxed">
            “Jason is an excellent video ads editor! Would work with him again when the opportunity presents itself.”
          </blockquote>
          <figcaption className="text-sm text-[color:var(--color-fg-muted)]">
            Tami W. · Viral Video Ads Editor · <a className="underline underline-offset-4" href="https://www.upwork.com/freelancers/~0185bbf5b9ce9463d8">View on Upwork ↗</a>
          </figcaption>
        </figure>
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
