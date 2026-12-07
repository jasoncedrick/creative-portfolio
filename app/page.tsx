

import { Nav } from "@/components/Nav";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { About } from "@/components/About";

import { CaseStudies } from "@/components/CaseStudies";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";


import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CaseStudies />
        <PortfolioGallery />
        <StatsBar />

        <Testimonials />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
