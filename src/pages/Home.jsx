import { useState, useEffect } from "react";
import { toursData } from "../data/toursData";
import { popularDestinations, whyChooseCards, reviews } from "../data/homeData";
import { getDiscount } from "../utils/priceHelpers";
import useDocumentTitle from "../hooks/useDocumentTitle";

// Import all components
import HeroSection from "../components/home/HeroSection";
import TrustBar from "../components/home/TrustBar";
import FeaturedTours from "../components/home/FeaturedTours";
import PopularDestinations from "../components/home/PopularDestinations";
import WhyChooseUs from "../components/home/WhyChooseUs";
import SpecialOffer from "../components/home/SpecialOffer";
import ReviewsSection from "../components/home/ReviewsSection";
import StatsSection from "../components/home/StatsSection";
import NewsletterCTA from "../components/home/NewsletterCTA";
import FinalCTA from "../components/home/FinalCTA";

function Home() {
  useDocumentTitle(
    undefined,
    "Handpicked international tour packages, visa services, and flight booking from Bangladesh — RakibTour.",
  );

  // Animated counters state
  const [counts, setCounts] = useState({
    travelers: 0,
    destinations: 0,
    tours: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const animate = (target, key, duration = 2000) => {
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      let step = 0;
      const interval = setInterval(() => {
        step++;
        current += increment;
        if (step >= steps) {
          setCounts((prev) => ({ ...prev, [key]: target }));
          clearInterval(interval);
        } else {
          setCounts((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, duration / steps);
    };
    animate(5000, "travelers", 2000);
    animate(25, "destinations", 2000);
    animate(250, "tours", 2000);
    animate(98, "satisfaction", 2000);
  }, []);

  // Prepare featured tours (first 6). Price and rating come straight from
  // toursData.js (single source of truth) — only the "you save" figure is
  // derived here.
  const featuredTours = toursData.slice(0, 6).map((tour) => ({
    ...tour,
    discount: getDiscount(tour.priceBDT),
  }));

  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <TrustBar />
      <FeaturedTours tours={featuredTours} />
      <PopularDestinations destinations={popularDestinations} />
      <WhyChooseUs cards={whyChooseCards} />
      <SpecialOffer />
      <ReviewsSection reviews={reviews} />
      <StatsSection counts={counts} />
      <NewsletterCTA />
      <FinalCTA />
    </div>
  );
}

export default Home;
