import React from "react";
import { useMenuData } from "../../hooks/useMenuData";
import SectionIntro from "../Shared/SectionIntro";
import OfferedFoodCard from "./OfferdFoodCard";

const OfferedFood = () => {
  const [allFood] = useMenuData();
  const offeredFood = allFood.filter((item) => item.type === "offered");
  //   console.log(offeredFood);
  return (
    <div className="my-20 max-w-7xl mx-auto px-4 md:px-0">
      <SectionIntro title="Today's Offers" subtitle="Don't miss" />
      {offeredFood.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {offeredFood.map((foodItem) => (
            <OfferedFoodCard key={foodItem._id} item={foodItem} />
          ))}
        </div>
      ) : (
        <div className="px-4 md:px-0">
          <h2 className="text-3xl font-semibold text-center mt-10">
            No offered food items available at the moment.
          </h2>
        </div>
      )}
    </div>
  );
};

export default OfferedFood;
