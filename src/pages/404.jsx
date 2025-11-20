// File: src/pages/NotFoundPage.jsx
import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center text-center py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-8xl md:text-9xl font-extrabold text-red-600 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 max-w-lg mx-auto mb-8">
          The page you're looking for doesn't exist or an unexpected error
          occurred.
        </p>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
