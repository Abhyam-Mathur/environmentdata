import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const RefundPolicy = () => {
  const companyInfo = {
    name: "Felutan",
    legalName: "MEIHI TECH PRIVATE LIMITED",
    email: "support@felutan.com",
    phone: "+91 8882569639",
    address:
      "Building 293, Road Westend Marg, Saidulajab, South Delhi, New Delhi - 110030, India",
    website: "https://felutan.com",
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Meta Tags for SEO */}
      {/* <Helmet> */}
      <title>Return & Refund Policy | {companyInfo.name}</title>
      <meta
        name="description"
        content={`${companyInfo.name}'s official return and refund policy. Learn about eligibility, process, and contact details for returns or exchanges.`}
      />
      {/* </Helmet> */}

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <motion.main
        className="grow max-w-4xl mx-auto p-6 pt-[120px] text-sm leading-relaxed text-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold mb-4">Return & Refund Policy</h1>

        <p className="mb-4">
          At <strong>{companyInfo.name}</strong>, your satisfaction is our top
          priority. We take great care in crafting and delivering each jewelry
          piece, and we want you to love your purchase. However, if you are not
          completely satisfied, we’re here to help.
        </p>

        <p className="mb-4">
          This Return & Refund Policy applies to all purchases made through our
          website{" "}
          <a
            href={companyInfo.website}
            className="text-blue-600 underline"
            target="_blank"
            rel="noreferrer"
          >
            {companyInfo.website}
          </a>
          . Please read it carefully to understand your rights and obligations
          when returning an item.
        </p>

        {/* Eligibility for Returns */}
        <h2 className="text-lg font-semibold mt-6 mb-2">
          Eligibility for Returns
        </h2>
        <p className="mb-4">
          Returns are accepted within <strong>7 days</strong> of delivery for
          most items, provided they meet the following conditions:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>
            The item must be unused, unworn, and in its original condition.
          </li>
          <li>
            All tags, certificates, and original packaging must be intact.
          </li>
          <li>
            Items must be returned with the purchase receipt or proof of order.
          </li>
        </ul>

        <p className="mb-4">
          Once we receive and inspect your returned item, we will notify you
          about the approval or rejection of your refund.
        </p>

        {/* Non-returnable Items */}
        <h2 className="text-lg font-semibold mt-6 mb-2">
          Non-returnable or Non-refundable Items
        </h2>
        <p className="mb-4">
          For hygiene and customization reasons, the following items are not
          eligible for return or refund:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Customized or engraved jewelry pieces.</li>
          <li>Earrings and body jewelry (due to hygiene concerns).</li>
          <li>Gift cards or promotional items.</li>
          <li>Items marked as “Final Sale”.</li>
        </ul>

        {/* Refund Process */}
        <h2 className="text-lg font-semibold mt-6 mb-2">Refund Process</h2>
        <p className="mb-4">
          Once your return is approved, we will process your refund within{" "}
          <strong>7–10 business days</strong>. The refund will be credited back
          to your original method of payment. Please note that processing times
          may vary depending on your bank or payment provider.
        </p>
        <p className="mb-4">
          Shipping charges, gift wrapping costs, or COD fees (if applicable) are
          non-refundable.
        </p>

        {/* Returning Goods */}
        <h2 className="text-lg font-semibold mt-6 mb-2">Returning Goods</h2>
        <p className="mb-4">
          To return your product, please ship it to the following address:
          <br />
          <strong>
            {companyInfo.name} ({companyInfo.legalName}) <br />
            {companyInfo.address}
          </strong>
        </p>
        <p className="mb-4">
          You are responsible for the cost and risk of returning the goods to
          us. We recommend using a trusted courier service with shipment
          tracking and insurance, as we cannot be held responsible for items
          lost or damaged during transit.
        </p>

        {/* Exchange Policy */}
        <h2 className="text-lg font-semibold mt-6 mb-2">Exchange Policy</h2>
        <p className="mb-4">
          We currently offer exchanges only for defective or damaged products.
          If you receive a damaged item, please contact us within{" "}
          <strong>48 hours</strong> of delivery with a clear photo and order
          details.
        </p>

        {/* Gifts */}
        <h2 className="text-lg font-semibold mt-6 mb-2">Gifts</h2>
        <p className="mb-4">
          If the item was marked as a gift when purchased and shipped directly
          to you, you’ll receive a gift credit for the value of your return once
          the returned item is received. If the item wasn’t marked as a gift,
          the refund will be issued to the original purchaser.
        </p>

        {/* Contact Us */}
        <h2 className="text-lg font-semibold mt-6 mb-2">Contact Us</h2>
        <p className="mb-2">
          If you have any questions or concerns regarding our return or refund
          policy, please contact us:
        </p>
        <p className="mb-2">
          Email:{" "}
          <a
            href={`mailto:${companyInfo.email}`}
            className="text-blue-600 underline"
          >
            {companyInfo.email}
          </a>
        </p>
        <p className="mb-2">Phone: {companyInfo.phone}</p>
        <p className="mb-2">Company: {companyInfo.name}</p>
        <p className="mb-2">Address: {companyInfo.address}</p>

        {/* Helpful Links */}
        <p className="mt-6">
          <a href="/privacy-policy" className="text-blue-600 underline mr-2">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="/refund-policy" className="text-blue-600 underline mx-2">
            Refund Policy
          </a>{" "}
          |{" "}
          <a href="/terms-conditions" className="text-blue-600 underline ml-2">
            Terms & Conditions
          </a>
        </p>

        <p className="text-sm mt-4">
          Need help? Visit our{" "}
          <a href="/contact" className="text-blue-600 underline">
            Contact Page
          </a>
          .
        </p>

        <p className="mt-4 text-xs text-gray-500 text-center">
          &copy; {new Date().getFullYear()} {companyInfo.name}. All Rights
          Reserved.
        </p>
      </motion.main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RefundPolicy;
