import React, { useState, useEffect, useMemo } from "react";
import SingleProduct from "./SingleProduct";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useMenuData } from "../../../hooks/useMenuData";
import { useParams } from "react-router-dom";

const Category = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [allFood] = useMenuData();
  const { category } = useParams();

  const categories = ["salad", "pizza", "soup", "dessert", "drinks", "sandwich", "pasta", "breakfast", "main", "appetizer"];

  useEffect(() => {
    const initialIndex = categories.indexOf(category);
    if (initialIndex !== -1) {
      setTabIndex(initialIndex);
    }
  }, [category]);

  // Memoize filtered data
  const filteredData = useMemo(
    () => ({
      salad: allFood.filter((item) => item.category === "salad"),
      pizza: allFood.filter((item) => item.category === "pizza"),
      soup: allFood.filter((item) => item.category === "soup"),
      dessert: allFood.filter((item) => item.category === "dessert"),
      drinks: allFood.filter((item) => item.category === "drinks"),
      sandwich: allFood.filter((item) => item.category === "sandwich"),
      pasta: allFood.filter((item) => item.category === "pasta"),
      breakfast: allFood.filter((item) => item.category === "breakfast"),
      main: allFood.filter((item) => item.category === "main"),
      appetizer: allFood.filter((item) => item.category === "appetizer"),
    }),
    [allFood],
  );
  const tabConfig = [
    { key: "breakfast", label: "Breakfast", icon: "🍳" },
    { key: "appetizer", label: "Appetizer", icon: "🍤" },
    { key: "main", label: "Main Food", icon: "🍽️" },
    { key: "salad", label: "Salad", icon: "🥗" },
    { key: "pizza", label: "Pizza", icon: "🍕" },
    { key: "soup", label: "Soup", icon: "🍲" },
    { key: "dessert", label: "Dessert", icon: "🍰" },
    { key: "drinks", label: "Drinks", icon: "🍹" },
    { key: "sandwich", label: "Sandwich", icon: "🥪" },
    { key: "pasta", label: "Pasta", icon: "🍝" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
        {/* Custom Tab List */}
        <TabList className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 border-b-0">
          {tabConfig.map((tab, index) => (
            <Tab
              key={tab.key}
              className={`
                cursor-pointer px-4 md:px-8 py-3 md:py-4 rounded-t-xl font-semibold text-sm md:text-lg uppercase tracking-wide
                transition-all duration-300 outline-none border-b-4
                ${
                  tabIndex === index
                    ? "bg-linear-to-r from-amber-500 to-orange-500 text-white border-amber-600 shadow-lg shadow-amber-500/30 scale-105"
                    : "bg-gray-100 text-gray-600 border-transparent hover:bg-amber-50 hover:text-amber-600 hover:border-amber-300"
                }
              `}
            >
              <span className="hidden md:inline mr-2">{tab.icon}</span>
              {tab.label}
            </Tab>
          ))}
        </TabList>

        {/* Tab Panels */}
        {tabConfig.map((tab) => (
          <TabPanel key={tab.key}>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 justify-items-center py-8">
              {filteredData[tab.key].length > 0 ? (
                filteredData[tab.key].map((item) => (
                  <SingleProduct key={item._id} item={item} />
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <p className="text-2xl text-gray-400">No items available</p>
                </div>
              )}
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

export default Category;
