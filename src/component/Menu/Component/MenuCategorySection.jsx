import React from "react";
import { Link } from "react-router-dom";
import SharedBanner from "../../Shared/SharedBanner";
import SectionIntro from "../../Shared/SectionIntro";
import SingleMenu from "../../Home/Component/OurMenu/SingleMenu";

const MenuCategorySection = ({
  title,
  subtitle,
  bgImg,
  items = [],
  shopCategory,
  isIntroOnly = false,
}) => {
  return (
    <section className="my-16">
      {isIntroOnly ? (
        <SectionIntro title={title} subtitle={subtitle} />
      ) : (
        <SharedBanner title={title} subtitle={subtitle} bgImg={bgImg} />
      )}

      <div className="px-4 lg:px-8 max-w-7xl mx-auto">
        {items.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No items currently listed under {title}.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((item) => (
              <SingleMenu key={item._id} item={item} />
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            to={`/our-shop/${shopCategory}`}
            className="btn btn-outline font-inter font-medium uppercase rounded-lg text-base sm:text-lg border-0 border-b-4 border-gray-800 hover:bg-gray-900 hover:text-white px-8"
          >
            Order Your Favourite Food
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuCategorySection;
