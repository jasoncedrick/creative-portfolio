"use client";

import { campaignStudies } from "@/lib/campaign-studies";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import { portfolioVideos } from "@/lib/portfolio";
import { alessioWinners, deepDives } from "@/lib/deep-dives";
import { caseStudies } from "@/lib/content";
import { FadeIn } from "./FadeIn";

type ProofState = { images: string[]; index: number };

/* ---- Proof lightbox: mixed-dimension safe (one image, object-contain) -- */
function ProofLightbox({
  images,
  startIndex,
  onClose,
}: {
  images: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose, prev, next]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx > 50) prev();
    else if (dx < -50) next();
    touchX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project proof"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-md"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl flex flex-col items-center">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-11 right-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-[color:var(--color-red)] text-white transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="w-full flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={index}
            src={images[index]}
            alt={`Proof ${index + 1} of ${images.length}`}
            className="max-h-[80vh] max-w-full w-auto object-contain rounded-lg border border-[color:var(--color-border-strong)] bg-black"
          />
        </div>

        {images.length > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous" className="absolute left-0 md:-left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-[color:var(--color-red)] text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" onClick={next} aria-label="Next" className="absolute right-0 md:-right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-[color:var(--color-red)] text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </>
        )}

        <div className="mt-4 flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <button key={i} type="button" onClick={() => setIndex(i)} aria-label={`Go to image ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-[color:var(--color-red)]" : "w-1.5 bg-white/30 hover:bg-white/60"}`} />
          ))}
        </div>
        <p className="mt-2 text-center text-meta font-mono text-white/60">{index + 1} / {images.length}</p>
      </div>
    </div>
  );
}

const featuredStories: Record<string, { skill: string; value?: string; context?: string; editId?: string }> = {
  "alessio-commerce": { skill: "Hook testing and localization across five markets", value: "101", context: "101 winners in 16 months. One EnduroFlex cut in Germany pulled 814 purchases in 60 days." },
  "grit-media": { skill: "AI-assisted production and weekly hook batches", value: "70", context: "70 verified winners and 2,715 conversions across the sampled US insurance campaigns." },
  "temporary-inked": { skill: "Product reveals and short-form social ads", value: "$20-30", context: "Consistent CPA across multiple tattoo ads. The full breakdown shows their 30-day Shopify dashboard." },
  arya: { skill: "Relationship stories and alternate creator hooks", editId: "arya-34fd1fb8" },
  kudos: { skill: "Creator skits and shopping rewards demos", editId: "kudos-street" },
  sawinery: { skill: "AI-animated holiday gift stories", editId: "sawinery-b2d4ee14" },
};

export function CaseStudies() {
  const featured = Object.keys(featuredStories).map(slug => caseStudies.find(c => c.slug === slug)!);
  const otherCases = caseStudies.filter(c => !featuredStories[c.slug]);
  const creditOnly = otherCases.filter(c => c.results.length === 0 && !c.videoCollection && !(c.proof && c.proof.length > 0));
  const proofCases = otherCases.filter(c => !creditOnly.includes(c));
  const [active, setActive] = useState<ProofState | null>(null);


  const renderCase = (c: (typeof caseStudies)[number], i: number) => {
            const proof = (c.proof ?? []).filter(Boolean);
            return (
              <FadeIn key={c.slug} delay={i * 0.05} className="h-full">
                <article id={c.slug} className="card h-full scroll-mt-24 flex flex-col p-6">
                  <p className="text-meta font-mono text-[color:var(--color-fg-faint)] uppercase tracking-wider">{c.tag}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{c.client}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-fg-muted)] flex-1">{c.brief}</p>
                  {c.results.length > 0 && <div className="mt-5 pt-5 border-t border-[color:var(--color-border)] flex flex-wrap gap-x-5 gap-y-2">
                    {c.results.map((r) => (
                      <div key={r.label} className="flex items-baseline gap-1.5">
                        <span className="text-copy font-mono font-medium tracking-tight">{r.value}</span>
                        <span className="text-meta font-mono text-[color:var(--color-fg-faint)] uppercase tracking-wider">{r.label}</span>
                      </div>
                    ))}
                  </div>}
                  {c.brandSource && <a className="mt-2 self-start text-xs text-[color:var(--color-fg-muted)] underline underline-offset-2" href={c.brandSource.href} target="_blank" rel="noreferrer">{c.brandSource.label}</a>}
                  {c.videoCollection && (
                    <a href={`/services/${(c.slug === "arya" || c.slug === "kudos") ? "organic-videos" : "ai-videos"}#videos-${c.slug}`} className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-[color:var(--color-border-strong)] px-4 py-2 text-meta font-mono uppercase tracking-wider hover:text-[color:var(--color-red)] hover:border-[color:var(--color-red)] transition-colors">
                      <span aria-hidden="true">▷</span> View ads ({portfolioVideos.filter(v => v.brand === c.client && (v.streamId || c.slug === "kudos")).length})
                    </a>
                  )}
                  {proof.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActive({ images: proof, index: 0 })}
                      className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-[color:var(--color-border-strong)] px-4 py-2 text-meta font-mono uppercase tracking-wider text-[color:var(--color-fg)] hover:text-[color:var(--color-red)] hover:border-[color:var(--color-red)] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
                        <path d="M3 14l5-4 4 3 3-2 6 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      View proof ({proof.length})
                    </button>
                  )}
                </article>
              </FadeIn>
            );
          };

  return (
    <section id="work" className="scroll-mt-16 section border-t border-[color:var(--color-border)]">
      <div className="container-page">
        <h2 className="text-[clamp(2.4rem,4.4vw,4.7rem)] leading-none text-center">Case studies &amp; winning ads</h2>
        <div id="brand-campaigns" className="scroll-mt-24 mt-7 grid gap-x-6 gap-y-10 lg:grid-cols-3">
          {featured.map(c => {
            const story = featuredStories[c.slug];
            const campaign = campaignStudies.find(study => study.slug === c.slug);
            const edit = story.editId ? portfolioVideos.find(video => video.id === story.editId) : undefined;
            const media = edit ?? deepDives[c.slug].winners[0];
            return (
              <article id={c.slug} key={c.slug} className="scroll-mt-24 border-t border-[color:var(--color-border-strong)] pt-5">
                <h3 className="text-3xl">{c.client}</h3>
                <p className="mt-1 text-sm text-[color:var(--color-fg-muted)]">{story.skill}</p>
                <div className="winner-layout mt-4">
                  <video controls playsInline preload="none" src={media.src} poster={media.poster} aria-label={`Watch an ad from ${c.client}`}
                    className="w-full aspect-[9/16] object-contain bg-black" />
                  <div className="min-w-0">
                    <p className="case-result">{campaign?.metric ?? story.value}</p>
                    <p className="mt-2 text-sm leading-snug">{campaign?.outcome ?? story.context}</p>
                    <Link href={`/work/${c.slug}`} aria-label={`Read the ${c.client} case study`} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Read case study ↗</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section id="winning-edits" className="mt-10 mb-10 scroll-mt-24">
          <p className="eyebrow">Alessio Commerce</p>
          <h3 className="mt-2 text-4xl">Five of Alessio&apos;s 101 winners</h3>
          <p className="mt-2 mb-5 text-sm text-[color:var(--color-fg-muted)]">Direct tracker numbers. Every card is a separate ad run.</p>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
            {alessioWinners.map((w) => <article key={w.id} className="border-t border-[color:var(--color-border-strong)] py-4">
              <h4 className="text-2xl">{w.product}</h4>
              <p className="text-sm text-[color:var(--color-fg-muted)]">{w.market} · {w.days} days · {w.id}</p>
              <p className="mt-2"><strong className="text-3xl text-[color:var(--color-blue)]">{w.purchases}</strong> purchases</p>
              <p className="text-sm">{(w.revenue / w.spend).toFixed(2)}× return on ad spend</p>
            </article>)}
          </div>
          <Link className="inline-block mt-3 underline underline-offset-4" href="/work/alessio-commerce">See spend and revenue for each edit ↗</Link>
        </section>

        {/* Proof-backed growth & brand cards — balanced 3+2 grid */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {proofCases.map((c, i) => (
            <div key={c.slug} className={`h-full ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
              {renderCase(c, i)}
            </div>
          ))}
        </div>

        {/* Credit-only clients strip — clean attribution with zero orphan cards or outbound leak */}
        {creditOnly.length > 0 && (
          <div className="mt-8 border-t border-[color:var(--color-border)] pt-6 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8">
            <p className="eyebrow shrink-0">Also edited for</p>
            <ul className="grid sm:grid-cols-3 gap-x-8 gap-y-3 flex-1">
              {creditOnly.map((c) => (
                <li key={c.slug} id={c.slug} className="min-w-0">
                  <p className="font-semibold text-sm text-[color:var(--color-fg)]">{c.client}</p>
                  <p className="text-xs text-[color:var(--color-fg-muted)] mt-0.5">{c.brief}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {active && <ProofLightbox images={active.images} startIndex={active.index} onClose={() => setActive(null)} />}
    </section>
  );
}
