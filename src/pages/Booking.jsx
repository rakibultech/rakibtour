import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { formatBDT } from "../utils/priceHelpers";
import useDocumentTitle from "../hooks/useDocumentTitle";

// Normalizes a tour / visa / flight into the same shape so one flow can
// display and price any of them, instead of three separate booking systems.
function getBookingItem(type, item) {
  switch (type) {
    case "tour":
      return {
        title: item.name,
        subtitle: `${item.country} • ${item.days}`,
        image: item.image,
        unitPrice: item.priceBDT,
        currency: "BDT",
      };
    case "visa":
      return {
        title: `${item.country} Visa`,
        subtitle: `Processing time: ${item.processing}`,
        image: item.image,
        unitPrice: parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0,
        currency: "USD",
      };
    case "flight":
      return {
        title: `${item.airline} (${item.flightNo})`,
        subtitle: `${item.departure} → ${item.arrival} • ${item.duration}`,
        image: null,
        unitPrice: item.price,
        currency: "USD",
      };
    default:
      return null;
  }
}

function formatPrice(amount, currency) {
  return currency === "BDT" ? formatBDT(amount) : `$${amount.toLocaleString("en-US")}`;
}

// A fake, display-only reference number — this is a frontend demo with no
// real backend, so nothing here needs to be a globally unique/persisted id.
function generateBookingRef() {
  return `RT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

const STEPS = ["Trip Details", "Traveler Info", "Review & Confirm"];

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { type, item, search } = location.state || {};
  const bookingItem = type && item ? getBookingItem(type, item) : null;

  useDocumentTitle(
    "Book Now",
    "Complete your booking with RakibTour — a frontend demo booking flow.",
  );

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(
    type === "flight" && search?.departDate ? search.departDate : "",
  );
  const [travelers, setTravelers] = useState(
    type === "flight" && search?.passengers ? Number(search.passengers) : 1,
  );
  const [lead, setLead] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});

  if (!bookingItem) {
    return (
      <div className="text-center py-32 px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Nothing to Book Yet
        </h1>
        <p className="text-gray-500 mb-6">
          Pick a tour or visa service first, then come back here to book it.
        </p>
        <button
          onClick={() => navigate("/tours")}
          className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Browse Tours
        </button>
      </div>
    );
  }

  const total = bookingItem.unitPrice * travelers;

  const validateStep1 = () => {
    const next = {};
    if (!date) next.date = "Please choose a date.";
    if (!travelers || travelers < 1 || travelers > 9) {
      next.travelers = "Travelers must be between 1 and 9.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateStep2 = () => {
    const next = {};
    if (!lead.name.trim() || lead.name.trim().length < 2) {
      next.name = "Enter the traveler's full name.";
    }
    if (!/^\S+@\S+\.\S+$/.test(lead.email)) {
      next.email = "Enter a valid email address.";
    }
    const digits = lead.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      next.phone = "Enter a valid phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const handleConfirm = () => {
    const bookingRef = generateBookingRef();
    navigate("/booking-confirmation", {
      state: {
        bookingRef,
        type,
        bookingItem,
        date,
        travelers,
        lead,
        total,
      },
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Book Your {type === "flight" ? "Flight" : type === "visa" ? "Visa" : "Tour"}
        </h1>
        <p className="text-gray-500 mb-8">
          A quick, no-payment demo of a real booking flow.
        </p>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <div key={label} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${
                    done
                      ? "bg-orange-500 text-white"
                      : active
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {done ? "✓" : num}
                </div>
                <span
                  className={`text-sm hidden sm:block ${active ? "text-gray-800 font-semibold" : "text-gray-500"}`}
                >
                  {label}
                </span>
                {num < STEPS.length && (
                  <div className="flex-1 h-0.5 bg-gray-200" />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: current step */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6 md:p-8">
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Trip Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-1">
                      Travel Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    {errors.date && (
                      <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-1">
                      Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="9"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    {errors.travelers && (
                      <p className="text-red-500 text-sm mt-1">{errors.travelers}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Lead Traveler Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={lead.name}
                      onChange={(e) => setLead((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={lead.email}
                      onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={lead.phone}
                      onChange={(e) => setLead((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+880 1XXXXXXXXX"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Review Your Booking
                </h2>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Item</span>
                    <span className="font-semibold text-right">{bookingItem.title}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Date</span>
                    <span className="font-semibold">{date}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Travelers</span>
                    <span className="font-semibold">{travelers}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Lead Traveler</span>
                    <span className="font-semibold">{lead.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">Contact</span>
                    <span className="font-semibold text-right">
                      {lead.email} · {lead.phone}
                    </span>
                  </div>
                  <div className="flex justify-between py-3 text-lg">
                    <span className="font-bold text-gray-800">Total</span>
                    <span className="font-bold text-orange-500">
                      {formatPrice(total, bookingItem.currency)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-4">
                  This is a frontend demo — confirming does not charge a card
                  or create a real reservation.
                </p>
              </div>
            )}

            {/* Step navigation */}
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button
                  onClick={goBack}
                  className="px-6 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition"
                >
                  ← Back
                </button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <button
                  onClick={goNext}
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-orange-500 hover:bg-orange-600 transition"
                >
                  Continue →
                </button>
              ) : (
                <button
                  onClick={handleConfirm}
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition"
                >
                  Confirm Booking ✓
                </button>
              )}
            </div>
          </div>

          {/* Right: sticky summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28">
              {bookingItem.image && (
                <img
                  src={bookingItem.image}
                  alt={bookingItem.title}
                  className="w-full h-32 object-cover rounded-xl mb-4"
                />
              )}
              <h3 className="font-bold text-gray-800 mb-1">{bookingItem.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{bookingItem.subtitle}</p>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Price / person</span>
                <span>{formatPrice(bookingItem.unitPrice, bookingItem.currency)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mb-3">
                <span>Travelers</span>
                <span>{travelers}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-800 pt-3 border-t border-gray-100">
                <span>Total</span>
                <span className="text-orange-500">
                  {formatPrice(total, bookingItem.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
