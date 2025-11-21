import React, { useState, useEffect } from "react";
// Assuming you are using a library like 'lucide-react' for icons
import { ArrowLeft, Droplet } from "lucide-react";

// --- Mock/Placeholder Dependencies for pure JSX environment ---
// 1. Mock Data: This replaces the external import 'waterData.json'
const mockWaterData = {
  cities: [
    {
      name: "New Delhi",
      state: "Delhi",
      waterQuality: {
        rating: "Poor (C)",
        description:
          "High levels of Total Dissolved Solids (TDS) and moderate hardness indicate non-potability without filtration.",
        ph: 7.2,
        tds: 550, // ppm
        hardness: 250, // mg/L
        chlorine: 0.5, // mg/L
      },
    },
    {
      name: "Mumbai",
      state: "Maharashtra",
      waterQuality: {
        rating: "Good (A)",
        description:
          "The water quality is generally good, meeting most standard health parameters.",
        ph: 7.0,
        tds: 180,
        hardness: 100,
        chlorine: 0.3,
      },
    },
    {
      name: "Chennai",
      state: "Tamil Nadu",
      waterQuality: {
        rating: "Fair (B)",
        description:
          "Acceptable for drinking, though pH is slightly high. Regular monitoring is advised.",
        ph: 8.0,
        tds: 300,
        hardness: 150,
        chlorine: 0.4,
      },
    },
  ],
};

const useNavigate = () => (path) => console.log("NAVIGATE:", path);
const Card = ({ children, className = "" }) => (
  <div className={`bg-white p-6 md:p-8 rounded-xl shadow-lg ${className}`}>
    {children}
  </div>
);
const Button = ({ children, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-full hover:bg-gray-100 transition ${className}`}
  >
    {children}
  </button>
);
// ----------------------------------------------------------------

/**
 * Renders the Water Quality City Selection page with data display.
 */
function WaterQualitySelection() {
  const navigate = useNavigate();
  // State is defined without TypeScript annotations
  const [selectedCity, setSelectedCity] = useState("");
  const [waterQuality, setWaterQuality] = useState(null);

  /**
   * Handles the city selection and updates the water quality data.
   * @param {string} city - The name of the selected city.
   */
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    const cityData = mockWaterData.cities.find((c) => c.name === city);
    // Use optional chaining style check for safety in JS
    setWaterQuality(cityData ? cityData.waterQuality : null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* --- Header/Navigation Bar --- */}

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        {/* Selection Card */}
        <Card className="max-w-lg mx-auto">
          {/* Card Header/Title */}
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-xl bg-blue-100 mr-3">
              <Droplet className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Water Quality Metrics
              </h2>
              <p className="text-sm text-gray-500">
                Select your city to view local data
              </p>
            </div>
          </div>

          {/* City Selection Input (converted from text input to select dropdown) */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="city"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                City
              </label>
              <select
                id="city"
                className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm"
                value={selectedCity}
                onChange={(e) => handleCitySelect(e.target.value)}
              >
                <option value="">-- Select a city --</option>
                {mockWaterData.cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}, {city.state}
                  </option>
                ))}
              </select>
            </div>

            {/* Water Quality Display (Logic copied and styled from EnvironmentalData) */}
            {waterQuality && (
              <div className="mt-6 space-y-4 pt-4 border-t border-gray-100">
                {/* Overall Rating */}
                <div className="p-4 bg-blue-50 rounded-lg shadow-inner">
                  <div className="text-sm font-medium text-gray-500 mb-1">
                    Overall Rating
                  </div>
                  <div
                    className={`text-3xl font-bold ${
                      waterQuality.rating.includes("Poor")
                        ? "text-red-600"
                        : "text-blue-600"
                    }`}
                  >
                    {waterQuality.rating}
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  {waterQuality.description}
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">pH Level</div>
                    <div className="text-xl font-semibold text-gray-800">
                      {waterQuality.ph}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">TDS (ppm)</div>
                    <div className="text-xl font-semibold text-gray-800">
                      {waterQuality.tds}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">
                      Hardness (mg/L)
                    </div>
                    <div className="text-xl font-semibold text-gray-800">
                      {waterQuality.hardness}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">
                      Chlorine (mg/L)
                    </div>
                    <div className="text-xl font-semibold text-gray-800">
                      {waterQuality.chlorine}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!selectedCity && (
              <div className="p-4 text-center text-gray-500 bg-gray-100 rounded-lg">
                Please select a city to view its latest water quality report.
              </div>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}

export default WaterQualitySelection;
