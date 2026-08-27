import { Link } from "react-router-dom";

function Footer() {
  // Note: scroll-to-top on navigation is already handled globally by
  // <ScrollToTop /> in App.jsx, so footer links don't need their own handler.
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              🌏 RakibTour
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted travel partner since 2024. We make your dream
              vacation a reality.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-orange-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tours" className="hover:text-orange-500 transition">
                  Tours
                </Link>
              </li>
              <li>
                <Link to="/visa" className="hover:text-orange-500 transition">
                  Visa Services
                </Link>
              </li>
              <li>
                <Link
                  to="/flights"
                  className="hover:text-orange-500 transition"
                >
                  Flights
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-500 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-orange-500 transition"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">📞 +880 1634749678</li>
              <li className="flex items-center gap-2">
                ✉️ rakibwebdev33@gmail.com
              </li>
              <li className="flex items-center gap-2">
                📍 Kushtia, Bangladesh
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Working Hours</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Saturday - Thursday: 10AM - 8PM</li>
              <li>Friday: Closed</li>
              <li className="text-orange-400 font-semibold">
                24/7 Emergency Support
              </li>
            </ul>

            {/* Social Icons */}
            {/* <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="bg-gray-700 hover:bg-orange-500 p-2 rounded-full transition text-lg"
              >
                📘
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-orange-500 p-2 rounded-full transition text-lg"
              >
                📸
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-orange-500 p-2 rounded-full transition text-lg"
              >
                🐦
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-orange-500 p-2 rounded-full transition text-lg"
              >
                💬
              </a>
            </div> */}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} RakibTour. All rights reserved.
            Designed and Developed by Rakib <br />
            Coding for peace. That serves Humanity.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
