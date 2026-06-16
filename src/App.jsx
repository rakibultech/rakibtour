import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import TourDetail from "./pages/TourDetail";
import Visa from "./pages/Visa"; // ← ADD THIS
import VisaDetail from "./pages/VisaDetail";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Flights from "./pages/Flights";
import FlightResults from "./pages/FlightResults";
import Tours from "./pages/Tours";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center flex-wrap">
              <Link
                to="/"
                className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition"
              >
                🌏 RakibTour
              </Link>

              <div className="flex gap-8 mt-2 sm:mt-0">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  Home
                </Link>
                <Link
                  to="/tours"
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  Tours
                </Link>
                <Link
                  to="/visa"
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  Visa
                </Link>{" "}
                {/* ← UPDATED */}
                <Link
                  to="/flights"
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  Flights
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tour/:id" element={<TourDetail />} />
          <Route path="/visa" element={<Visa />} />
          <Route path="/visa/:id" element={<VisaDetail />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/flight-results" element={<FlightResults />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
