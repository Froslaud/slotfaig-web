import { CtaSection } from "@/features/home/components/cta-section";
import { FaqSection } from "@/features/home/components/faq-section";
import { FeaturesSection } from "@/features/home/components/features-section";
import { GallerySection } from "@/features/home/components/gallery-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { HeroesSection } from "@/features/home/components/heroes-section";
import { HowToPlaySection } from "@/features/home/components/how-to-play-section";
import { MapsSection } from "@/features/home/components/maps-section";
import { NewsSection } from "@/features/home/components/news-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowToPlaySection />
      <HeroesSection />
      <GallerySection />
      <MapsSection />
      <FeaturesSection />
      <NewsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
