import { briefEnabled } from "@/lib/contact-settings";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages } from "@/lib/service-pages";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { ContactForm } from "@/components/ContactForm";
export function generateStaticParams() { return servicePages.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find(item => item.slug === slug);
  if (!service) return {};
  const url = `/services/${slug}`;
  return { title: service.title, description: service.detail, alternates: { canonical: url },
    openGraph: { title: `${service.title} — Jason Cedrick`, description: service.detail, url } };
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicePages.find(item => item.slug === slug);
  if (!service) notFound();
  const serviceLabel = slug === "ai-videos" ? "AI UGC" : service.title;
  return (
    <>
      <Nav />
      <main>
        <section className="pt-24 pb-10 md:pt-28 md:pb-14 container-page">
          <Link href="/#services" className="text-sm text-[color:var(--color-fg-muted)]">← All services</Link>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <div><h1 className="service-title text-[color:var(--color-blue)]">{serviceLabel}</h1>
            <p className="mt-2 max-w-[54ch] text-[color:var(--color-fg-muted)]">{service.intro}</p></div>
            <a href={briefEnabled ? "#service-contact" : "/#contact"} className="btn-primary">{briefEnabled ? "Send a project brief ↗" : "Get in touch ↗"}</a>
          </div>
        </section>
        <PortfolioGallery key={service.slug} serviceCategory={service.title} videoIds={service.videoIds} />
        <section className="section container-page">
          <p className="eyebrow">WHAT I CAN HELP WITH</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {service.deliverables.map((item, i) => <li key={item} className="card p-6"><span className="eyebrow">0{i + 1}</span><h3 className="text-xl mt-5">{item}</h3></li>)}
          </ul>
        </section>

        {briefEnabled && <section id="service-contact" className="section container-page scroll-mt-24 grid lg:grid-cols-2 gap-10">
          <div><p className="eyebrow">LET’S WORK TOGETHER</p><h2 className="mt-4 text-4xl md:text-5xl">Planning a project in {serviceLabel}?</h2><p className="mt-5 text-[color:var(--color-fg-muted)]">Send your brief, references and timeline. I’ll reply with a plan and a quote.</p></div>
          <ContactForm key={service.slug} initialProjectType={serviceLabel} />
        </section>}
        <nav aria-label="Other services" className="container-page pb-12 flex flex-wrap gap-4">
          {servicePages.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/services/${item.slug}`} className="btn-secondary">Explore {item.slug === "ai-videos" ? "AI UGC" : item.title} ↗</Link>)}
        </nav>
      </main>
      <Footer />
    </>
  );
}
