import { useNavigate } from "react-router-dom";
import { visaData } from "../data/visaData";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Visa() {
  const navigate = useNavigate();
  useDocumentTitle(
    "Visa Services",
    "Fast, reliable visa processing for the UK, USA, Schengen, Canada, Australia, and Thailand.",
  );

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            ✈️ Visa Services
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Get your visa processed quickly & easily. 90%+ success rate!
          </p>
        </div>
      </div>

      {/* Visa Cards */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visaData.map((visa) => (
            <div
              key={visa.id}
              onClick={() => navigate(`/visa/${visa.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={visa.image}
                  alt={visa.country}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">
                    {visa.country}
                  </h3>
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {visa.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-2">
                  ⏱️ Processing: {visa.processing}
                </p>
                <p className="text-gray-600 text-sm mb-4">{visa.description}</p>
                <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition">
                  Apply Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Visa;
