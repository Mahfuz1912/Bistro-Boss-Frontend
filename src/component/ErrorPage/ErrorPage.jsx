import React from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, NavLink } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#151515] flex items-center justify-center p-6">
      <Helmet>
        <title>Page Not Found | Bistro Boss Restaurant</title>
      </Helmet>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#D1A054]/30">
        <div className="p-8 sm:p-12 text-center font-inter">
          <div className="mb-6">
            <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-50 text-[#D1A054]">
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </span>
          </div>

          <h1 className="text-7xl sm:text-8xl font-bold text-[#151515] font-main mb-2">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 font-main">
            Page Not Found
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-md mx-auto">
            Sorry, the page you are looking for doesn&apos;t exist or may have
            been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-[#D1A054] text-white rounded-lg font-semibold hover:bg-[#BB8506] transition duration-300"
            >
              Go Home
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
            >
              Go Back
            </button>
          </div>

          <p className="text-sm text-gray-500">
            Need help?{" "}
            <NavLink to="/contact" className="text-[#BB8506] hover:underline font-medium">
              Contact Us
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
