import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, LogOut, ArrowRight, TrendingUp } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Define routes that require the Back Arrow Header and their titles
  const featureRoutes = {
    "/water-quality": "Water Quality Report",
    "/air-quality": "Air Pollution Metrics",
    "/upgrade-premium": "Go Premium",
    // Added a dummy route for demonstration
    "/settings": "Account Settings",
  };

  const currentPath = location.pathname;

  const isFeaturePage = featureRoutes.hasOwnProperty(currentPath);
  // Dashboard route check: starts with /dashboard but excludes exact match, which we handle separately.
  const isDashboardRoute = currentPath.startsWith("/dashboard");
  const isLandingPage = currentPath === "/"; // Check for exact landing page match
  const isAuthPage = currentPath === "/login" || currentPath === "/signup"; // Check for login/signup pages

  /**
   * Handles the sign-out process.
   */
  const handleSignOut = () => {
    // --- SIGN OUT LOGIC ---
    console.log("User session cleared. Redirecting to login...");
    navigate("/login");
    // --- SIGN OUT LOGIC END ---
  };

  // --- Common Logo Component for reuse ---
  // Updated Logo component to accept an optional color prop for the glass effect
  const Logo = ({ path = "/", color = "text-gray-900" }) => (
    <Link to={path} className="flex items-center space-x-2">
      <Heart
        className={`w-7 h-7 text-teal-600 fill-teal-600 transition duration-300 transform hover:scale-105 ${
          color === "text-white"
            ? "fill-white text-white"
            : "fill-teal-600 text-teal-600"
        }`}
      />
      <span className={`text-xl font-extrabold ${color} tracking-tight`}>
        HealthPro
      </span>
    </Link>
  );

  // --- 1. Standard Marketing/Default Header (Consistent Glass Effect for Landing/Auth) ---
  if ((isLandingPage || isAuthPage) && !isFeaturePage && !isDashboardRoute) {
    // *** MODIFICATION START ***
    // Applying the consistent transparent/white text style for all marketing and auth routes
    const logoColor = "text-white"; // Consistent white logo/text color
    const headerClasses =
      "bg-white/10 backdrop-blur-md p-4 w-full fixed top-0 z-50";
    const linkTextColor = "text-white hover:text-teal-300"; // Consistent white link color
    // *** MODIFICATION END ***

    return (
      <header className={headerClasses}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo color={logoColor} />
          <div className="flex items-center space-x-4">
            <Link
              to="/contact-us"
              // Use the new consistent link color
              className={`text-sm font-medium ${linkTextColor} transition duration-200`}
            >
              Contact Us
            </Link>
            <Link
              to="/login" // Directs to login/signup funnel
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition duration-200"
            >
              Get Started <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>
        </div>
      </header>
    );
  }

  // --- 2. Feature Page Header (Back Arrow + Title - Sleek Look) ---
  if (isFeaturePage) {
    const pageTitle = featureRoutes[currentPath];

    // Function to navigate back one step in history
    const handleBack = () => {
      navigate(-1);
    };

    return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center">
            {/* Back Arrow Button */}
            <button
              className="p-2 rounded-full text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition duration-150"
              aria-label={`Go back to previous page`}
              onClick={handleBack}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Dynamic Page Title */}
            <h1 className="text-xl font-bold text-gray-900 ml-4">
              {pageTitle}
            </h1>
          </div>
        </div>
      </header>
    );
  }

  // --- 3. Dashboard Header (Sleek and Functional) ---
  if (isDashboardRoute) {
    return (
      <nav
        className="bg-white border-b border-gray-100 p-4 sticky top-0 z-50 shadow-md"
        aria-label="HealthPro Main Navigation"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo / App Name: HealthPro */}
          <Logo path="/dashboard" />

          {/* Right-side Actions: Premium & Sign Out */}
          <div className="flex items-center space-x-3">
            {/* Premium Upgrade Button (Call to Action) */}
            <Link
              to="/upgrade-premium"
              className="flex items-center text-sm font-semibold text-white bg-pink-500 px-3 py-1.5 rounded-full shadow-md hover:bg-pink-600 transition duration-200"
              title="Upgrade to Premium"
            >
              <TrendingUp className="w-4 h-4 mr-1" /> Premium
            </Link>

            {/* Sign Out Button */}
            <button
              onClick={handleSignOut}
              className="p-2 rounded-full text-gray-500 hover:bg-red-50 hover:text-red-600 transition duration-150"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
    );
  }

  // Fallback for unmatched routes
  return null;
};

export default Navbar;
