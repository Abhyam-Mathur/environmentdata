import React from "react";
// Assuming you are using a library like 'lucide-react' for icons
import { ArrowLeft, Crown, Check } from "lucide-react";

/**
 * Renders the Premium Membership Upgrade page.
 */
function PremiumUpgradePage() {
  const benefits = [
    "Personalized AI health reports",
    "Detailed diet recommendations",
    "Custom exercise plans",
    "Lifestyle improvement tips",
    "Preventive care suggestions",
    "Priority support",
    "Monthly health tracking",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* --- Header/Navigation Bar --- */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            {/* Back Arrow Icon */}
            <button
              className="text-gray-700 hover:text-gray-900 transition duration-150 mr-3"
              aria-label="Go back"
              onClick={() => console.log("Navigate back")} // Replace with actual navigation logic
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            {/* Page Title */}
            <h1 className="text-xl font-semibold text-gray-900">
              Upgrade to Premium
            </h1>
          </div>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 flex justify-center">
        {/* Premium Card */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-sm text-center">
          {/* Crown Icon */}
          <div className="mx-auto mb-4 w-16 h-16 p-3 rounded-full bg-yellow-100 flex items-center justify-center">
            <Crown className="w-8 h-8 text-yellow-500 fill-yellow-400" />
          </div>

          {/* Title and Subtitle */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Premium Membership
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Unlock personalized health insights powered by AI
          </p>

          {/* Price Block */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <p className="text-3xl font-extrabold text-blue-600">₹85</p>
            <p className="text-sm text-gray-700 mt-1">One-time payment</p>
            <p className="text-sm text-gray-500">Access for 1 month</p>
          </div>

          {/* Benefits List */}
          <div className="text-left mb-8">
            <h3 className="text-base font-semibold text-gray-900 mb-3">
              What you'll get:
            </h3>
            <ul className="space-y-3">
              {benefits.map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span className="ml-3 text-sm text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Button */}
          <button
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-3 px-4 rounded-lg shadow-md transition duration-200"
            onClick={() => console.log("Initiating subscription process...")} // Replace with actual payment logic
          >
            Subscribe Now
          </button>

          {/* Footer Security Note */}
          <p className="text-xs text-gray-500 mt-3">
            Secure payment powered by AirPay
          </p>
        </div>
      </main>
    </div>
  );
}

export default PremiumUpgradePage;
