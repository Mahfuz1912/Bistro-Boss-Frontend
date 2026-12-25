import React, { useState } from "react";
import useCartItem from "../../../../hooks/useCartItem";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiMinus, FiPlus } from "react-icons/fi";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../Loading/Loading";

const TotalOrderTable = () => {
  const axiosSecure = useAxiosSecure();
  const [cartsItem, refetch, isLoading] = useCartItem();
  const [updatingId, setUpdatingId] = useState(null);

  const handleQuantityChange = async (item, delta) => {
    const currentQty = Math.max(1, parseInt(item.quantity, 10) || 1);
    const newQty = currentQty + delta;
    if (newQty < 1 || newQty > 20) return;
    setUpdatingId(item._id);
    try {
      await axiosSecure.patch(`/carts/${item._id}`, { quantity: newQty });
      await refetch();
    } catch (error) {
      console.error("Update quantity error:", error);
      toast.error("Failed to update quantity.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handelDeleteItem = (item) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Remove ${item.name} from your cart?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/carts/${item._id}`)
          .then((res) => {
            if (res.data?.deletedCount > 0) {
              Swal.fire("Deleted!", `${item.name} has been removed.`, "success");
              refetch();
            }
          })
          .catch((err) => {
            console.error(err);
            toast.error("Failed to remove item from cart.");
          });
      }
    });
  };

  const totalCount = cartsItem.reduce(
    (sum, item) => sum + (parseInt(item.quantity, 10) || 1),
    0,
  );
  const subtotal = cartsItem.reduce(
    (sum, item) =>
      sum + parseFloat(item.price || 0) * (parseInt(item.quantity, 10) || 1),
    0,
  );
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 1000 ? 0 : 60;

  if (isLoading) {
    return <Loading fullScreen={false} text="Loading your cart..." />;
  }

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 bg-white p-4 sm:p-6 rounded-xl shadow">
      <Helmet>
        <title>Cart | User - Nawab's Bistro</title>
      </Helmet>

      <div className="font-main flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold">
          Total Items: {totalCount}
        </h2>
        <div className="text-center sm:text-right font-inter">
          <p className="text-xl sm:text-2xl font-bold text-[#BB8506] font-main">
            Subtotal: ৳{subtotal.toFixed(2)}
          </p>
          {subtotal > 0 && (
            <p className="text-xs text-gray-500">
              {deliveryFee === 0
                ? "Free delivery unlocked!"
                : `Delivery: ৳${deliveryFee.toFixed(2)} (Free over ৳1,000)`}
            </p>
          )}
        </div>
        {cartsItem.length > 0 ? (
          <Link
            to="/dashboard/payment"
            className="btn bg-[#D1A054] hover:bg-[#BB8506] font-bold text-white border-none px-8"
          >
            Proceed to Pay
          </Link>
        ) : (
          <button
            disabled
            className="btn bg-[#D1A054] font-bold text-white border-none px-8 opacity-50 cursor-not-allowed"
          >
            Pay
          </button>
        )}
      </div>

      {cartsItem.length === 0 ? (
        <div className="text-center py-12 font-inter">
          <p className="text-gray-500 text-lg mb-4">Your cart is empty.</p>
          <Link
            to="/our-shop"
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
          >
            Explore Our Shop
          </Link>
        </div>
      ) : (
        <div className="max-h-[480px] overflow-x-auto overflow-y-auto rounded-lg border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white sticky top-0 z-10 uppercase">
              <tr>
                <th>#</th>
                <th>Item Image</th>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Line Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartsItem.map((item, index) => {
                const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
                const lineTotal = parseFloat(item.price || 0) * qty;
                return (
                  <tr key={item._id}>
                    <th>{index + 1}</th>
                    <td>
                      <div className="mask mask-squircle h-10 w-10">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                    </td>
                    <td className="font-medium">
                      <p>{item.name}</p>
                      <p className="text-xs text-gray-500">
                        ৳{parseFloat(item.price || 0).toFixed(2)} each
                      </p>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={qty <= 1 || updatingId === item._id}
                          onClick={() => handleQuantityChange(item, -1)}
                          className="btn btn-circle btn-xs btn-outline border-gray-300"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus />
                        </button>
                        <span className="font-semibold w-6 text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={qty >= 20 || updatingId === item._id}
                          onClick={() => handleQuantityChange(item, 1)}
                          className="btn btn-circle btn-xs btn-outline border-gray-300"
                          aria-label="Increase quantity"
                        >
                          <FiPlus />
                        </button>
                      </div>
                    </td>
                    <td className="font-semibold text-[#BB8506]">
                      ৳{lineTotal.toFixed(2)}
                    </td>
                    <td>
                      <button
                        onClick={() => handelDeleteItem(item)}
                        className="btn btn-sm btn-ghost bg-red-600 hover:bg-red-700 text-white"
                        aria-label={`Remove ${item.name}`}
                      >
                        <RiDeleteBin6Line size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TotalOrderTable;
