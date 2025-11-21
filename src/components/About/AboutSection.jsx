import React from "react";
import { useNavigate } from "react-router-dom";
// Assuming you are using a library like 'lucide-react' for icons
import {
  Heart,
  Droplet,
  Cloud,
  FileText,
  Crown,
  Activity,
  SunMedium,
} from "lucide-react";

// --- Data for a small health snapshot (Simulated) ---
const healthSnapshot = {
  heartRate: 72,
  stepsToday: 5120,
  sleepScore: 8.1,
};

// --- Helper component for the Feature Cards (PASTED MODIFIED VERSION HERE) ---
const FeatureCard = ({
  icon: Icon,
  title,
  subtitle,
  description,
  isPremium = false,
  onClick,
  themeClasses = {}, // New prop for custom styling
}) => {
  const navigate = useNavigate(); // Base styling for the card

  const baseClasses =
    "p-6 rounded-2xl shadow-lg h-full transition duration-300 flex flex-col justify-between"; // Conditional styling for Premium vs. Standard (using default values if not provided)

  const cardClasses = isPremium
    ? `${baseClasses} bg-yellow-50 border-2 border-yellow-300 hover:shadow-xl`
    : `${baseClasses} ${
        themeClasses.card || "bg-white border border-gray-100"
      } hover:shadow-xl`; // Clickable/Interactive styling

  const clickableClasses =
    onClick && !isPremium
      ? "cursor-pointer transform hover:-translate-y-1"
      : ""; // Color classes for standard vs. custom themes

  const titleColor = isPremium
    ? "text-yellow-700"
    : themeClasses.title || "text-gray-900";
  const subtitleColor = isPremium
    ? "text-yellow-500"
    : themeClasses.subtitle || "text-indigo-400"; // Icon styling using a subtle gradient or solid background

  const iconBg = isPremium
    ? "bg-yellow-200"
    : themeClasses.iconBg || "bg-indigo-50";
  const iconColor = isPremium
    ? "text-yellow-600"
    : themeClasses.iconColor || "text-indigo-600"; // Determine the click handler for the card

  const handleClick = isPremium
    ? (e) => {
        e.stopPropagation();
        navigate("/upgrade-premium");
      }
    : onClick;

  return (
    <div className={`${cardClasses} ${clickableClasses}`} onClick={handleClick}>
      <div>
        {/* Icon and Title */}
        <div className="flex items-start mb-4">
          <div className={`p-3 rounded-xl ${iconBg} mr-4`}>
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>

          <div>
            <h3 className={`text-xl font-bold ${titleColor}`}>{title}</h3>

            <p className={`text-sm font-medium ${subtitleColor}`}>{subtitle}</p>
          </div>
        </div>
        {/* Description */}
        <p className="text-sm text-gray-600 mt-2">{description}</p>
      </div>
      {/* Premium Upgrade Button (Conditional) */}
      {isPremium && (
        <button
          className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-4 rounded-xl text-sm transition duration-200 shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/upgrade-premium");
          }}
        >
          <div className="flex items-center justify-center">
            <Crown className="w-4 h-4 mr-2 fill-current" />
            Upgrade to Premium
          </div>
        </button>
      )}
    </div>
  );
};

/**
 * Renders the main HealthPro User Dashboard View with modern UI.
 */
function DashboardPage() {
  const navigate = useNavigate();
  const userName = "Akshat Negi";

  const renderHealthStat = (Icon, value, unit, label, color) => (
    <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm">
      <div className={`p-3 rounded-full ${color}-100`}>
        <Icon className={`w-6 h-6 ${color}-600`} />
      </div>

      <div>
        <p className="text-xl font-bold text-gray-900">
          {value}
          <span className="text-sm font-normal ml-1">{unit}</span>
        </p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  ); // --- NEW Theme objects for Water and Air Quality ---

  const waterTheme = {
    card: "bg-blue-50 border border-blue-200",
    iconBg: "bg-blue-200",
    iconColor: "text-blue-600",
    title: "text-blue-800",
    subtitle: "text-blue-500",
  };

  const airTheme = {
    card: "bg-sky-50 border border-sky-200",
    iconBg: "bg-sky-200",
    iconColor: "text-sky-600",
    title: "text-sky-800",
    subtitle: "text-sky-500",
  }; // --------------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Welcome Block & Greeting */}
      <div className="mb-8 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1">
          Hello, <span className="text-indigo-600">{userName}!</span>
          👋
        </h1>

        <p className="text-lg text-gray-600">
          Your personalized Health Snapshot and environment monitors for today.
        </p>
      </div>
      --- {/* Health Snapshot Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Health Snapshot
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {renderHealthStat(
            Heart,
            healthSnapshot.heartRate,
            "bpm",
            "Resting Heart Rate",
            "red"
          )}

          {renderHealthStat(
            Activity,
            healthSnapshot.stepsToday.toLocaleString(),
            "steps",
            "Activity Today",
            "green"
          )}

          {renderHealthStat(
            SunMedium,
            healthSnapshot.sleepScore,
            "/10",
            "Avg. Sleep Score",
            "purple"
          )}
        </div>
      </div>
      --- {/* Feature Cards Grid */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Environmental & Health Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={Droplet}
            title="Water Quality 💧"
            subtitle="Check by city"
            description={
              <>
                Current status: **Good (TDS: 150ppm)**. View up-to-date water
                quality data for your specified location.
              </>
            }
            onClick={() => navigate("/water-quality")}
            themeClasses={waterTheme} // Applied new theme
          />

          <FeatureCard
            icon={Cloud}
            title="Air Quality Index 💨"
            subtitle="Real-time pollution"
            description={
              <>
                Current AQI: **45 (Good)**. Monitor real-time Air Quality Index
                (AQI) and pollution levels in your area.
              </>
            }
            onClick={() => navigate("/air-quality")}
            themeClasses={airTheme} // Applied new theme
          />

          <FeatureCard
            icon={FileText}
            title="Personalized Health Report"
            subtitle="Premium only feature"
            description="Unlock AI-powered analysis of your biometrics and tailored lifestyle advice."
            isPremium={true}
          />
        </div>
      </div>
      ---
      {/* Premium Upgrade Banner (More prominent, gradient background) */}
      <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-indigo-700 to-blue-600 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center space-x-5">
            <Crown className="w-12 h-12 text-yellow-300 fill-yellow-300" />

            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                Unlock HealthPro Premium
              </h2>

              <p className="text-lg text-indigo-100 font-medium">
                Get unlimited reports and priority support for just ₹85/month!
              </p>
            </div>
          </div>

          <button
            className="w-full md:w-auto flex-shrink-0 bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-bold py-3 px-8 rounded-xl shadow-lg transition duration-200 transform hover:scale-[1.02]"
            onClick={() => navigate("/upgrade-premium")}
          >
            Go Premium Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
