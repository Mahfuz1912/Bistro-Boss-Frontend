// import React from "react";
// import useAuth from "../../../hooks/useAuth";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import { toast } from "react-toastify";
// import useCartItem from "../../../hooks/useCartItem";
// import { useNavigate, useLocation } from "react-router-dom";

import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useCartItem from "../../../hooks/useCartItem";
import { toast } from "react-toastify";

const SingleProduct = ({ item }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [, refetch] = useCartItem();
  const { image, name, price, recipe } = item || {};
  const navigate = useNavigate();
  const location = useLocation();

  const handelAddCart = (item) => {
    if (user && user.email) {
      const cartItem = {
        menuItemId: item._id,
        name,
        image,
        price,
        basePrice: price,
        email: user.email,
        quantity: 1,
      };
      axiosSecure
        .post("/carts", cartItem)
        .then((response) => {
          if (response.data.insertedId) {
            // সফলভাবে add হলে
            toast.success("Item added to cart successfully!");
            refetch(); // cart-এর ডেটা আবার লোড করার জন্য
          } else {
            // যদি insertedId null হয় (অর্থাৎ item আগে থেকেই থাকে)
            toast.info("Item is already in the cart.");
          }
        })
        .catch((error) => {
          // কোনো error হলে
          console.error("Error adding item to cart:", error);
          toast.error("Failed to add item to cart.");
        });
    } else {
      toast.warning("Please log in to add items to your cart.");
      navigate("/login", { state: { from: location } });
    }
  };
  return (
    <div>
      <div className="card bg-base-100 w-[320px] shadow-sm rounded-none flex flex-col">
        <figure className="h-[200px] overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </figure>
        <h1 className="absolute rounded-lg font-semibold bg-black text-white px-4 py-2 right-0 mt-4 mr-4">
          ${price}
        </h1>

        <div className="card-body flex-1 items-center text-center font-inter p-4">
          <h2 className="card-title font-semibold text-xl line-clamp-1">
            {name}
          </h2>
          <p className="text-sm line-clamp-3 flex-1">{recipe}</p>
          <div className="card-actions mt-auto">
            <button
              onClick={() => handelAddCart(item)}
              className="btn bg-[#E8E8E8] border-0 border-b-4 border-[#BB8506] text-[#BB8506] font-inter font-medium text-lg px-6 py-4 hover:bg-black hover:border-[#000000] transition-all duration-300 active:translate-y-0.5"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
