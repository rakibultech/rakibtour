import { useParams, useNavigate } from "react-router-dom";
import { visaData } from "../data/visaData";
import useDocumentTitle from "../hooks/useDocumentTitle";

function VisaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const visa = visaData.find((v) => v.id === id);

  useDocumentTitle(
    visa ? `${visa.country} Visa` : "Visa Not Found",
    visa?.description,
  );

  if (!visa) {
    return (
      <div className="text-center py-32">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Visa Service Not Found
        </h1>
        <button
          onClick={() => navigate("/visa")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
        >
          Back to Visa Services
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <div
        className="relative h-80 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${visa.image})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <h1 className="text-5xl font-bold text-white mb-4">
              {visa.country} Visa
            </h1>
            <p className="text-xl text-white opacity-90">
              Processing time: {visa.processing}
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
              Visa Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              {visa.description}
            </p>

            {/* Visa at a glance */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {visa.processing}
                </p>
                <p className="text-xs text-gray-500">Processing Time</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">📆</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {visa.validity}
                </p>
                <p className="text-xs text-gray-500">Visa Validity</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">🔁</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {visa.entryType}
                </p>
                <p className="text-xs text-gray-500">Entry Type</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-1">🗓️</div>
                <p className="font-semibold text-gray-800 text-sm">
                  {visa.stayDuration}
                </p>
                <p className="text-xs text-gray-500">Stay Duration</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Required Documents
            </h3>
            <ul className="space-y-2 mb-8">
              {visa.documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-2 text-gray-600 py-2.5 border-b border-gray-100"
                >
                  ✅ {doc}
                </li>
              ))}
            </ul>

            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Visa Process
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-2">1️⃣</div>
                <p className="font-semibold">Apply</p>
                <p className="text-sm text-gray-500">Fill application</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-2">2️⃣</div>
                <p className="font-semibold">Submit</p>
                <p className="text-sm text-gray-500">Submit documents</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-2">3️⃣</div>
                <p className="font-semibold">Process</p>
                <p className="text-sm text-gray-500">Wait for approval</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl mb-2">4️⃣</div>
                <p className="font-semibold">Receive</p>
                <p className="text-sm text-gray-500">Get your visa</p>
              </div>
            </div>
          </div>

          {/* Right - Booking Card */}
          <div className="lg:w-1/3">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-lg sticky top-28">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">
                {visa.price}
              </h3>
              <p className="text-gray-500 mb-4">Service fee (per person)</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-xl">⏱️</span>
                  <span>Processing: {visa.processing}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-xl">📆</span>
                  <span>Validity: {visa.validity}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-xl">✅</span>
                  <span>90%+ Success Rate</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/booking", { state: { type: "visa", item: visa } })}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transition mb-3"
              >
                Start Application →
              </button>

              <button
                onClick={() => navigate("/visa")}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
              >
                ← Back to All Visas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VisaDetail;
