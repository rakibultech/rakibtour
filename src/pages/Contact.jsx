import { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Contact() {
  useDocumentTitle(
    "Contact",
    "Get in touch with RakibTour via WhatsApp, phone, or email to plan your next trip.",
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for your inquiry! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      destination: "",
      travelDate: "",
      message: "",
    });
  };

  const handleWhatsApp = () => {
    const phone = "01634749678";
    const message = "Hello RakibTour! I want to plan my trip.";
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleCall = () => {
    window.location.href = "tel:+8801634749678";
  };

  const handleEmail = () => {
    window.location.href = "mailto:rakibwebdev33@gmail.com";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-gray-900 to-blue-900 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Plan Your Next Trip with <span className="text-orange-400">Us</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Talk directly with our travel experts in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 max-w-lg mx-auto">
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5c] text-white px-6 py-3 rounded-xl font-semibold transition flex-1"
            >
              💬 WhatsApp
            </button>
            <button
              onClick={handleCall}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition border border-white/20 flex-1"
            >
              📞 Call Now
            </button>
            <button
              onClick={handleEmail}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition border border-white/20 flex-1"
            >
              ✉️ Email
            </button>
          </div>
        </div>
      </section>

      {/* ========== QUICK CONTACT CARDS ========== */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-[#25D366] hover:shadow-md transition bg-white text-left"
            >
              <div className="bg-green-50 p-3 rounded-full text-2xl">💬</div>
              <div>
                <p className="font-semibold text-gray-800">WhatsApp</p>
                <p className="text-sm text-gray-500">Instant chat support</p>
              </div>
            </button>

            <button
              onClick={handleCall}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition bg-white text-left"
            >
              <div className="bg-blue-50 p-3 rounded-full text-2xl">📞</div>
              <div>
                <p className="font-semibold text-gray-800">Phone</p>
                <p className="text-sm text-gray-500">Direct call</p>
              </div>
            </button>

            <button
              onClick={handleEmail}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-orange-500 hover:shadow-md transition bg-white text-left"
            >
              <div className="bg-orange-50 p-3 rounded-full text-2xl">✉️</div>
              <div>
                <p className="font-semibold text-gray-800">Email</p>
                <p className="text-sm text-gray-500">Support inquiries</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ========== INQUIRY FORM ========== */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Send an Inquiry
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Or contact us instantly via WhatsApp for faster response.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 text-sm font-medium mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 text-sm font-medium mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="destination"
                    className="block text-gray-700 text-sm font-medium mb-1"
                  >
                    Destination
                  </label>
                  <input
                    id="destination"
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    placeholder="e.g., Maldives"
                  />
                </div>
                <div>
                  <label
                    htmlFor="travelDate"
                    className="block text-gray-700 text-sm font-medium mb-1"
                  >
                    Travel Date
                  </label>
                  <input
                    id="travelDate"
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-gray-700 text-sm font-medium mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="Tell us about your travel plans..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition shadow-sm"
              >
                Send Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ========== TRUST SECTION ========== */}
      <section className="py-8 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm font-semibold tracking-wider uppercase">
            Trusted by 10,000+ Travelers
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-600">
            <span className="flex items-center gap-1.5">⚡ Fast Response</span>
            <span className="flex items-center gap-1.5">
              🔒 Secure Communication
            </span>
            <span className="flex items-center gap-1.5">
              ✏️ Custom Tour Planning
            </span>
            <span className="flex items-center gap-1.5">🕐 24/7 Support</span>
          </div>
        </div>
      </section>

      {/* ========== FLOATING WHATSAPP (Mobile only) ========== */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition hover:scale-105 flex items-center gap-2 md:hidden"
        aria-label="Chat on WhatsApp"
      >
        💬 <span className="text-sm font-semibold">Chat</span>
      </button>
    </div>
  );
}

export default Contact;
