import React from "react";
import SharedBanner from "../Shared/SharedBanner";
import mainImg from "../../assets/assets/menu/banner3.jpg";
import TodayOffers from "./Component/ToDaysOffer/TodayOffers";
import Pizza from "./Component/Pizza/Pizza";
import Desart from "./Component/Desart/Desart";
import Salad from "./Component/Salad/Salad";
import Soup from "./Component/Soup/Soup";
import { Helmet } from "react-helmet-async";
import { useMenuData } from "../../hooks/useMenuData";
import MainFood from "./Component/MainFood/MainFood";
import Appetizer from "./Component/Appetizer/Appetizer";
import Sandwich from "./Component/Sandwich/Sandwich";
import Pasta from "./Component/Pasta/Pasta";
import Breakfast from "./Component/Breakfast/Breakfast";

const OurMenus = () => {
  const [allFood] = useMenuData();

  // console.log(allFood);
  const pizzaData = allFood.filter((item) => item.category === "pizza");
  const desartData = allFood.filter((item) => item.category === "dessert");
  const saladData = allFood.filter((item) => item.category === "salad");
  const soupData = allFood.filter((item) => item.category === "soup");
  const offeredData = allFood.filter((item) => item.type === "offered");
  const mainData = allFood.filter((item) => item.category === "main");
  const appetizerData = allFood.filter((item) => item.category === "appetizer");
  const sandwichData = allFood.filter((item) => item.category === "sandwich");
  const pastaData = allFood.filter((item) => item.category === "pasta");
  const breakfastData = allFood.filter((item) => item.category === "breakfast");

  return (
    <div>
      <Helmet>
        <title>Menu | Bistro Boss Restaurant</title>
      </Helmet>
      <SharedBanner
        title="Our Menu"
        subtitle="Explore our delicious menu options"
        bgImg={mainImg}
      />
      <TodayOffers offeredData={offeredData} />
      <Breakfast breakfastData={breakfastData} />
      <MainFood mainData={mainData} />

      <Appetizer appetizerData={appetizerData} />
      <Pizza pizzaData={pizzaData} />
      <Sandwich sandwichData={sandwichData} />
      <Pasta pastaData={pastaData} />

      {/* <Desart desartBg={desartBg} /> */}

      <Desart desartData={desartData} />

      {/* <Soup soupBg={soupBg} />   */}

      <Soup soupData={soupData} />
      {/* <Salad saladBg={saladBg} /> */}

      <Salad saladData={saladData} />
    </div>
  );
};

export default OurMenus;
