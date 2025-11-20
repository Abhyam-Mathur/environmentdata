import React from "react";
// Assuming you are using a library like 'lucide-react' for icons
import { ArrowLeft, Droplet } from "lucide-react";

/**
 * Renders the Water Quality City Selection page.
 */
function WaterQualitySelection() {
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
              Water Quality
            </h1>
          </div>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        {/* Selection Card */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg max-w-lg mx-auto md:mx-0">
          {/* Card Header/Title */}
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-xl bg-blue-50 mr-3">
              <Droplet className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Select Your City
              </h2>
              <p className="text-sm text-gray-500">See water quality metrics</p>
            </div>
          </div>

          {/* City Input Form */}
          <form>
            <label
              htmlFor="city-search"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              City
            </label>
            <input
              id="city-search"
              name="city-search"
              type="text"
              placeholder="Search your city"
              className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-inner"
              // Add state management here if needed (e.g., value, onChange)
            />
          </form>
        </div>
      </main>
    </div>
  );
}

export default WaterQualitySelection;
