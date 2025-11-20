import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, ArrowRight, LogOut } from "lucide-react";

/**
 * HealthPro Navbar: Simple, clean header with Logo and a functional link/icon.
 * In a real application, this would handle authentication state.
 */
const Navbar = () => {
  // We use useLocation, but in this design, we don't need scroll logic,
  // so we just define the location for standard routing if needed.
  const location = useLocation();

  // Determine if the user is on the Dashboard (or a page requiring the simple header)
  const isDashboardOrFeaturePage =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/water-quality") ||
    location.pathname.startsWith("/air-quality") ||
    location.pathname.startsWith("/upgrade-premium");

  // For simplicity, we'll make the navbar sticky and white if on a dashboard page.
  if (!isDashboardOrFeaturePage) {
    // Render a placeholder or the default RIG 360 navbar if not on a HealthPro page.
    // For this single-app context, we'll just return a standard simple header.
    return (
      <header className="bg-white border-b border-gray-200 p-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-blue-500 fill-blue-500" />
            <span className="text-xl font-bold text-gray-900">HealthPro</span>
          </Link>
          <Link
            to="/contact-us"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Contact Us
          </Link>
        </div>
      </header>
    );
  }

  // --- HealthPro Dashboard/Feature Page Header ---
  return (
    <nav
      className="bg-white border-b border-gray-200 p-4 sticky top-0 z-50 shadow-sm"
      aria-label="HealthPro Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / App Name: HealthPro */}
        <Link
          to="/dashboard"
          className="flex items-center space-x-2 hover:opacity-80 transition duration-150"
        >
          <Heart className="w-6 h-6 text-blue-500 fill-blue-500" />
          <span className="text-xl font-bold text-gray-900">HealthPro</span>
        </Link>

        {/* Right-side Action: Sign Out or Back Arrow (Dashboard shows an arrow) */}
        <button
          onClick={() => console.log("Simulating Sign Out/Action")}
          className="text-gray-500 hover:text-gray-700 transition duration-150 p-1 rounded-full"
          title="Sign Out"
        >
          {/* The image shows a simple ArrowRight, which could link to a sign-out page */}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
