import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiSearch } from "react-icons/fi";
import SharedBanner from "../Shared/SharedBanner";
import MenuCategorySection from "./Component/MenuCategorySection";
import Loading from "../Loading/Loading";
import { useMenuData } from "../../hooks/useMenuData";

import mainImg from "../../assets/assets/menu/banner3.jpg";
import pizzaBg from "../../assets/assets/menu/pizza-bg.jpg";
import dessertBg from "../../assets/assets/menu/dessert-bg.jpeg";
import soupBg from "../../assets/assets/menu/soup-bg.jpg";
import saladBg from "../../assets/assets/menu/salad-bg.jpg";

const OurMenus = () => {
  const [allFood, loading] = useMenuData();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredFood = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = query
      ? allFood.filter(
          (item) =>
            item.name?.toLowerCase().includes(query) ||
            item.recipe?.toLowerCase().includes(query),
        )
      : allFood;

    if (sortOrder === "low-high") {
      list = [...list].sort(
        (a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0),
      );
    } else if (sortOrder === "high-low") {
      list = [...list].sort(
        (a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0),
      );
    }
    return list;
  }, [allFood, searchTerm, sortOrder]);

  const offeredData = filteredFood.filter((item) => item.category === "offered");
  const pizzaData = filteredFood.filter((item) => item.category === "pizza");
  const dessertData = filteredFood.filter((item) => item.category === "dessert");
  const soupData = filteredFood.filter((item) => item.category === "soup");
  const saladData = filteredFood.filter((item) => item.category === "salad");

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

      {/* Search & Sort Bar */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center font-inter">
        <div className="relative flex-1 max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search menu dishes..."
            className="input input-bordered w-full pl-10 bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
          />
        </div>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="select select-bordered bg-white w-full sm:w-52"
          aria-label="Sort menu by price"
        >
          <option value="default">Sort: Featured</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <Loading fullScreen={false} text="Loading our menu..." />
      ) : (
        <>
          <MenuCategorySection
            title="Today's Offer"
            subtitle="Don't miss"
            items={offeredData}
            shopCategory="offered"
            isIntroOnly
          />
          <MenuCategorySection
            title="Pizza"
            subtitle="Delicious wood-fired pizza options"
            bgImg={pizzaBg}
            items={pizzaData}
            shopCategory="pizza"
          />
          <MenuCategorySection
            title="Dessert"
            subtitle="Sweet and handcrafted dessert options"
            bgImg={dessertBg}
            items={dessertData}
            shopCategory="dessert"
          />
          <MenuCategorySection
            title="Soup"
            subtitle="Warm and comforting soup options"
            bgImg={soupBg}
            items={soupData}
            shopCategory="soup"
          />
          <MenuCategorySection
            title="Salad"
            subtitle="Fresh and healthy salad options"
            bgImg={saladBg}
            items={saladData}
            shopCategory="salad"
          />
        </>
      )}
    </div>
  );
};

export default OurMenus;
