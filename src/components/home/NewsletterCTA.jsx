import { useState } from "react";

function NewsletterCTA() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing! ${email}`);
    setEmail("");
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-10 text-center backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-white mb-2">
            ✉️ Get Exclusive Travel Deals
          </h3>
          <p className="text-gray-300 mb-6">
            Be the first to know about special offers and seasonal discounts.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Subscribe →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default NewsletterCTA;
