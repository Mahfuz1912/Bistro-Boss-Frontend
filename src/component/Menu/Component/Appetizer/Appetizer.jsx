import React from "react";

import saladBg from "../../../../assets/assets/menu/salad-bg.jpg";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";
import SharedBanner from "../../../Shared/SharedBanner";
import { Link } from "react-router-dom";
const Appetizer = ({ appetizerData }) => {
  return (
    <div className="mb-20">
      <SharedBanner
        title={"Appetizer"}
        subtitle={"Fresh and healthy appetizer options"}
        bgImg={saladBg}
      />

      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {appetizerData.map((item) => (
          <SingleMenu key={item._id} item={item} />
        ))}
      </div>
      <Link to={`/our-shop/appetizer`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default Appetizer;