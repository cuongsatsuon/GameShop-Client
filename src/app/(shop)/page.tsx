import { HeroSection } from "@/components/home/hero-section";
import { ExploreCategories } from "@/components/home/explore-categories";
import { FeaturedSection } from "@/components/home/featured-section";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { ServicesSection } from "@/components/home/services-section";
import { BuySteps } from "@/components/home/buy-steps";

export default function HomePage() {
  return (
    <div className="space-y-12 pb-8 sm:space-y-14">
      <HeroSection />
      <ExploreCategories />
      <FeaturedSection />
      <NewArrivalsSection />
      <ServicesSection />
      <BuySteps />
    </div>
  );
}
