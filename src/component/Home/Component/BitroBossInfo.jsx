import React from "react";

import img from "../../../assets/assets/home/chef-service.jpg";

const BitroBossInfo = () => {
  return (
    <div className="px-4 my-16">
      <div
        className="hero min-h-[380px] md:min-h-[480px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${img})`,
        }}
      >
        <div className="hero-content text-center w-full max-w-4xl px-4 py-10">
          <div className="bg-white/90 p-6 sm:p-10 md:p-14 text-black shadow-lg">
            <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold font-main uppercase">
              Nawab's Bistro
            </h2>
            <p className="font-inter text-sm sm:text-base text-gray-700 leading-relaxed max-w-2xl mx-auto">
              Crafted with passion and the finest seasonal ingredients, Bistro
              Boss brings together classic culinary techniques and bold modern
              flavors. Whether you are dining in with family or ordering online,
              every dish is prepared fresh to order.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BitroBossInfo;
