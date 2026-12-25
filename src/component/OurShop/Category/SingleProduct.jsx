import React, { useState } from "react";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { toast } from "react-toastify";
import useCartItem from "../../../hooks/useCartItem";
import useWishlist from "../../../hooks/useWishlist";
import useAdmin from "../../../hooks/useAdmin";
import usePreferences from "../../../hooks/usePreferences";
import useBranch from "../../../hooks/useBranch";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import DishDetailsModal from "./DishDetailsModal";

const SingleProduct = ({ item }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [, refetch] = useCartItem();
  const [wishlist, refetchWishlist] = useWishlist();
  const [isAdmin] = useAdmin();
  const { t } = usePreferences();
  const { activeBranch } = useBranch();
  const { image, name, price, recipe } = item || {};
  const isBranchClosed = activeBranch?.isOpen === false;
  const isSoldOut =
    item?.available === false ||
    (activeBranch?._id &&
      Array.isArray(item?.outOfStockBranches) &&
      item.outOfStockBranches.includes(activeBranch._id));
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  const isWishlisted = wishlist.some(
    (w) => w.menuItemId === item?._id || w.menuItemId === item?.menuItemId,
  );

  const handelAddCart = async (targetItem, quantity = 1, replaceCart = false) => {
    if (isBranchClosed) {
      toast.warn(`${activeBranch?.name || "This branch"} is currently closed.`);
      return;
    }
    if (isSoldOut) {
      toast.warn(
        `This dish is currently sold out at ${
          activeBranch?.name || "this branch"
        }.`,
      );
      return;
    }
    if (isAdmin) {
      toast.info("Admin accounts cannot place orders.");
      return;
    }
    if (!user || !user.email) {
      navigate("/login");
      toast.error("Please log in to add items to the cart.");
      return;
    }
    try {
      const response = await axiosSecure.post("/carts", {
        menuItemId: targetItem._id || targetItem.menuItemId,
        quantity,
        branchId: activeBranch?._id || null,
        replaceCart,
      });
      if (response.data?.insertedId || response.data?.updated) {
        toast.success(
          response.data?.updated
            ? `Updated quantity in cart (${response.data.quantity})!`
            : `Added to cart (${activeBranch?.location || "Main Branch"})!`,
        );
        refetch();
      }
    } catch (error) {
      if (
        error.response?.status === 409 &&
        error.response?.data?.code === "BRANCH_MISMATCH"
      ) {
        const result = await Swal.fire({
          title: "Switch Branch?",
          text: error.response.data.message,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#D1A054",
          cancelButtonColor: "#6b7280",
          confirmButtonText: "Yes, clear & switch",
        });
        if (result.isConfirmed) {
          await handelAddCart(targetItem, quantity, true);
        }
        return;
      }
      console.error("Add to cart error:", error);
      toast.error(
        error.response?.data?.message || "Failed to add item to cart.",
      );
    }
  };

  const handleToggleWishlist = async (targetItem) => {
    if (isAdmin) {
      toast.info("Admin accounts cannot save favorites.");
      return;
    }
    if (!user || !user.email) {
      navigate("/login");
      toast.error("Please log in to save favorites.");
      return;
    }
    const id = targetItem._id || targetItem.menuItemId;
    try {
      if (isWishlisted) {
        await axiosSecure.delete(`/wishlist/${id}`);
        toast.info("Removed from favorites.");
      } else {
        await axiosSecure.post("/wishlist", { menuItemId: id });
        toast.success("Saved to favorites!");
      }
      refetchWishlist();
    } catch (error) {
      console.error("Wishlist toggle error:", error);
      toast.error("Failed to update favorites.");
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="card bg-base-100 w-full h-full shadow-sm rounded-none border border-gray-100 hover:shadow-md transition-shadow">
        <figure className="relative h-60 overflow-hidden cursor-pointer group">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onClick={() => setModalOpen(true)}
          />
          <span className="absolute rounded-md font-semibold bg-black/85 text-white px-3 py-1.5 top-3 right-3 text-sm">
            ${parseFloat(price || 0).toFixed(2)}
          </span>
          {isSoldOut && (
            <div className="absolute inset-0 bg-black/55 flex items-center justify-center pointer-events-none">
              <span className="badge badge-error badge-lg text-white font-bold uppercase tracking-wider">
                {t("soldOut")}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleWishlist(item);
            }}
            className="btn btn-circle btn-sm bg-white/90 hover:bg-white border-none absolute top-3 left-3 shadow"
            aria-label={
              isWishlisted ? "Remove from favorites" : "Save to favorites"
            }
          >
            {isWishlisted ? (
              <FaHeart className="text-red-500" size={15} />
            ) : (
              <FiHeart className="text-gray-700" size={15} />
            )}
          </button>
        </figure>

        <div className="card-body items-center text-center font-inter">
          <h2
            onClick={() => setModalOpen(true)}
            className="card-title font-semibold text-xl cursor-pointer hover:text-[#BB8506] transition-colors"
          >
            {name}
          </h2>
          <p className="text-gray-600 text-sm line-clamp-3">{recipe}</p>
          <div className="card-actions mt-2">
            <button
              disabled={isSoldOut || isBranchClosed}
              onClick={() => handelAddCart(item, 1)}
              className="btn bg-[#E8E8E8] border-0 border-b-4 border-[#BB8506] text-[#BB8506] font-inter font-medium text-base px-6 hover:bg-black hover:border-[#000000] transition-all duration-300 active:translate-y-0.5 uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isBranchClosed
                ? "Closed"
                : isSoldOut
                ? t("soldOut")
                : t("addToCart")}
            </button>
          </div>
        </div>
      </div>

      <DishDetailsModal
        item={item}
        isOpen={modalOpen}
        isSoldOut={isSoldOut}
        onClose={() => setModalOpen(false)}
        onAddToCart={handelAddCart}
        isWishlisted={isWishlisted}
        onToggleWishlist={handleToggleWishlist}
      />
    </div>
  );
};

export default SingleProduct;
