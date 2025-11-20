import React from "react";
// Import useNavigate hook from react-router-dom
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

const ChildSafeEnvironsHome = () => {
  // 1. Initialize the useNavigate hook
  const navigate = useNavigate();

  // 2. Define the handler function for navigation
  const handleAuthRedirect = () => {
    // Assuming your Login page route is "/login"
    navigate("/login");
  };

  return (
    // Main container with the green-blue gradient background
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-blue-600">
      {/* --- Main Content Area --- */}
      <div className="text-center text-white max-w-2xl mx-auto">
        {/* Heart Icon */}
        <div className="mb-6">
          <Heart className="w-10 h-10 mx-auto" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to <span className="block">ChildSafeEnvirons</span>
        </h1>

        {/* Subtitle/Description */}
        <p className="text-lg mb-10 opacity-90">
          Your comprehensive health platform with **AI-powered insights**, water
          quality monitoring, and real-time pollution data
        </p>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-20">
          {/* Apply the handler to the "Get Started" button */}
          <button
            className="flex items-center bg-white text-blue-600 font-semibold py-2 px-6 rounded-lg shadow-xl hover:bg-gray-100 transition duration-300"
            onClick={handleAuthRedirect}
          >
            Get Started →
          </button>
          {/* Apply the handler to the "Sign In" button */}
          <button
            className="bg-transparent border border-white text-white font-semibold py-2 px-6 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300"
            onClick={handleAuthRedirect}
          >
            Sign In
          </button>
        </div>
      </div>

      {/* --- Feature Cards Section --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {/* AI Reports Card */}
        <FeatureCard
          title="AI Reports"
          description="Personalized health insights powered by advanced AI"
        />

        {/* Water Data Card */}
        <FeatureCard
          title="Water Data"
          description="Monitor water quality in major Indian cities"
        />

        {/* Air Quality Card */}
        <FeatureCard
          title="Air Quality"
          description="Real-time pollution tracking for your location"
        />
      </div>
    </div>
  );
};

// Helper Component for the Feature Cards
const FeatureCard = ({ title, description }) => (
  <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm text-white border border-white/20 shadow-lg transition-all duration-300 hover:bg-white/20">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-sm opacity-80">{description}</p>
  </div>
);

export default ChildSafeEnvironsHome;
