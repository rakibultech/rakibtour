import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { flightsData } from "../data/flightsData";
import useDocumentTitle from "../hooks/useDocumentTitle";

// Derived straight from flightsData so the routes shown are always real
// routes with a real "from" price — never hardcoded, never out of sync.
const popularRoutes = Object.entries(flightsData).map(([route, flights]) => ({
  route,
  fromPrice: Math.min(...flights.map((f) => f.price)),
}));

function Flights() {
  const navigate = useNavigate();
  const formRef = useRef(null);
  useDocumentTitle(
    "Flights",
    "Search and compare flight options for popular international routes from Dhaka.",
  );
  const [search, setSearch] = useState({
    from: "",
    to: "",
    departDate: "",
    returnDate: "",
    passengers: 1,
    tripType: "oneway",
  });

  const handleChange = (e) => {
    setSearch({
      ...search,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to results page with search params
    navigate("/flight-results", { state: { search } });
  };

  const handleRouteClick = (route) => {
    const [from, to] = route.split("→");
    setSearch((prev) => ({ ...prev, from, to }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            ✈️ Book Your Flight
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Find the best deals on flights worldwide
          </p>
        </div>
      </div>

      {/* Search Form */}
      <div ref={formRef} className="container mx-auto px-6 -mt-10">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <form onSubmit={handleSearch}>
            {/* Trip Type Toggle */}
            <div className="flex gap-4 mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  value="oneway"
                  checked={search.tripType === "oneway"}
                  onChange={handleChange}
                  className="w-4 h-4 text-orange-500"
                />
                <span className="text-gray-700">One Way</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  value="roundtrip"
                  checked={search.tripType === "roundtrip"}
                  onChange={handleChange}
                  className="w-4 h-4 text-orange-500"
                />
                <span className="text-gray-700">Round Trip</span>
              </label>
            </div>

            {/* Flight Search Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1">
                  From
                </label>
                <input
                  type="text"
                  name="from"
                  value={search.from}
                  onChange={handleChange}
                  placeholder="City or Airport"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1">
                  To
                </label>
                <input
                  type="text"
                  name="to"
                  value={search.to}
                  onChange={handleChange}
                  placeholder="City or Airport"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1">
                  Departure
                </label>
                <input
                  type="date"
                  name="departDate"
                  value={search.departDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {search.tripType === "roundtrip" && (
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-1">
                    Return
                  </label>
                  <input
                    type="date"
                    name="returnDate"
                    value={search.returnDate}
                    onChange={handleChange}
                    required={search.tripType === "roundtrip"}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1">
                  Passengers
                </label>
                <input
                  type="number"
                  name="passengers"
                  value={search.passengers}
                  onChange={handleChange}
                  min="1"
                  max="9"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition"
            >
              Search Flights →
            </button>
          </form>
        </div>
      </div>

      {/* Popular Routes — derived from real flight data, click to prefill search */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          🌍 Popular Routes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {popularRoutes.map(({ route, fromPrice }) => (
            <button
              key={route}
              type="button"
              onClick={() => handleRouteClick(route)}
              className="bg-gray-50 p-4 rounded-xl text-center hover:bg-orange-50 hover:-translate-y-0.5 transition-all duration-200"
            >
              <p className="font-semibold text-gray-700">✈️ {route}</p>
              <p className="text-sm text-gray-500">from ${fromPrice}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Flights;
