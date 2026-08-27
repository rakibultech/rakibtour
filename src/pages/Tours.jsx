import { useNavigate } from "react-router-dom";
import { toursData } from "../data/toursData";
import { formatBDT } from "../utils/priceHelpers";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Tours() {
  const navigate = useNavigate();
  useDocumentTitle(
    "Tours",
    "Browse all RakibTour international tour packages — destinations, prices, and durations at a glance.",
  );

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            🌍 All Tour Packages
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Browse all {toursData.length} amazing destinations
          </p>
        </div>
      </div>

      {/* All Tours Grid */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toursData.map((tour) => (
            <div
              key={tour.id}
              onClick={() => navigate(`/tour/${tour.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {formatBDT(tour.priceBDT)}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {tour.name}
                </h3>
                <p className="text-gray-500 text-sm mb-3">
                  📍 {tour.country} • {tour.days}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>
                <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tours;
