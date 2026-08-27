import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  useDocumentTitle(
    mode === "login" ? "Log In" : "Sign Up",
    "Access your RakibTour account — a frontend demo, no real account is created.",
  );

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (mode === "signup" && form.name.trim().length < 2) {
      next.name = "Enter your full name.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (form.password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }
    if (mode === "signup" && form.confirmPassword !== form.password) {
      next.confirmPassword = "Passwords do not match.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-gray-50 min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="bg-white rounded-2xl shadow-md p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {mode === "login" ? "Welcome back!" : "Account created!"}
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            This is a frontend demo — no account was actually created and no
            data was stored anywhere.
          </p>
          <button
            onClick={() => navigate("/")}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition"
          >
            Continue to RakibTour →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[70vh] flex items-center justify-center px-6 py-16">
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-md w-full">
        {/* Tab toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`flex-1 py-2 rounded-lg font-semibold text-sm transition ${
              mode === "login" ? "bg-white shadow text-gray-800" : "text-gray-500"
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`flex-1 py-2 rounded-lg font-semibold text-sm transition ${
              mode === "signup" ? "bg-white shadow text-gray-800" : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          {mode === "login"
            ? "Log in to manage your bookings."
            : "Sign up to start planning your next trip."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {mode === "signup" && (
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition"
          >
            {mode === "login" ? "Log In →" : "Create Account →"}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">
          This is a frontend demo — no account is actually created and no
          data is stored.
        </p>
      </div>
    </div>
  );
}

export default Login;
