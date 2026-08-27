import { useLocation, useNavigate } from "react-router-dom";
import { getFlights } from "../data/flightsData";
import useDocumentTitle from "../hooks/useDocumentTitle";

function airlineInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { search } = location.state || {};
  useDocumentTitle("Flight Results", "Available flights for your selected route and dates.");

  if (!search) {
    return (
      <div className="text-center py-32">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          No Search Found
        </h1>
        <button
          onClick={() => navigate("/flights")}
          className="bg-orange-500 text-white px-6 py-3 rounded-lg"
        >
          Search Again
        </button>
      </div>
    );
  }

  const flights = getFlights(search.from, search.to);
  const route = `${search.from} → ${search.to}`;

  const handleBook = (flight) => {
    navigate("/booking", { state: { type: "flight", item: flight, search } });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-10">
        {/* Search Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">✈️ {route}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <span>📅 Depart: {formatDate(search.departDate)}</span>
            <span>👥 {search.passengers} Passenger(s)</span>
            {search.tripType === "roundtrip" && <span>🔄 Round Trip</span>}
          </div>
        </div>

        {/* Flight Results */}
        {flights.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-500 text-lg">
              No flights found for this route.
            </p>
            <button
              onClick={() => navigate("/flights")}
              className="mt-4 text-orange-500 hover:underline"
            >
              Try different dates or destination
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {flights.map((flight) => (
              <div
                key={flight.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="flex flex-wrap justify-between items-center gap-4">
                  {/* Airline Info */}
                  <div className="flex items-center gap-3 min-w-[160px]">
                    <div className="shrink-0 w-11 h-11 rounded-full bg-blue-50 text-blue-700 font-bold flex items-center justify-center">
                      {airlineInitials(flight.airline)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">
                        {flight.airline}
                      </p>
                      <p className="text-sm text-gray-500">{flight.flightNo}</p>
                    </div>
                  </div>

                  {/* Flight Time */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">
                          {flight.departure}
                        </p>
                        <p className="text-sm text-gray-500">{search.from}</p>
                      </div>
                      <div className="flex-1 px-4">
                        <p className="text-center text-sm text-gray-500">
                          {flight.duration}
                        </p>
                        <div className="relative">
                          <hr className="border-gray-300" />
                          <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-2 text-xs text-gray-400">
                            {flight.stops}
                          </span>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">
                          {flight.arrival}
                        </p>
                        <p className="text-sm text-gray-500">{search.to}</p>
                      </div>
                    </div>
                    <div className="flex justify-center gap-3 mt-3">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        {flight.cabinClass}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        🧳 {flight.baggage}
                      </span>
                    </div>
                  </div>

                  {/* Price & Book */}
                  <div className="text-right min-w-[140px]">
                    <p className="text-2xl font-bold text-orange-500">
                      ${flight.price}
                    </p>
                    <p className="text-xs text-gray-400">per person</p>
                    <button
                      onClick={() => handleBook(flight)}
                      className="mt-2 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FlightResults;
