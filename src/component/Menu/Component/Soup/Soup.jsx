import React from "react";
import soupBg from "../../../../assets/assets/menu/soup-bg.jpg";
import SharedBanner from "../../../Shared/SharedBanner";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";
import { Link } from "react-router-dom";
const Soup = ({soupData}) => {
  return (
    <div className="my-20">
      <SharedBanner
        title={"Soup"}
        subtitle={"Warm and comforting soup options"}
        bgImg={soupBg}
      />

      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
       
        {
          soupData.map((item) => (
            <SingleMenu key={item._id} item={item} />
          ))
        }
      </div>

      <Link to={`/our-shop/soup`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default Soup;
