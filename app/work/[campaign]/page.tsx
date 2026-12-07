import { briefEnabled } from "@/lib/contact-settings";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { campaignStudies } from "@/lib/campaign-studies";
import { portfolioVideos } from "@/lib/portfolio";

type Props = { params: Promise<{ campaign: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return campaignStudies.map(({ slug }) => ({ campaign: slug }));
}
async function getStudy({ params }: Props) {
  const { campaign } = await params;
  return campaignStudies.find(s => s.slug === campaign) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const study = await getStudy(props);
  return { title: study.brand + " video editing case study", description: study.delivery, alternates: { canonical: "/work/" + study.slug } };
}
export default async function CampaignPage(props: Props) {
  const s = await getStudy(props);
  const edits = portfolioVideos.filter(v => v.brand === s.brand && (s.slug === "kudos" || v.streamId));
  return <><Nav /><main>
    <section className="container-page pt-24 pb-8">
      <Link href={`/#${s.slug}`} className="text-sm underline underline-offset-4">← Case studies</Link>
      <p className="eyebrow mt-8">{s.brand} · Video editing case study</p>
      <h1 className="mt-3 text-5xl md:text-7xl max-w-[24ch]">{s.headline}</h1>
      <p className="mt-5 max-w-[62ch]">{s.brief}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="case-result" aria-hidden="true">{s.metric}</span>
        <p className="max-w-[54ch]">{s.outcome}</p>
      </div>
      {s.slug === "kudos" && <a className="mt-2 block text-sm underline underline-offset-4" href="https://www.forbes.com/companies/kudos-technologies/">Forbes profile ↗</a>}
      <a href="#videos" className="btn-primary mt-6">Watch the {edits.length} edits ↓</a>
    </section>
    <section className="container-page grid md:grid-cols-2 gap-6 py-8 border-t border-[color:var(--color-border-strong)]">
      {s.approach.map(([heading, description]) => <div key={heading}><h2 className="text-3xl">{heading}</h2><p className="mt-2 max-w-[55ch] text-[color:var(--color-fg-muted)]">{description}</p></div>)}
    </section>
    <section className="container-page grid md:grid-cols-2 gap-6 pb-8">
      <div><h2 className="text-3xl">What I delivered</h2><p className="mt-2 max-w-[55ch]">{s.delivery}</p></div>
      <div><h2 className="text-3xl">About {s.brand}</h2><p className="mt-2 max-w-[55ch]">{s.context}</p><a className="underline underline-offset-4 text-sm" href={s.source}>{s.sourceLabel} ↗</a></div>
    </section>
    {s.slug === "arya" && <nav aria-label="Arya brand channels" className="container-page pb-6 flex flex-wrap gap-5 text-sm underline underline-offset-4"><a href="https://www.facebook.com/ads/library/?id=1679800900491609">Arya’s brand ad on Meta ↗</a><a href="https://www.instagram.com/arya.fyi/">Instagram ↗</a><a href="https://www.tiktok.com/@aryaconcierge">TikTok ↗</a></nav>}
    <PortfolioGallery serviceCategory={s.category} videoIds={edits.map(v => v.id)} />
    <div className="container-page pb-12 flex flex-wrap gap-3"><Link className="btn-primary" href={briefEnabled ? `/services/${s.service}#service-contact` : "/#contact"}>{briefEnabled ? "Send a project brief ↗" : "Get in touch ↗"}</Link><Link className="btn-secondary" href="/#work">More case studies</Link></div>
  </main><Footer /></>;
}
