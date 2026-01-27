import React, { useState } from "react";
import SectionIntro from "../../../Shared/SectionIntro";
import SingleRecomendCard from "./SingleRecomendCard";
import { useMenuData } from "../../../../hooks/useMenuData";

const ChefRecomend = () => {
  const [allFood] = useMenuData();
  const [showAll, setShowAll] = useState(false);
  const chefRecomendItems = allFood.filter(
    (item) => item.type === "chefrecomend",
  );

  // Show only 3 items initially, show all when showAll is true
  const displayedItems = showAll
    ? chefRecomendItems
    : chefRecomendItems.slice(0, 3);

  return (
    <div className="py-20 px-10 sm:px-4 md:px-6 lg:px-8">
      <SectionIntro subtitle={"Should Try"} title={"CHEF RECOMMENDS"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-10 ">
        {displayedItems.map((item) => (
          <SingleRecomendCard key={item._id} item={item} />
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {chefRecomendItems.length > 3 && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 text-amber-600 font-semibold rounded-full hover:bg-black transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2 border-b-4 border-amber-700 hover:border-amber-800"
          >
            {showAll ? (
              <>
                Show Less
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </>
            ) : (
              <>
                Show More ({chefRecomendItems.length - 3} more)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ChefRecomend;
