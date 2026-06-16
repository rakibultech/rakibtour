import { trustBadges } from "../../data/homeData";

function TrustBar() {
  return (
    <div className="bg-white py-8 border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {trustBadges.map((badge, idx) => (
            <div key={idx}>
              <span className="text-3xl">{badge.icon}</span>
              <p className="font-semibold text-gray-800 mt-1">{badge.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrustBar;
