import React from "react";

const SharedBanner = ({ title, subtitle, bgImg }) => {
  return (
    <div
      className="hero min-h-[380px] md:min-h-[520px] bg-cover bg-center mb-14 md:mb-20"
      style={{
        backgroundImage: `url(${bgImg})`,
      }}
    >
      <div className="hero-content text-center bg-black/60 text-white w-full max-w-4xl mx-4 rounded-sm">
        <div className="py-12 md:py-20 px-6 sm:px-14 md:px-24 font-main">
          <h1 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide">
            {title}
          </h1>
          <p className="text-base md:text-lg opacity-90">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default SharedBanner;
