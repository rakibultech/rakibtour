import { useNavigate } from "react-router-dom";
import { toursData } from "../../data/toursData";

function PopularDestinations({ destinations }) {
  const navigate = useNavigate();

  const handleClick = (destName) => {
    const matched = toursData.find((t) => t.country === destName);
    navigate(matched ? `/tour/${matched.id}` : "/tours");
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          🌍 Popular Destinations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <article
              key={dest.name}
              className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer"
              onClick={() => handleClick(dest.name)}
            >
              <img
                src={dest.image}
                alt={dest.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-5">
                <h3 className="text-white text-xl font-bold">{dest.name}</h3>
                <p className="text-gray-200 text-sm">{dest.tagline}</p>
                <p className="text-orange-400 font-semibold mt-1">
                  Starting from ৳{dest.price.toLocaleString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularDestinations;
