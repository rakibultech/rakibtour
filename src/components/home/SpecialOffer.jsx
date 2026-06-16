import { useNavigate } from "react-router-dom";

function SpecialOffer() {
  const navigate = useNavigate();
  return (
    <section
      className="py-16 bg-cover bg-center relative"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920")',
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          🌍 Limited Time Offer — Save up to ৳7,000 on selected international
          tour packages!
        </h2>
        <button
          onClick={() => navigate("/tours")}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition shadow-lg"
        >
          Book Now →
        </button>
      </div>
    </section>
  );
}

export default SpecialOffer;
