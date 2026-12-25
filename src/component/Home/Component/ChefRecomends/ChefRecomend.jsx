import React from "react";
import SectionIntro from "../../../Shared/SectionIntro";
import SingleProduct from "../../../OurShop/Category/SingleProduct";
import { useMenuData } from "../../../../hooks/useMenuData";
import Loading from "../../../Loading/Loading";

const ChefRecomend = () => {
  const [allFood, loading] = useMenuData();
  const recommendedItems = allFood
    .filter((item) => item.category === "offered" || item.category === "salad")
    .slice(0, 3);

  return (
    <div className="px-4 my-20">
      <SectionIntro subtitle="Should Try" title="CHEF RECOMMENDS" />

      {loading ? (
        <Loading fullScreen={false} text="Loading recommendations..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center my-10">
          {recommendedItems.map((item) => (
            <SingleProduct key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ChefRecomend;
