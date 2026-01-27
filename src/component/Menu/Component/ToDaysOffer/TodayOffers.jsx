import React from "react";
import SectionIntro from "../../../Shared/SectionIntro";
import SingleMenu from "../../../Home/Component/OurMenu/SingleMenu";
import { Link } from "react-router-dom";

const TodayOffers = ({ offeredData }) => {
  // console.log(offeredData);
  return (
    <div className="my-20">
      <SectionIntro subtitle="Don't miss" title="Today's Offer" />
      <div className="px-4 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {offeredData.map((item) => (
          <SingleMenu key={item._id} item={item} />
        ))}
      </div>
      <Link to={`/offers`}>
        <button className="btn btn-outline font-inter font-medium uppercase rounded-lg text-xl border-0 border-b-4 mt-4 mx-auto block bg-[rgba(255,255,255,1)]">
          ORDER YOUR FAVOURITE FOOD
        </button>
      </Link>
    </div>
  );
};

export default TodayOffers;
