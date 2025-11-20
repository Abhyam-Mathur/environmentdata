import React from "react";
import { Link } from "react-router-dom"; // Necessary for Quick Links

// Placeholder components (assumed to be imported into the main App.jsx)
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

const TermsConditions = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      {/* Navbar (assumed to be rendered outside this component in the main layout) */}
      {/* <Navbar /> */}

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto p-6 pt-[120px] text-base leading-relaxed text-gray-800">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-6 text-red-600 font-serif">
          Terms & Conditions
        </h1>
        <p className="text-sm uppercase tracking-widest text-gray-600 mb-6">
          Last Updated: October 2025
        </p>

        <p className="mb-4">
          Welcome to <strong>RIG360 Media</strong> (“Company,” “we,” “our,” or
          “us”). These Terms and Conditions (“Terms”) govern your use of our
          website{" "}
          <a
            href="https://www.rig360media.com"
            className="text-red-600 underline hover:text-red-400"
          >
            www.rig360media.com
          </a>
          (“Site”) and any services, content, or materials made available by us
          (collectively, the “Services”). By accessing or using our Site and
          Services, you agree to be bound by these Terms. If you do not agree,
          please discontinue use immediately.
        </p>

        {/* 1. Use of Our Services */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          1. Use of Our Services
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>You must be at least 18 years old to use our Services.</li>
          <li>
            You agree to use our Site and Services only for lawful purposes and
            in compliance with all applicable laws and regulations.
          </li>
          <li>
            You agree not to misuse, copy, distribute, or modify the Site
            content without prior written consent from RIG360 Media.
          </li>
        </ul>

        {/* 2. Intellectual Property Rights */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          2. Intellectual Property Rights
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            All content on this Site, including but not limited to images,
            videos, designs, logos, trademarks, and written material, is the
            intellectual property of RIG360 Media or our licensors.
          </li>
          <li>
            You are granted a limited, non-transferable, and non-exclusive
            license to access and use the Site for personal and business
            purposes directly related to the Services we provide.
          </li>
          <li>
            Any unauthorized reproduction, redistribution, or commercial
            exploitation of our content is strictly prohibited.
          </li>
        </ul>

        {/* 3. Client Engagement & Deliverables */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          3. Client Engagement & Deliverables
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            All services, deliverables, timelines, and fees are defined in
            individual contracts, proposals, or project agreements with each
            client.
          </li>
          <li>
            Creative work produced by RIG360 Media remains our property until
            full payment has been received, at which point ownership may be
            transferred as per the project agreement.
          </li>
          <li>
            We reserve the right to showcase completed projects in our
            portfolio, case studies, or marketing materials unless otherwise
            agreed in writing.
          </li>
        </ul>

        {/* 4. Payments & Refunds */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          4. Payments & Refunds
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            Payment terms will be outlined in individual contracts or invoices.
          </li>
          <li>All agreed fees must be paid within the specified timeline.</li>
          <li>
            Refunds, if applicable, will be handled on a case-by-case basis as
            per the terms in the client’s project agreement.
          </li>
        </ul>

        {/* 5. Third-Party Services */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          5. Third-Party Services
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            Our Services may involve third-party platforms, software, or
            technologies (e.g., AR/VR platforms, payment providers, etc.).
          </li>
          <li>
            We are not responsible for the performance, content, or policies of
            these third parties.
          </li>
        </ul>

        {/* 6. Limitation of Liability */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          6. Limitation of Liability
        </h2>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            While we strive to deliver high-quality creative services, we do not
            warrant that the Site or Services will be error-free, uninterrupted,
            or always available.
          </li>
          <li>
            RIG360 Media will not be liable for any direct, indirect,
            incidental, or consequential damages arising from the use of our
            Site or Services.
          </li>
        </ul>

        {/* 7. Privacy */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          7. Privacy
        </h2>
        <p className="mb-4">
          Your use of our Site is also governed by our{" "}
          <Link
            to="/privacy-policy"
            className="text-red-600 underline hover:text-red-400"
          >
            Privacy Policy
          </Link>
          , which explains how we collect, use, and protect your data.
        </p>

        {/* 8. Termination */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          8. Termination
        </h2>
        <p className="mb-4">
          We reserve the right to suspend, restrict, or terminate your access to
          the Site and Services if you violate these Terms.
        </p>

        {/* 9. Changes to Terms */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          9. Changes to Terms
        </h2>
        <p className="mb-4">
          RIG360 Media may update these Terms from time to time. Changes will be
          effective upon posting on the Site with a new “Last Updated” date.
        </p>

        {/* 10. Governing Law */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          10. Governing Law
        </h2>
        <p className="mb-4">
          These Terms shall be governed by and construed under the laws of
          India, and any disputes shall be subject to the exclusive jurisdiction
          of the courts of New Delhi.
        </p>

        {/* 11. Contact Us */}
        <h2 className="text-xl font-semibold mt-8 mb-3 text-red-500">
          11. Contact Us
        </h2>
        <p className="mb-2">
          If you have any questions about these Terms, please contact us at:
        </p>
        <p className="mb-2">Company: RIG360 Media</p>
        <p className="mb-2">
          Email:{" "}
          <a
            href="mailto:rig360media@gmail.com"
            className="text-red-600 underline hover:text-red-400"
          >
            rig360media@gmail.com
          </a>
        </p>
        <p className="mb-2">Phone: +91 98110 45016</p>
        <p className="mb-2">
          Address: Sector A, Pocket A, 1022, Vasant Kunj, New Delhi
        </p>

        {/* Quick Links */}
        <div className="mt-8 border-t border-gray-300 pt-6 text-sm text-center">
          <Link to="/privacy-policy" className="text-red-600 underline mx-2">
            Privacy Policy
          </Link>
          |
          <Link to="/refund-policy" className="text-red-600 underline mx-2">
            Refund Policy
          </Link>
          |
          <Link to="/terms-conditions" className="text-red-600 underline mx-2">
            Terms & Conditions
          </Link>
        </div>

        <p className="mt-4 text-xs text-gray-500 text-center">
          &copy; {new Date().getFullYear()} RIG 360 Media Pvt. Ltd. All Rights
          Reserved.
        </p>
      </main>

      {/* Footer (assumed to be rendered outside this component in the main layout) */}
      {/* <Footer /> */}
    </div>
  );
};

export default TermsConditions;
