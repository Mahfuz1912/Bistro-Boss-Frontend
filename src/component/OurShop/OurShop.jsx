import React from "react";
import SharedBanner from "../Shared/SharedBanner";
import shopBg from "../../assets/assets/shop/banner2.jpg";
import Category from "./Category/Category";
import { Helmet } from "react-helmet-async";

const OurShop = () => {
  return (
    <div>
      <Helmet>
        <title>Shop | Bistro Boss Restaurant</title>
      </Helmet>
      <SharedBanner
        title="Our Shop"
        subtitle="Discover our exclusive products.....!"
        bgImg={shopBg}
      />

      <Category />
    </div>
  );
};

export default OurShop;
