import React from "react";
import desartBg from "../../../../assets/assets/menu/dessert-bg.jpeg";
import SharedBanner from "../../../Shared/SharedBanner";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";
import { Link } from "react-router-dom";
const Desart = ({ desartData }) => {
  return (
    <div>
      <SharedBanner
        title={"Dessert"}
        subtitle={"Delicious dessert options"}
        bgImg={desartBg}
      />

      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {desartData.map((item) => (
          <SingleMenu key={item._id} item={item} />
        ))}
      </div>
      <Link to={`/our-shop/dessert`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default Desart;
