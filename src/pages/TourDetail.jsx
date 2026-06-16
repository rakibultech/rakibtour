import { useParams } from "react-router-dom";
import { toursData } from "../data/toursData";

function TourDetail() {
  // Get the tour ID from the URL
  const { id } = useParams();

  // Find the tour that matches the ID
  const tour = toursData.find((t) => t.id === id);

  // If tour not found, show error message
  if (!tour) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h1>Tour Not Found</h1>
        <p>Sorry, this destination is not available.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Image Section */}
      <div
        style={{
          height: "400px",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${tour.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
            {tour.name}
          </h1>
          <p style={{ fontSize: "20px" }}>
            {tour.country} • {tour.days}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" }}
      >
        <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
          {/* Left Column - Details */}
          <div style={{ flex: "2" }}>
            <h2
              style={{
                fontSize: "28px",
                color: "#F97316",
                marginBottom: "20px",
              }}
            >
              About This Tour
            </h2>
            <p
              style={{
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#4B5563",
                marginBottom: "30px",
              }}
            >
              {tour.description}
            </p>

            <h3 style={{ fontSize: "22px", marginBottom: "15px" }}>
              Tour Highlights
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {tour.highlights.map((item, index) => (
                <li
                  key={index}
                  style={{
                    padding: "10px 0",
                    borderBottom: "1px solid #e5e7eb",
                    color: "#4B5563",
                  }}
                >
                  ✅ {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Booking Card */}
          <div
            style={{
              flex: "1",
              backgroundColor: "#f9fafb",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              alignSelf: "start",
            }}
          >
            <h3
              style={{
                fontSize: "24px",
                color: "#F97316",
                marginBottom: "10px",
              }}
            >
              {tour.price}
            </h3>
            <p style={{ color: "#6b7280", marginBottom: "20px" }}>per person</p>

            <div style={{ marginBottom: "20px" }}>
              <p>
                <strong>📅 Duration:</strong> {tour.days}
              </p>
              <p>
                <strong>📍 Location:</strong> {tour.country}
              </p>
            </div>

            <button
              style={{
                width: "100%",
                backgroundColor: "#F97316",
                color: "white",
                padding: "15px",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              Book This Tour →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourDetail;
