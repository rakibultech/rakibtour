import { useNavigate } from "react-router-dom";
import { openWhatsApp } from "../../utils/whatsapp";

function FinalCTA() {
  const navigate = useNavigate();
  return (
    <section
      className="py-20 bg-cover bg-center relative"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920")',
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Ready to Explore the World?
        </h2>
        <p className="text-gray-200 text-lg mb-8">
          Let RakibTour plan your next unforgettable journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/tours")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition"
          >
            Explore Packages →
          </button>
          <button
            onClick={openWhatsApp}
            className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold transition"
          >
            Contact on WhatsApp 💬
          </button>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
