import React from "react";

/**
 * Reusable loading spinner component
 * @param {Object} props - Component props
 * @param {string} [props.size="lg"] - Size of the spinner (sm, md, lg, xl)
 * @param {string} [props.text="Loading..."] - Text to display below spinner
 * @param {boolean} [props.fullScreen=true] - Whether to display full screen
 */
const Loading = ({ size = "lg", text = "Loading...", fullScreen = true }) => {
  const sizeClasses = {
    sm: "loading-sm",
    md: "loading-md",
    lg: "loading-lg",
    xl: "loading-xl w-16",
  };

  const containerClasses = fullScreen
    ? "min-h-screen flex items-center justify-center bg-linear-to-br from-amber-50 to-orange-50"
    : "flex items-center justify-center p-8";

  return (
    <div className={containerClasses}>
      <div className="text-center">
        <span
          className={`loading loading-spinner ${
            sizeClasses[size] || sizeClasses.lg
          } text-[#D1A054]`}
        ></span>
        {text && (
          <p className="mt-4 text-lg font-semibold text-gray-700 font-inter">
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;
