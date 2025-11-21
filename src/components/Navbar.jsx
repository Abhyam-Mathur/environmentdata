import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
// Importing all necessary icons from lucide-react
// Added LogOut to the imports for the sign-out icon
import { Heart, ArrowRight, ArrowLeft, LogOut } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Hook for programmatic navigation

  // Define routes that require the Back Arrow Header and their titles
  const featureRoutes = {
    "/water-quality": "Water Quality",
    "/air-quality": "Air Pollution",
    "/upgrade-premium": "Upgrade to Premium",
  };

  const currentPath = location.pathname;
  const isFeaturePage = featureRoutes.hasOwnProperty(currentPath);
  const isDashboardRoute = currentPath.startsWith("/dashboard");

  /**
   * Handles the sign-out process.
   * In a real application, this would include clearing auth tokens and session data.
   */
  const handleSignOut = () => {
    // --- SIGN OUT LOGIC START ---

    // 1. Log or perform session cleanup (e.g., clearing localStorage, calling an API endpoint)
    console.log("User session cleared. Redirecting to login...");

    // 2. Redirect the user to the login page or home page
    navigate("/login");

    // --- SIGN OUT LOGIC END ---
  };

  // --- 1. Standard Marketing/Default Header ---
  if (!isFeaturePage && !isDashboardRoute) {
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

  // --- 2. Feature Page Header (Back Arrow + Title) ---
  if (isFeaturePage) {
    const pageTitle = featureRoutes[currentPath];

    // Function to navigate back one step in history
    const handleBack = () => {
      navigate(-1);
    };

    return (
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            {/* Back Arrow Icon */}
            <button
              className="text-gray-700 hover:text-gray-900 transition duration-150 mr-3"
              aria-label="Go back"
              onClick={handleBack}
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            {/* Dynamic Page Title */}
            <h1 className="text-xl font-semibold text-gray-900">{pageTitle}</h1>
          </div>
        </div>
      </header>
    );
  }

  // --- 3. Dashboard Header (Simple Logo/Action) ---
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

        {/* Right-side Action: Sign Out (Now functional) */}
        <button
          // CALLS the functional sign-out logic
          onClick={handleSignOut}
          className="text-gray-500 hover:text-gray-700 transition duration-150 p-1 rounded-full"
          title="Sign Out"
        >
          {/* Changed icon to LogOut */}
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
