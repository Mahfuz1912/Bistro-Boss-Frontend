import React from "react";

import img from "../../../assets/assets/home/chef-service.jpg";

const BitroBossInfo = () => {
  return (
    <div>
      <div
        className="hero min-h-[500px] object-cover mb-20"
        style={{
          backgroundImage: `url(${img})`,
        }}
      >
        <div className="hero-content text-neutral-content text-center">
          <div className="m-24 bg-white bg-opacity-75 p-12 text-black">
            <h1 className="mb-5 text-5xl font-bold font-main">Bistro Boss</h1>
            <p className="mb-5 font-main">
              Welcome to Bistro Boss, where culinary excellence meets warm
              hospitality. Our passionate chefs craft each dish with the finest
              ingredients, blending traditional flavors with modern creativity.
              Whether you're here for a cozy dinner or a special celebration, we
              promise an unforgettable dining experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BitroBossInfo;
