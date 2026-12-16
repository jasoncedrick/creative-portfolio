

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
        <PortfolioGallery featured videoIds={[
          "arya-0f65dcdb", "kudos-rewards", "benjamin-maths-tier-list", "venus-drops",
          "kova-fashion", "motion-12uOIk-fmhKWuEG_LolZTTdeYqTgZUxaS",
          "motion-1Dbi6vEhdg0ixiC6LCBmrgUAtNMQjvzKD", "motion-1NtKgxQNJKwWpzU0TzNGTMvLqtntJsAYA",
        ]} />
        <CaseStudies />
        <StatsBar />

        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
