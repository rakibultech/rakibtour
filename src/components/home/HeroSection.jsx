import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { months, destinationChips } from "../../data/homeData";
import { openWhatsApp } from "../../utils/whatsapp";

function HeroSection() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({
    destination: "",
    month: "",
    travelers: 1,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/tours");
  };

  const updateSearch = (field, value) => {
    setSearch((prev) => ({ ...prev, [field]: value }));
  };

  const applyChip = (chip) => {
    const dest = chip.split(" ")[1];
    setSearch((prev) => ({ ...prev, destination: dest }));
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920")',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 text-7xl opacity-10 animate-float-slow will-change-transform">
          ✈️
        </div>
        <div
          className="absolute bottom-20 right-10 text-7xl opacity-10 animate-float will-change-transform"
          style={{ animationDelay: "1s" }}
        >
          🌍
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 md:p-12 backdrop-blur-xl border border-white/20 shadow-2xl">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3 bg-orange-500/20 px-4 py-1 rounded-full">
            ✦ RakibTour
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 text-shadow">
            Your Next International
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
              {" "}
              Adventure Starts Here
            </span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Discover handpicked tour packages from Bangladesh to the world's
            most beautiful destinations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => navigate("/tours")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Explore Tours →
            </button>
            <button
              onClick={openWhatsApp}
              className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
            >
              💬 WhatsApp Booking
            </button>
          </div>
          {/* Search card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/20 max-w-3xl mx-auto">
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={search.destination}
                  onChange={(e) => updateSearch("destination", e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Travel Month
                </label>
                <select
                  value={search.month}
                  onChange={(e) => updateSearch("month", e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="" className="text-gray-800">
                    Select Month
                  </option>
                  {months.map((m) => (
                    <option key={m} className="text-gray-800">
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Travelers
                </label>
                <input
                  type="number"
                  min="1"
                  value={search.travelers}
                  onChange={(e) => updateSearch("travelers", e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                >
                  🔍 Search Tours
                </button>
              </div>
            </form>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {destinationChips.map((chip, i) => (
              <span
                key={i}
                onClick={() => applyChip(chip)}
                className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm cursor-pointer hover:bg-white/30 transition-all duration-300"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
