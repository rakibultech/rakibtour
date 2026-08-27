import { whyChooseCards } from "../data/homeData";
import useDocumentTitle from "../hooks/useDocumentTitle";
import TrustBar from "../components/home/TrustBar";
import WhyChooseUs from "../components/home/WhyChooseUs";
import FinalCTA from "../components/home/FinalCTA";

function About() {
  useDocumentTitle(
    "About Us",
    "RakibTour's story, mission, and why thousands of travelers trust us to plan their international trips.",
  );

  return (
    <div>
      {/* Hero — same gradient hero pattern used on Tours/Visa for consistency */}
      <div className="relative bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            📖 Our Story
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Why RakibTour exists, and what we're building for travelers from
            Bangladesh.
          </p>
        </div>
      </div>

      {/* Brand story */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Your trusted travel partner since 2024
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            RakibTour was built on a simple idea: planning an international
            trip from Bangladesh shouldn't mean juggling three different
            agencies for tours, visas, and flights. We bring all three
            together in one place, with transparent pricing and no hidden
            charges, so you always know exactly what you're paying for.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We're based in Kushtia, Bangladesh, and every package on this
            site — from a short Cox's Bazar getaway to a longer Turkey or
            China tour — is handled by the same small team, end to end.
          </p>
        </div>
      </div>

      {/* Trust points (existing, reused) */}
      <TrustBar />

      {/* Why choose us (existing, reused) */}
      <WhyChooseUs cards={whyChooseCards} />

      {/* CTA back into tours/booking (existing, reused) */}
      <FinalCTA />
    </div>
  );
}

export default About;
