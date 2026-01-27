import React from "react";
import SectionIntro from "../../../Shared/SectionIntro";

const PrallaxBg = () => {
  return (
    <div className="my-20">
      <div
        className="hero min-h-screen w-full bg-fixed"
        style={{
          backgroundImage:
            "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
        }}
      >
        <div className="hero-overlay"></div>

        <section className="relative z-10">
          <SectionIntro
            title="From Our Menu"
            subtitle="Delicious dishes curated by our chefs"
            className="text-white"
            dividerClassName="hidden"
          />

          <div className="flex justify-center items-center text-white mt-6 p-20 gap-6 rounded-lg">
            <div className="w-1/2">
              <img
                className="w-full rounded-lg"
                src="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
                alt="Delicious Dish"
              />
            </div>

            <div className="w-1/2 text-left font-inter text-2xl">
              <h1>Featured Special</h1>
              <h3 className="font-bold mt-2">Dine With Us</h3>
              <p className="mt-3">
                Experience our chef's signature creations, prepared with locally
                sourced ingredients and crafted with passion. Each dish tells a
                story of flavor, tradition, and culinary artistry. Join us for
                an unforgettable dining experience that delights all your
                senses.
              </p>

              <button className="btn btn-ghost border-0 border-b-4 border-white text-white font-medium text-xl px-8 py-5 mt-4 hover:bg-[#BB8506] transition-all duration-300">
                Read More
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrallaxBg;
