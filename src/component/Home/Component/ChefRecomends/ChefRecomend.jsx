import React from "react";
import SectionIntro from "../../../Shared/SectionIntro";
import SingleRecomendCard from "./SingleRecomendCard";
import { useMenuData } from "../../../../hooks/useMenuData";

const ChefRecomend = () => {
    const [allFood] = useMenuData();
    const chefRecomendItems = allFood.filter((item) => item.type === "chefrecomend");
  return (
    <div>
      <SectionIntro subtitle={"Should Try"} title={"CHEF RECOMMENDS"} />

      <div className="grid grid-cols-3 gap-2.5 my-10">
        {
          chefRecomendItems.map((item) => (
            <SingleRecomendCard key={item._id} item={item} />
          ))
        }
      </div>
    </div>
  );
};

export default ChefRecomend;
