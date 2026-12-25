import React from "react";
import { Link } from "react-router-dom";
import SectionIntro from "../../../Shared/SectionIntro";
import featuredImg from "../../../../assets/assets/home/featured.jpg";

const PrallaxBg = () => {
  return (
    <div className="my-20">
      <div
        className="hero min-h-[550px] w-full bg-fixed bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${featuredImg})`,
        }}
      >
        <div className="hero-overlay bg-black/65"></div>

        <section className="relative z-10 max-w-6xl mx-auto px-6 py-16">
          <SectionIntro
            title="From Our Menu"
            subtitle="Check it out"
            className="text-white"
            dividerClassName="border-white/30"
          />

          <div className="flex flex-col md:flex-row justify-center items-center text-white mt-8 gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <img
                className="w-full rounded-sm shadow-2xl object-cover max-h-[360px]"
                src={featuredImg}
                alt="Featured dish at Bistro Boss Restaurant"
                loading="lazy"
              />
            </div>

            <div className="w-full md:w-1/2 text-left font-inter">
              <p className="text-[#D1A054] font-semibold tracking-wider uppercase text-sm mb-2">
                Chef&apos;s Seasonal Feature
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-main">
                Where Can I Get Some?
              </h3>
              <p className="text-base text-gray-200 leading-relaxed mb-6">
                Experience our signature dishes prepared daily with locally
                sourced produce, aromatic herbs, and handcrafted sauces. Pair your
                meal with a refreshing beverage from our curated drinks list for
                an unforgettable dining experience.
              </p>

              <Link
                to="/our-menu"
                className="btn btn-ghost border-0 border-b-4 border-white text-white font-medium text-lg px-8 hover:bg-[#BB8506] hover:border-[#BB8506] transition-all duration-300 uppercase"
              >
                Read More
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrallaxBg;
