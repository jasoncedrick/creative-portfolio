import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/content";
import "./globals.css";

// Single source of truth for the site URL. Set NEXT_PUBLIC_SITE_URL in
// .env.local (and in Vercel) once you know your final domain. Until then it
// falls back to the value below — change this one line if your domain differs.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jasoncedrickportfolio.com";

const display = localFont({
  src: "./fonts/BarlowCondensed-Bold.ttf",
  weight: "700",
  variable: "--type-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/DMSans.woff2",
  weight: "100 1000",
  variable: "--type-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "short-form video ad editor",
    "UGC video editor",
    "TikTok ad editor",
    "Meta ads video editor",
    "Facebook ad video editor",
    "DTC video ads",
    "eCommerce video ads",
    "AI UGC ads",
    "AI video editor",
    "performance creative editor",
    "freelance video editor Philippines",
    "localized ad creative",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: `${site.name} — ${site.role}`,
    description:
      site.metaDescription,
    siteName: site.name,
    images: [{ url: "https://jasonceddy.b-cdn.net/portfolio-07cde41009b0687f.png", width: 1200, height: 630, alt: `${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.metaDescription,
    images: ["https://jasonceddy.b-cdn.net/portfolio-07cde41009b0687f.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: site.name,
        jobTitle: "Short-Form Video Ad Editor",
        email: `mailto:${site.email}`,
        url: SITE_URL,
        sameAs: [site.linkedin, site.instagram],
        address: { "@type": "PostalAddress", addressCountry: "PH", addressLocality: "Davao" },
        knowsAbout: [
          "Short-form video ads",
          "UGC video editing",
          "TikTok ads",
          "Meta ads creative",
          "AI video generation",
          "Ad localization",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${site.name} — Short-Form Video Ads`,
        url: SITE_URL,
        description: site.metaDescription,
        founder: { "@id": `${SITE_URL}/#person` },
        areaServed: "Worldwide",
        serviceType: [
          "Short-form video ad editing",
          "UGC ad creative",
          "AI video ad production",
          "Ad localization",
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
