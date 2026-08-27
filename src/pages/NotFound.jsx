import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

function NotFound() {
  useDocumentTitle("Page Not Found", "The page you're looking for doesn't exist.");

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center max-w-md">
        <p className="text-7xl mb-4">🧭</p>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          404 — Page Not Found
        </h1>
        <p className="text-gray-500 mb-8">
          Looks like this destination doesn't exist on our map. Let's get you
          back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Back to Home
          </Link>
          <Link
            to="/tours"
            className="bg-white border border-gray-300 hover:border-orange-400 text-gray-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            Browse Tours
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
