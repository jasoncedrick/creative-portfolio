

import { Nav } from "@/components/Nav";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { About } from "@/components/About";

import { CaseStudies } from "@/components/CaseStudies";
import { Testimonials } from "@/components/Testimonials";


import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CaseStudies />
        <PortfolioGallery featured videoIds={[
          "benjamin-maths-tier-list", "arya-34fd1fb8", "sawinery-b2d4ee14", "kudos-street",
          "kova-fashion", "arya-0f65dcdb", "motion-1Dbi6vEhdg0ixiC6LCBmrgUAtNMQjvzKD", "motion-1NtKgxQNJKwWpzU0TzNGTMvLqtntJsAYA",
        ]} />
        <StatsBar />

        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
