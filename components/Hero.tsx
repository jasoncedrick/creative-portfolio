"use client";

import { briefEnabled } from "@/lib/contact-settings";

import { useEffect, useRef, useState } from "react";
import { upworkRecord } from "@/lib/content";
import { portfolioVideos } from "@/lib/portfolio";

import Link from "next/link";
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
          <div>
            <h1 className="paid-social-title">Video editor <br /><span>for paid ads &amp; social.</span></h1>
            <p className="mt-2.5 max-w-[54ch] text-sm text-[color:var(--color-fg-muted)] md:mt-3 md:text-copy">
              I&apos;m Jason, a freelance video editor cutting Meta &amp; TikTok ads, AI UGC, organic short-form, and motion graphics for eCommerce brands and founders.
            </p>
            <a className="btn-primary mt-3.5 md:mt-4" href="#contact">{briefEnabled ? "Send a project brief ↗" : "Get in touch ↗"}</a>
          </div>
          <aside aria-label="Alessio Commerce campaign results" className="hero-case">
            <div>
              <p className="eyebrow">Alessio Commerce</p>
              <p className="case-result mt-2">€325K</p>
            </div>
            <div>
              <p className="text-sm">101 winners. Five markets. Sixteen months.</p>
              <Link href="/work/alessio-commerce" className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">Read the case study ↗</Link>
            </div>
          </aside>
        </div>
        <a href="#upwork-client-reviews" className="mt-2.5 inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-xs text-[color:var(--color-fg-muted)] md:mt-3">
          <strong className="text-[color:var(--color-fg)]">{upworkRecord.badge} on Upwork</strong>
          <span>{upworkRecord.jobSuccess} Job Success</span>
          <span className="underline underline-offset-4">{upworkRecord.rating} from {upworkRecord.reviewCount} reviews ↓</span>
        </a>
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
      <div className="container-page scroll-mt-20 pb-5">
        <section id="upwork-client-reviews" aria-label="Upwork client reviews" className="mt-4 scroll-mt-20 border-l-2 border-[color:var(--color-blue)] pl-4">
          <h2 className="font-sans text-sm font-semibold">Upwork client reviews</h2>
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
      </div>
    </section>
  );
}
