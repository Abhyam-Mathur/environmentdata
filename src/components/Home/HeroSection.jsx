import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

const ChildSafeEnvironsHome = () => {
  const navigate = useNavigate();

  const handleAuthRedirect = () => {
    navigate("/login");
  };

  return (
    // Main container needs to be relative to contain the absolute video
    // Removed the gradient background class
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4">
      {/* 1. Background Video Element */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-75" // z-0 pushes it to the back, brightness-75 for a darker tint
        src="https://www.pexels.com/download/video/19096560/"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Optional: A dark overlay for better text readability on top of the video */}
      <div className="absolute inset-0 bg-black opacity-40 z-0"></div>

      {/* --- Main Content Area --- */}
      {/* Add z-10 to ensure content is above the video */}
      <div className="text-center text-white max-w-2xl mx-auto z-10">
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
      {/* Add z-10 to ensure cards are above the video */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full z-10">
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

// Helper Component for the Feature Cards (remains the same)
const FeatureCard = ({ title, description }) => (
  <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm text-white border border-white/20 shadow-lg transition-all duration-300 hover:bg-white/20">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-sm opacity-80">{description}</p>
  </div>
);

export default ChildSafeEnvironsHome;
