import React, { useState } from "react";
// Assuming you are using a library like 'lucide-react' for icons
import { ArrowLeft, Wind, Loader2 } from "lucide-react";

// Mock implementation for external dependencies
// In a real app, replace these with your actual imports (e.g., from shadcn/ui)
const Card = ({ children, className = "" }) => (
  <div className={`bg-white p-6 md:p-8 rounded-xl shadow-lg ${className}`}>
    {children}
  </div>
);
const Button = ({ children, onClick, disabled = false, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-200 flex justify-center items-center space-x-2 ${
      disabled ? "opacity-50 cursor-not-allowed" : ""
    } ${className}`}
  >
    {children}
  </button>
);
const toast = {
  success: (msg) => console.log("TOAST SUCCESS:", msg),
  error: (msg) => console.error("TOAST ERROR:", msg),
};
const useNavigate = () => (path) => console.log("NAVIGATE:", path);

// --- Constants from the original code (Interface removed) ---

// Define WHO_LIMITS outside the component to avoid re-creation
const WHO_LIMITS = {
  pm2_5: 15, // µg/m³
  pm10: 45, // µg/m³
  no2: 25, // µg/m³
  o3: 100, // µg/m³ - 8hr mean, using for comparison
  so2: 40, // µg/m³
};
// --------------------------------------------------------

/**
 * Renders the Air Pollution data retrieval page.
 */
function AirPollutionDataPage() {
  const navigate = useNavigate();
  // State variables are initialized without explicit types
  const [pollutionData, setPollutionData] = useState(null);
  const [loadingPollution, setLoadingPollution] = useState(false);

  // Helper function to get AQI color based on the original switch-case logic
  const getAqiColor = (aqi) => {
    switch (aqi) {
      case 1:
        return "text-green-600"; // Good
      case 2:
        return "text-yellow-600"; // Fair
      case 3:
        return "text-orange-600"; // Moderate
      case 4:
        return "text-red-600"; // Poor
      case 5:
        return "text-purple-600"; // Very Poor
      default:
        return "text-gray-500";
    }
  };

  // Mock function to simulate fetching pollution data
  const mockFetchPollutionData = (lat, lon) => {
    // Simulate a successful API response
    return {
      aqi: Math.floor(Math.random() * 5) + 1, // 1-5
      aqiLabel: ["Good", "Fair", "Moderate", "Poor", "Very Poor"][
        Math.floor(Math.random() * 5)
      ],
      description:
        "Mock data for current location. AQI indicates the air quality is suitable for outdoor activities.",
      components: {
        co: 450 + Math.random() * 50,
        no: 5 + Math.random() * 5,
        no2: 15 + Math.random() * 15,
        o3: 80 + Math.random() * 40,
        so2: 5 + Math.random() * 5,
        pm2_5: 10 + Math.random() * 20, // Example: can be above WHO limit (15)
        pm10: 30 + Math.random() * 30, // Example: can be above WHO limit (45)
        nh3: 5 + Math.random() * 10,
      },
    };
  };

  const getPollutionData = async () => {
    setLoadingPollution(true);
    setPollutionData(null); // Clear previous data
    try {
      if (!navigator.geolocation) {
        throw new Error("Geolocation is not supported by your browser.");
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          // In a real app, replace with actual Supabase/API call
          const data = mockFetchPollutionData(latitude, longitude);

          // The state update now relies on the inferred type from the mock data
          setPollutionData(data);
          toast.success(
            `Air quality fetched for Lat: ${latitude.toFixed(
              2
            )}, Lon: ${longitude.toFixed(2)}`
          );
          setLoadingPollution(false);
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast.error(
            "Could not get your location. Please enable location access."
          );
          setLoadingPollution(false);
        }
      );
    } catch (error) {
      console.error("Error fetching pollution data:", error);
      // Use standard JS error handling (checking for message property)
      toast.error(error.message || "Failed to fetch pollution data");
      setLoadingPollution(false);
    }
  };

  // Functionality from renderPollutantComparison in the original code
  const renderPollutantComparison = () => {
    if (!pollutionData) return null;
    return (
      <div className="space-y-2 mt-4">
        {Object.keys(WHO_LIMITS).map((key) => {
          // Use bracket notation since TS type-checking is gone
          const value = pollutionData.components[key];
          const limit = WHO_LIMITS[key];
          const isAboveLimit = value > limit;

          return (
            <div
              key={key}
              className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200 rounded-lg"
            >
              <div className="capitalize font-medium text-gray-700">
                {key.replace("_", ".")}
              </div>
              <div
                className={`font-bold ${
                  isAboveLimit ? "text-red-600" : "text-green-600"
                }`}
              >
                {value.toFixed(1)} µg/m³ (WHO: {limit})
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* --- Header/Navigation Bar --- */}

      {/* --- Main Content Area --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        {/* Data Retrieval Card */}
        <Card className="max-w-xl mx-auto">
          {/* Card Title Block */}
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-xl bg-green-100 mr-3 flex-shrink-0">
              <Wind className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Air Quality</h2>
              <p className="text-sm text-gray-500">
                Real-time pollution data based on your location
              </p>
            </div>
          </div>

          {/* Action Button */}
          <Button
            onClick={getPollutionData}
            disabled={loadingPollution}
            className="w-full mb-6"
          >
            {loadingPollution ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Fetching Data...
              </>
            ) : (
              "Get Current Air Quality"
            )}
          </Button>

          {/* Pollution Data Display */}
          {pollutionData && (
            <>
              {/* AQI Summary */}
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg shadow-inner">
                  <div className="text-sm font-medium text-gray-500 mb-1">
                    Air Quality Index
                  </div>
                  <div
                    className={`text-3xl font-extrabold ${getAqiColor(
                      pollutionData.aqi
                    )}`}
                  >
                    {pollutionData.aqiLabel} (AQI: {pollutionData.aqi})
                  </div>
                </div>

                <p className="text-sm text-gray-600">
                  {pollutionData.description}
                </p>

                {/* Pollutant Levels Grid */}
                <div className="space-y-2 mt-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Current Pollutant Concentrations ($\mu g/m^3$)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {Object.entries(pollutionData.components).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="p-3 bg-gray-100 border border-gray-200 rounded-lg text-center"
                        >
                          <div className="text-xs text-gray-500 mb-1">
                            {key.toUpperCase()}
                          </div>
                          <div className="text-xl font-bold text-gray-800">
                            {value.toFixed(1)}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* WHO Comparison */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  WHO Guideline Comparison
                </h3>
                {renderPollutantComparison()}
              </div>
            </>
          )}
        </Card>
      </main>
    </div>
  );
}

export default AirPollutionDataPage;
