import React from "react";

const SharedBanner = ({ title, subtitle ,bgImg}) => {
  return (
    <div>
      <div
        className="hero min-h-[600px] left-0 object-cover mb-20"
        style={{
          backgroundImage: `url(${bgImg})`,
        }}
      >
        <div className="hero-content text-center bg-black/60 text-white">
          <div className="py-20 px-96 font-main">
            <h1 className="mb-5 text-5xl font-bold">{title}</h1>
            <p className="mb-5 text-lg">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharedBanner;
