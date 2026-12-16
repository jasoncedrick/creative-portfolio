"use client";

import { briefEnabled } from "@/lib/contact-settings";

import { useEffect, useRef, useState } from "react";
import { portfolioCategories, portfolioVideos, type PortfolioVideo, type PortfolioCategory } from "@/lib/portfolio";

const categories = ["All work", ...portfolioCategories.map((category) => category.name)];
const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function Player({ video, onClose }: { video: PortfolioVideo; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [cutIndex, setCutIndex] = useState(0);
  const cuts = [video, ...(video.cuts ?? [])];
  const cut = cuts[cutIndex];
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="portfolio-player-title" className="portfolio-dialog" onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="portfolio-player-shell">
        <div className="flex items-start justify-between gap-4 p-4 border-b border-[color:var(--color-border)]">
          <div>
            <p className="text-meta uppercase tracking-widest text-[color:var(--color-fg-muted)]">{video.brand}</p>
            <h2 id="portfolio-player-title" className="text-lg mt-1">{video.title}</h2>
          </div>
          <button type="button" autoFocus onClick={onClose} aria-label="Close video" className="shrink-0 w-11 h-11 rounded-full border border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-bg-elev-2)] text-xl">×</button>
        </div>
        {cuts.length > 1 && <label className="flex items-center gap-3 px-4 py-2">Edit
          <select value={cutIndex} onChange={event => { setCutIndex(Number(event.target.value)); setFailed(false); }}>
            {cuts.map((item, index) => <option value={index} key={item.src}>{item.title}</option>)}
          </select>
        </label>}
        <div className={`portfolio-player-media ${cut.orientation === "landscape" ? "is-landscape" : ""}`}>
          {cut.src ? (
            <video src={cut.src} poster={cut.poster} controls controlsList="nodownload" onContextMenu={(event) => event.preventDefault()} autoPlay playsInline preload="metadata" onError={() => setFailed(true)} className="w-full h-full object-contain" />
          ) : (
            <iframe src={video.streamId ? `https://iframe.mediadelivery.net/embed/798402/${video.streamId}?autoplay=true` : `https://drive.google.com/file/d/${video.driveId}/preview`} title={`${video.brand}: ${video.title}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="w-full h-full border-0" />
          )}
        </div>
        <div className="p-4 text-sm text-[color:var(--color-fg-muted)] flex flex-wrap items-center justify-between gap-3">
          <a className="font-semibold underline underline-offset-4" href={briefEnabled ? `/services/${portfolioCategories.find(c => c.name === video.category)?.slug}#service-contact` : "/#contact"} onClick={onClose}>{briefEnabled ? "Send a project brief ↗" : "Get in touch ↗"}</a>
          <p>{failed ? "The player could not load this video. Please try again." : cut.description}</p>

        </div>
      </div>
    </dialog>
  );
}

function VideoCard({ video, compact, onOpen }: { video: PortfolioVideo; compact: boolean; onOpen: () => void }) {
  const [hovering, setHovering] = useState(false);
  const [playing, setPlaying] = useState(false);

  const onEnter = () => {
    if (!video.src) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setHovering(true);
  };

  const onLeave = () => {
    setHovering(false);
    setPlaying(false);
  };

  return (
    <article className="min-w-0">
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        aria-label={`Watch ${video.brand}: ${video.title}`}
        className="portfolio-cover group"
        data-format={video.orientation}
      >
        <img src={video.poster} alt={`${video.brand} — ${video.title}`} loading="lazy" className="h-full w-full object-contain" />
        {hovering && video.src && (
          <video
            src={video.src}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <span className="absolute top-3 right-3 rounded-full bg-black/75 px-2 py-1 font-mono text-[11px] tabular text-white">{time(video.duration)}</span>
        <span className={`absolute bottom-3 left-3 flex items-center gap-2 font-semibold text-white ${compact ? "text-xs lg:text-xs" : "text-sm"}`}>
          <span aria-hidden="true" className={`grid place-items-center rounded-full bg-white text-black transition-transform group-hover:scale-105 ${compact ? "size-7" : "size-8"}`}>▶</span>
          Watch creative
        </span>
      </button>
      <p className={`mt-3 font-mono uppercase tracking-wider text-[color:var(--color-fg-faint)] ${compact ? "text-[10px] leading-snug" : "text-[11px]"}`}>
        {video.category} · {video.format}
      </p>
      <h3 className={`mt-1 leading-snug ${compact ? "text-[15px]" : "text-[17px]"}`}>
        {video.brand} <span className="font-normal text-[color:var(--color-fg-muted)]">· {video.title}</span>
      </h3>
      <p className={`mt-1.5 text-[color:var(--color-fg-muted)] leading-snug ${compact ? "text-xs" : "text-sm"}`}>
        {video.description}
      </p>
    </article>
  );
}

export function PortfolioGallery({ serviceCategory, videoIds, featured = false }: { serviceCategory?: PortfolioCategory; videoIds?: string[]; featured?: boolean }) {
  const [category, setCategory] = useState<string>(serviceCategory ?? "All work");
  const [active, setActive] = useState<PortfolioVideo | null>(null);
  const [collection, setCollection] = useState("");
  useEffect(() => {
    if (featured) return;
    function syncCollection() {
      const slug = window.location.hash.replace(/^#videos-/, "");
      const niche = !serviceCategory && portfolioCategories.find((category) => (category.slug === slug || (slug === "ai-ugc" && category.slug === "ai-videos")));
      const match = portfolioVideos.find(v => (v.streamId || slug === "kudos") && v.brand.toLowerCase() === slug);
      if (niche) {
        setCollection("");
        setCategory(niche.name);

        document.getElementById("videos")?.scrollIntoView();
        return;
      }
      setCollection(match?.brand ?? "");
      if (match) {
        setCategory(serviceCategory ?? "All work");

        document.getElementById("videos")?.scrollIntoView();
      }
    }
    syncCollection();
    window.addEventListener("hashchange", syncCollection);
    return () => window.removeEventListener("hashchange", syncCollection);
  }, [serviceCategory, featured]);

  const baseList = videoIds
    ? videoIds.map(id => portfolioVideos.find(v => v.id === id)).filter((v): v is PortfolioVideo => Boolean(v))
    : portfolioVideos;

  const filtered = baseList.filter(v => {
    if (!videoIds && serviceCategory && v.category !== serviceCategory) return false;
    if (collection) return v.brand === collection && (collection === "Kudos" || Boolean(v.streamId));
    return Boolean(serviceCategory) || category === "All work" || v.category === category;
  });

  const portraitVideos = filtered.filter((v) => v.orientation !== "landscape");
  const landscapeVideos = filtered.filter((v) => v.orientation === "landscape");
  const compactFeaturedRow = featured && portraitVideos.length === 6;

  return (
    <section id="videos" className="section scroll-mt-24 border-y border-[color:var(--color-border)]">
      <div className="container-page">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
          <h2 className="text-4xl md:text-6xl">{collection || (featured ? "Selected edits" : serviceCategory ? "The edits" : "Video library")}</h2>
          <p aria-live="polite" className="text-sm text-[color:var(--color-fg-muted)]">{filtered.length} projects</p>
        </div>
        <p className="mb-6 text-sm text-[color:var(--color-fg-muted)]">
          Hover any cut to preview the pacing, or click to watch with sound.
        </p>
        {!featured && !serviceCategory && <div role="group" aria-label="Filter videos by specialty" className="flex flex-wrap gap-2 mt-6 mb-5">
          {categories.map((c) => {
            const count = c === "All work" ? portfolioVideos.length : portfolioVideos.filter((v) => v.category === c).length;
            return <button key={c} type="button" aria-pressed={c === category && !collection} onClick={() => { const slug = portfolioCategories.find((item) => item.name === c)?.slug; window.history.replaceState(null, "", slug ? `#videos-${slug}` : "#videos"); setCollection(""); setCategory(c);  }} className={`portfolio-filter ${c === category && !collection ? "is-active" : ""}`}>{c === "AI Videos" ? "AI UGC" : c}<span className="ml-2 opacity-65">{count}</span></button>;
          })}
        </div>
        }
        {collection && <a href="#videos" onClick={() => { setCollection("");  }} className="btn-secondary mb-4">Show all {serviceCategory ?? "videos"}</a>}
        {filtered.length === 0 && <p className="py-8 text-sm text-[color:var(--color-fg-muted)]">No videos in this collection yet. Explore AI Videos or Organic Videos above.</p>}
        {portraitVideos.length > 0 && (
          <div className={compactFeaturedRow ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8" : "grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-5"}>
            {portraitVideos.map((video) => (
              <VideoCard key={video.id} video={video} compact={compactFeaturedRow} onOpen={() => setActive(video)} />
            ))}
          </div>
        )}
        {landscapeVideos.length > 0 && (
          <div className={portraitVideos.length > 0 ? "mt-10 pt-8 border-t border-[color:var(--color-border)]" : ""}>
            {portraitVideos.length > 0 && (
              <p className="eyebrow mb-4">Widescreen · 16:9</p>
            )}
            <div className={landscapeVideos.length <= 2 || featured ? "grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-8" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8"}>
              {landscapeVideos.map((video) => (
                <VideoCard key={video.id} video={video} compact={false} onOpen={() => setActive(video)} />
              ))}
            </div>
          </div>
        )}
        {featured && <a className="btn-primary mt-8" href="/videos">Browse all {portfolioVideos.length} projects ↗</a>}
        {!featured && <div className="mt-10 pt-6 border-t border-[color:var(--color-border)] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[color:var(--color-fg-muted)]">Want the context and results behind the work?</p>
          <a href="/#work" className="text-sm font-medium hover:text-[color:var(--color-red)]">Explore case studies <span aria-hidden="true">↗</span></a>
        </div>}
      </div>
      {active && <Player key={active.id} video={active} onClose={() => setActive(null)} />}
    </section>
  );
}
