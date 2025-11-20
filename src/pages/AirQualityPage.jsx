import React from "react";
// Assuming you are using a library like 'lucide-react' for icons
import { ArrowLeft, Wind } from "lucide-react";

/**
 * Renders the Air Pollution data retrieval page.
 */
function AirPollutionDataPage() {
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
              Air Pollution
            </h1>
          </div>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        {/* Data Retrieval Card */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg max-w-sm mx-auto">
          {/* Card Title Block */}
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-xl bg-green-50 mr-3">
              <Wind className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Air Quality
              </h2>
              <p className="text-sm text-gray-500">Real-time pollution data</p>
            </div>
          </div>

          {/* Action Button */}
          <button
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-200"
            onClick={() => console.log("Fetching pollution data...")} // Replace with actual data fetching logic
          >
            Get Pollution Data
          </button>
        </div>
      </main>
    </div>
  );
}

export default AirPollutionDataPage;
