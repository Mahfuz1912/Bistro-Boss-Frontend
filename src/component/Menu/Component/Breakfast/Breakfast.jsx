import React from "react";
import { Link } from "react-router-dom";
import SharedBanner from "../../../Shared/SharedBanner";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";

const Breakfast = ({ breakfastData }) => {
  return (
    <div className="mb-20">
      <SharedBanner
        title={"Breakfast"}
        subtitle={"Fresh and healthy breakfast options"}
        // bgImg={breakfastBg}
      />

      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {breakfastData.map((item) => (
          <SingleMenu key={item._id} item={item} />
        ))}
      </div>
      <Link to={`/our-shop/breakfast`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default Breakfast;
