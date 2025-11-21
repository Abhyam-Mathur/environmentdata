import React from "react";
// Assuming you have access to React Router's Link component
import { Link } from "react-router-dom";
// Assuming you use react-icons for social media icons (e.g., FaFacebook, FaInstagram)
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  // Use a bright, trustworthy color like Blue or Green for a safety-focused site
  const accentColor = "blue-500";

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 md:py-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: Logo/Contact | Links | Social */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-700 pb-10 mb-8">
          {/* Column 1: Logo and Organization Mission */}
          <div className="col-span-2 md:col-span-2">
            {/* Logo Placeholder */}
            <Link
              to="/"
              className="text-2xl font-extrabold text-white uppercase tracking-wider mb-4 flex items-center"
            >
              <span className={`text-${accentColor} mr-1 text-3xl`}>C</span>
              HILDSAFE ENVIRON
            </Link>

            <p className="text-sm font-light mt-4 max-w-xs leading-relaxed">
              Committed to creating a safer digital and physical environment for
              children and families. Learn. Protect. Act.
            </p>

            {/* Address & Contact Info (Helpline/Office) */}
            <div className="mt-6 text-sm space-y-1">
              <p>
                Global Headquarters: 123 Safety Way, Suite 100, City, Country,
                90210
              </p>
              <p>
                24/7 Helpline:{" "}
                <a
                  href="tel:+1800555SAFE"
                  className={`hover:text-${accentColor}`}
                >
                  +1 (800) 555-SAFE
                </a>
              </p>
              <p>
                Email Support:{" "}
                <a
                  href="mailto:support@childsafeenviron.org"
                  className={`hover:text-${accentColor}`}
                >
                  support@childsafeenviron.org
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Safety & Support Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Safety & Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/report-issue"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Report an Issue ⚠️
                </Link>
              </li>
              <li>
                <Link
                  to="/help-resources"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Help Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/safeguarding-policy"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Safeguarding Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/get-involved"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Get Involved / Donate
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Governance Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Trust & Governance
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-use"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/mission-values"
                  className={`hover:text-${accentColor} transition-colors`}
                >
                  Our Mission & Values
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media (Spans 1 column) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Connect With Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/childsafeenviron" // Placeholder
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={`text-xl hover:text-${accentColor} transition-colors`}
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com/childsafeenviron" // Placeholder
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className={`text-xl hover:text-${accentColor} transition-colors`}
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/childsafeenviron/" // Placeholder
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`text-xl hover:text-${accentColor} transition-colors`}
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/childsafeenviron" // Placeholder
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`text-xl hover:text-${accentColor} transition-colors`}
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-left text-sm pt-4">
          &copy; {new Date().getFullYear()} ChildSafe Environ. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
