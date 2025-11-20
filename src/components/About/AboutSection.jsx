import React from "react";
// Assuming you are using a library like 'lucide-react' for icons
import {
  Heart,
  ArrowRight,
  Droplet,
  Cloud,
  FileText,
  Crown,
} from "lucide-react";

/**
 * Renders the HealthPro User Dashboard based on the provided image.
 */
function HealthProDashboard() {
  // Mock user data
  const userName = "Akshat Negi";

  // Helper component for the feature cards
  const FeatureCard = ({
    icon: Icon,
    title,
    subtitle,
    description,
    isPremium = false,
  }) => {
    // Conditional styling for the premium card
    const cardClasses = isPremium
      ? "p-6 rounded-lg border border-gray-200 bg-white shadow-sm flex flex-col justify-between"
      : "p-6 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between";

    const titleColor = isPremium ? "text-yellow-600" : "text-gray-900";
    const iconBg = isPremium ? "bg-yellow-100" : "bg-blue-50";

    return (
      <div className={cardClasses}>
        <div>
          {/* Icon and Title */}
          <div className="flex items-start mb-3">
            <div className={`p-2 rounded-lg ${iconBg} mr-3`}>
              <Icon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${titleColor}`}>{title}</h3>
              <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-700 mt-2">{description}</p>
        </div>

        {/* Premium Upgrade Button (Conditional) */}
        {isPremium && (
          <button className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-semibold py-2 px-4 rounded-lg text-sm transition duration-200">
            Upgrade to Premium
          </button>
        )}
      </div>
    );
  };

  return (
    <section className="min-h-screen bg-gray-50 pb-16">
      {/* --- Top Navigation/Header --- */}
      <nav className="bg-white border-b border-gray-200 p-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-blue-500 fill-blue-500" />
            <span className="text-xl font-bold text-gray-900">HealthPro</span>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
        </div>
      </nav>

      {/* --- Dashboard Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        {/* Welcome Block */}
        <div className="mb-8 md:mb-10">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-1">
            Welcome back, <span className="font-bold">{userName}!</span>
          </h1>
          <p className="text-base text-gray-600">
            Upgrade to Premium for personalized health reports
          </p>
        </div>

        {/* --- Feature Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <FeatureCard
            icon={Droplet}
            title="Water Quality"
            subtitle="Check by city"
            description="View water quality data for your city"
          />

          <FeatureCard
            icon={Cloud}
            title="Air Quality"
            subtitle="Real-time pollution"
            description="Monitor air pollution levels in your area"
          />

          <FeatureCard
            icon={FileText}
            title="Health Report"
            subtitle="Premium only"
            description="Upgrade to access personalized health reports"
            isPremium={true}
          />
        </div>

        {/* --- Premium Upgrade Banner --- */}
        <div className="p-8 rounded-lg bg-yellow-500 shadow-xl">
          <div className="flex items-center space-x-4">
            <Crown className="w-10 h-10 text-yellow-900 fill-yellow-900" />
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-yellow-900 mb-1">
                Upgrade to Premium
              </h2>
              <p className="text-lg text-yellow-800 font-medium mb-3">
                Get AI-powered personalized health reports for just **₹85!**
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-200">
                Get Premium Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HealthProDashboard;
