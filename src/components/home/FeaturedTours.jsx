import { useNavigate } from "react-router-dom";

function FeaturedTours({ tours }) {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">
            ✨ Featured International Tours
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Handpicked experiences for unforgettable memories
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <article
              key={tour.id}
              onClick={() => navigate(`/tour/${tour.id}`)}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={tour.image}
                  alt={tour.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  Save ৳{tour.discount.toLocaleString()}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-800">
                    {tour.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm text-gray-600">{tour.rating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-3">
                  {tour.days} • {tour.country}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-orange-500">
                      ৳{tour.priceBDT.toLocaleString()}
                    </span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition">
                    View Details →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedTours;
