import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReactLenis } from "lenis/react";

import HomePage from "./pages/HomePage.jsx";

// --- New Page Imports ---

import DashboardPage from "./pages/DashboardPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";

import WaterQualityPage from "./pages/WaterQualityPage.jsx";
import AirQualityPage from "./pages/AirQualityPage.jsx";
import UpgradePremiumPage from "./pages/UpgradePremiumPage.jsx";
import SignupPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

// -------------------------

import NotFoundPage from "./pages/404.jsx";
import RefundPolicy from "./pages/RefundPolicy.jsx";
import TermsConditions from "./pages/TermsConditions.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <ReactLenis root>
          <Navbar />
          {/* Note: The dashboard pages use a light background, so changing bg-black to bg-gray-50 for consistency */}
          <main className="min-h-screen bg-gray-50">
            <Routes>
              {/* Public Pages */}
              <Route path="/" element={<HomePage />} />
              {/* --- Core Navigation Pages (Matching Navbar Links) --- */}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/contact-us" element={<ContactUsPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/login" element={<LoginPage />} />
              {/* --- HealthPro Feature Pages --- */}
              <Route path="/water-quality" element={<WaterQualityPage />} />
              <Route path="/air-quality" element={<AirQualityPage />} />
              <Route path="/upgrade-premium" element={<UpgradePremiumPage />} />
              {/* ----------------------------------------------------- */}
              {/* Legal & Info Pages */}
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/terms-conditions" element={<TermsConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              {/* 404 Page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />

          {/* ✅ Global toast notifications */}
        </ReactLenis>
      </BrowserRouter>
    </>
  );
}

export default App;
