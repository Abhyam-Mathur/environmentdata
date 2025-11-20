import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      {/* Meta SEO (Note: This must be implemented outside the component or with react-helmet) */}
      {/* <title>Privacy Policy | RIG 360 Media</title> */}
      {/* <meta name="description" content="Learn how RIG 360 Media collects, uses, and protects client data related to video production, virtual events, and media intelligence services." /> */}

      {/* Main Content */}
      <main className="grow max-w-4xl mx-auto p-6 pt-[120px] text-base leading-relaxed text-black">
        <h1 className="text-4xl font-bold mb-6 text-red-500 font-serif">
          Privacy Policy
        </h1>
        <p className="text-sm uppercase tracking-widest text-black mb-6">
          Last Updated: October 2025
        </p>

        <p className="mb-4">
          This Privacy Policy explains how{" "}
          <strong>RIG 360 Media Pvt. Ltd.</strong> (“we”, “our”, or “us”)
          collects, uses, and protects your information when you interact with
          our services, including video production, virtual events, and media
          intelligence platforms.
        </p>

        <p className="mb-4">
          RIG 360 Media is a{" "}
          <strong>video production and intelligence company</strong> based in
          New Delhi, India. By using our services or website, you agree to the
          collection and use of information in accordance with this policy.
        </p>

        {/* Information We Collect */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Information We Collect
        </h2>
        <p className="mb-4">
          When you engage with our media intelligence tools or browse our
          website, we automatically collect <strong>Technical Data</strong> such
          as your browser type, IP address, device type, and interaction
          metrics.
        </p>
        <p className="mb-4">
          When you request a quote, subscribe to a service (like the Health
          Report Generator), or enter into a contract, we collect{" "}
          <strong>Client Data</strong> including your name, company details,
          billing/service address, payment information, phone number, and email
          address.
        </p>

        {/* How We Use Information */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          How We Use Your Information
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            To <strong>deliver contracted services</strong> (e.g., video
            production, AI analysis, virtual events).
          </li>
          <li>
            To <strong>process payments</strong> and fulfill legal/contractual
            obligations.
          </li>
          <li>
            To <strong>communicate</strong> with you regarding projects,
            reports, or inquiries.
          </li>
          <li>
            To <strong>enhance and optimize</strong> the performance and user
            experience of our intelligence platforms.
          </li>
          <li>
            To send strategic and <strong>promotional updates</strong> about our
            services (with your consent).
          </li>
        </ul>

        {/* Data Security */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Data Security
        </h2>
        <p className="mb-4">
          We implement robust{" "}
          <strong>industry-standard security measures</strong>, including SSL
          encryption and access controls, to protect your personal and client
          data. However, data transmission over the internet is not 100% secure.
        </p>

        {/* Information Sharing */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Information Sharing
        </h2>
        <p className="mb-4">
          We do not sell or rent your personal data to third parties. We only
          share information with <strong>trusted partners</strong> (e.g.,
          specialized cloud services, secure payment processors, and analytics
          providers) strictly necessary to{" "}
          <strong>
            operate our services and fulfill contractual agreements
          </strong>
          . These partners are obligated to protect your data.
        </p>
        <p className="mb-4">
          We may also disclose information when required by law or to protect
          our rights, property, or safety.
        </p>

        {/* Your Rights */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Your Rights
        </h2>
        <p className="mb-4">
          Depending on your location, you have the right to{" "}
          <strong>access, update, or request deletion</strong> of your personal
          data. You may object to the processing of your data or withdraw
          consent for promotional communications at any time by contacting us.
        </p>

        {/* Policy Updates */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Updates to This Policy
        </h2>
        <p className="mb-4">
          This Privacy Policy may be updated periodically to reflect changes in
          our practices, legal requirements, or regulatory framework. The latest
          version will always be posted here.
        </p>

        {/* Contact Information */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-400">
          Contact Information
        </h2>
        <p className="mb-2">
          For any questions or requests regarding this Privacy Policy, please
          reach out to our Data Protection Officer:
        </p>
        <p className="mb-2">
          Email:{" "}
          <a
            href="mailto:rig360media@gmail.com"
            className="text-red-500 underline hover:text-red-400"
          >
            rig360media@gmail.com
          </a>
        </p>
        <p className="mb-2">Phone: +91 98110 45015</p>
        <p className="mb-2">Company: RIG 360 Media Pvt. Ltd.</p>
        <p className="mb-2">
          Address: Sector A, Pocket A, 1022 Vasant Kunj, New Delhi - 110070,
          India
        </p>

        {/* Quick Links */}
        <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-center">
          <Link to="/privacy-policy" className="text-red-500 underline mx-2">
            Privacy Policy
          </Link>
          |
          <Link to="/refund-policy" className="text-red-500 underline mx-2">
            Refund Policy
          </Link>
          |
          <Link to="/terms-conditions" className="text-red-500 underline mx-2">
            Terms & Conditions
          </Link>
        </div>

        <p className="mt-4 text-xs text-gray-500 text-center">
          &copy; {new Date().getFullYear()} RIG 360 Media Pvt. Ltd. All Rights
          Reserved.
        </p>
      </main>

      {/* Footer (Not included in this component, but the main app structure should include it) */}
    </div>
  );
};

export default PrivacyPolicy;
