function ReviewsSection({ reviews }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          ⭐ What Our Travelers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <article
              key={i}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-bold text-gray-800">{review.name}</p>
                  <p className="text-gray-400 text-xs">{review.location}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-2">
                {"⭐".repeat(review.rating)}
              </div>
              <p className="text-gray-600 text-sm italic">"{review.text}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
