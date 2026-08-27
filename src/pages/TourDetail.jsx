import { useParams, useNavigate } from "react-router-dom";
import { toursData } from "../data/toursData";
import { formatBDT } from "../utils/priceHelpers";
import { buildItinerary } from "../utils/itinerary";
import useDocumentTitle from "../hooks/useDocumentTitle";

const INCLUDED = [
  "Hotel accommodation",
  "Airport transfers",
  "Guided sightseeing (per itinerary)",
  "Daily breakfast",
];

const NOT_INCLUDED = [
  "International/domestic flights",
  "Visa fees (if applicable)",
  "Travel insurance",
  "Personal expenses",
];

function TourDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tour = toursData.find((t) => t.id === id);

  useDocumentTitle(
    tour ? tour.name : "Tour Not Found",
    tour?.description,
  );

  if (!tour) {
    return (
      <div className="text-center py-32">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Tour Not Found
        </h1>
        <p className="text-gray-500 mb-6">
          Sorry, this destination is not available.
        </p>
        <button
          onClick={() => navigate("/tours")}
          className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Back to All Tours
        </button>
      </div>
    );
  }

  const itinerary = buildItinerary(tour);

  return (
    <div>
      {/* Hero */}
      <div
        className="relative h-80 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${tour.image})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {tour.name}
            </h1>
            <p className="text-xl text-white opacity-90">
              {tour.country} • {tour.days}
            </p>
            <p className="mt-3 inline-flex items-center gap-1 text-white bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm">
              <span className="text-yellow-400">⭐</span> {tour.rating.toFixed(1)} rating
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left */}
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              About This Tour
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {tour.description}
            </p>

            {/* Highlight chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tour.highlights.map((item) => (
                <span
                  key={item}
                  className="bg-orange-50 text-orange-700 text-sm font-medium px-3 py-1.5 rounded-full"
                >
                  ✓ {item}
                </span>
              ))}
            </div>

            {/* Trip at a glance */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">📅</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {tour.days}
                </p>
                <p className="text-xs text-gray-500">Duration</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">📍</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {tour.country}
                </p>
                <p className="text-xs text-gray-500">Destination</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">⭐</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {tour.rating.toFixed(1)} / 5.0
                </p>
                <p className="text-xs text-gray-500">Traveler Rating</p>
              </div>
            </div>

            {/* Itinerary */}
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Itinerary
            </h3>
            <div className="space-y-4 mb-10">
              {itinerary.map((stop) => (
                <div
                  key={stop.day}
                  className="flex gap-4 bg-gray-50 rounded-xl p-5"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">
                    {stop.day}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">
                      Day {stop.day} · {stop.title}
                    </p>
                    <ul className="text-gray-600 text-sm space-y-1">
                      {stop.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Included / Not included */}
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Package Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-semibold text-gray-800 mb-2">Included</p>
                <ul className="space-y-2">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                      ✅ {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-gray-800 mb-2">Not Included</p>
                <ul className="space-y-2">
                  {NOT_INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                      ✖️ {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right - Booking Card */}
          <div className="lg:w-1/3">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-lg sticky top-28">
              <h3 className="text-3xl font-bold text-orange-500 mb-2">
                {formatBDT(tour.priceBDT)}
              </h3>
              <p className="text-gray-500 mb-4">per person</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-xl">📅</span>
                  <span>Duration: {tour.days}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-xl">📍</span>
                  <span>Location: {tour.country}</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/booking", { state: { type: "tour", item: tour } })}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition mb-3"
              >
                Book This Tour →
              </button>

              <button
                onClick={() => navigate("/tours")}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
              >
                ← Back to All Tours
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourDetail;
