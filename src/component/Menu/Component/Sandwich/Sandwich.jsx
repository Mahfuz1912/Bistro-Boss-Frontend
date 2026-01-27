import React from "react";

import saladBg from "../../../../assets/assets/menu/salad-bg.jpg";
import { Link } from "react-router-dom";
import SharedBanner from "../../../Shared/SharedBanner";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";
const Sandwich = ({ sandwichData }) => {
  return (
    <div className="mb-20">
      <SharedBanner
        title={"Sandwich"}
        subtitle={"Fresh and healthy sandwich options"}
        bgImg={saladBg}
      />

      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {sandwichData.map((item) => (
          <SingleMenu key={item._id} item={item} />
        ))}
      </div>
      <Link to={`/our-shop/sandwich`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default Sandwich;
