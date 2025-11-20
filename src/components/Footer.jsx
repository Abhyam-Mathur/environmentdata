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
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 md:py-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: Logo/Contact | Links | Social */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-700 pb-10 mb-8">
          {/* Column 1: Logo and Company Info (Spans 2 columns on mobile/tablet) */}
          <div className="col-span-2 md:col-span-2">
            {/* Logo Placeholder */}
            <Link
              to="/"
              className="text-2xl font-extrabold text-white uppercase tracking-wider mb-4 flex items-center"
            >
              <span className="text-red-500 mr-1 text-3xl">R</span>IG 360 MEDIA
            </Link>

            <p className="text-sm font-light mt-4 max-w-xs leading-relaxed">
              Editorial-based video production, virtual events, and AI-powered
              media intelligence. Honesty in every story.
            </p>

            {/* Address & Contact Info */}
            <div className="mt-6 text-sm space-y-1">
              <p>Sector A, Pocket A, 1022 Vasant Kunj, New Delhi - 110070</p>
              <p>
                Phone:{" "}
                <a href="tel:+919811045015" className="hover:text-red-500">
                  +91 98110 45015
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:rig360media@gmail.com"
                  className="hover:text-red-500"
                >
                  rig360media@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links (Core Pages) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/productions"
                  className="hover:text-red-500 transition-colors"
                >
                  Productions
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/media-intelligence"
                  className="hover:text-red-500 transition-colors"
                >
                  Media Intelligence
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="hover:text-red-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="hover:text-red-500 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-red-500 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-conditions"
                  className="hover:text-red-500 transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="hover:text-red-500 transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/journalism"
                  className="hover:text-red-500 transition-colors"
                >
                  Journalism Ethics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media (Spans 1 column) */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/rig360media"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-xl hover:text-red-500 transition-colors"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com/rig360media"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-xl hover:text-red-500 transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/rig360media/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-xl hover:text-red-500 transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/rig360-media-pvt-ltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-xl hover:text-red-500 transition-colors"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-left text-sm pt-4">
          &copy; {new Date().getFullYear()} RIG 360 Media Pvt. Ltd. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
