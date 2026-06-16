function StatsSection({ counts }) {
  return (
    <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold">{counts.travelers}+</div>
            <div>Happy Travelers</div>
          </div>
          <div>
            <div className="text-4xl font-bold">{counts.destinations}+</div>
            <div>International Destinations</div>
          </div>
          <div>
            <div className="text-4xl font-bold">{counts.tours}+</div>
            <div>Successful Tours</div>
          </div>
          <div>
            <div className="text-4xl font-bold">{counts.satisfaction}%</div>
            <div>Customer Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
