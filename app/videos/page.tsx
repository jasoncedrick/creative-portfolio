import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export const metadata: Metadata = {
  title: "Video library",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return <>
    <Nav />
    <main className="pt-16"><PortfolioGallery /></main>
    <Footer />
  </>;
}
