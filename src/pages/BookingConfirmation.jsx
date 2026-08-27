import { useLocation, useNavigate } from "react-router-dom";
import { formatBDT } from "../utils/priceHelpers";
import useDocumentTitle from "../hooks/useDocumentTitle";

function formatPrice(amount, currency) {
  return currency === "BDT" ? formatBDT(amount) : `$${amount.toLocaleString("en-US")}`;
}

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingRef, bookingItem, date, travelers, lead, total, type } =
    location.state || {};

  useDocumentTitle(
    "Booking Confirmed",
    "Your RakibTour booking confirmation.",
  );

  if (!bookingRef || !bookingItem) {
    return (
      <div className="text-center py-32 px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          No Booking Found
        </h1>
        <p className="text-gray-500 mb-6">
          Looks like you navigated here directly. Start a booking from a tour
          or visa page first.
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

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-md p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-500 mb-1">
            Reference number:{" "}
            <span className="font-mono font-semibold text-gray-800">
              {bookingRef}
            </span>
          </p>
          <p className="text-xs text-gray-400 mb-8">
            This is a frontend portfolio demo — no payment was charged and no
            real reservation was created. In a production version, this step
            would trigger a real confirmation email and backend booking
            record.
          </p>

          <div className="text-left bg-gray-50 rounded-xl p-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">
                {type === "flight" ? "Flight" : type === "visa" ? "Visa" : "Tour"}
              </span>
              <span className="font-semibold text-right">{bookingItem.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date</span>
              <span className="font-semibold">{date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Travelers</span>
              <span className="font-semibold">{travelers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Lead Traveler</span>
              <span className="font-semibold">{lead?.name}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-200 text-lg">
              <span className="font-bold text-gray-800">Total Paid</span>
              <span className="font-bold text-orange-500">
                {formatPrice(total, bookingItem.currency)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <button
              onClick={() => navigate("/")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Back to Home
            </button>
            <button
              onClick={() => navigate("/tours")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              Browse More Tours
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
