import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { StatsBar } from "@/components/stats-bar";
import { ImageCarousel } from "@/components/image-carousel";
import { AboutSection } from "@/components/about-section";
import { Departments } from "@/components/departments";
import { Programmes } from "@/components/programmes";
import { Campus } from "@/components/campus";
import { Placements } from "@/components/placements";
import { Leadership } from "@/components/leadership";
import { NewsEvents } from "@/components/news-events";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <ImageCarousel />
        <AboutSection />
        <Departments />
        <Programmes />
        <Campus />
        <Placements />
        <Leadership />
        <NewsEvents />
      </main>
      <Footer />
    </>
  );
}
