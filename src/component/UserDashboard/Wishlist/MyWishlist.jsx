import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SectionIntro from "../../Shared/SectionIntro";
import SingleProduct from "../../OurShop/Category/SingleProduct";
import Loading from "../../Loading/Loading";
import useWishlist from "../../../hooks/useWishlist";

const MyWishlist = () => {
  const [wishlist, , isLoading] = useWishlist();

  return (
    <div>
      <Helmet>
        <title>My Wishlist | User - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="My Favorites" subtitle="Saved Dishes" />

      {isLoading ? (
        <Loading fullScreen={false} text="Loading your favorites..." />
      ) : wishlist.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center max-w-2xl mx-auto mt-6 font-inter">
          <p className="text-gray-600 text-lg mb-4">
            You haven&apos;t saved any favorite dishes yet.
          </p>
          <Link
            to="/our-shop"
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
          >
            Browse Our Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center mt-8">
          {wishlist.map((item) => (
            <SingleProduct key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyWishlist;
