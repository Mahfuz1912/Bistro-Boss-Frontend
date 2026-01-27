import React from "react";
import useCartItem from "../../../../hooks/useCartItem";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const TotalOrderTable = () => {
  const axioosSecure = useAxiosSecure();
  const [cartsItem, refetch] = useCartItem();

  const handelDeleteItem = (item) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be deleted ${item.name}!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axioosSecure
          .delete(`/carts/${item._id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              Swal.fire(
                "Deleted!",
                `${item.name} has been deleted.`,
                "success",
              );
              refetch();
            }
          })
          .catch(() => {
            Swal.fire("Error", "Failed to delete item", "error");
          });
      }
    });
  };

  const handleUpdateQuantity = (item, action) => {
    const currentQuantity = item.quantity || 1;
    const basePrice = item.basePrice || item.price / currentQuantity;
    let newQuantity;

    if (action === "increase") {
      newQuantity = currentQuantity + 1;
    } else if (action === "decrease") {
      if (currentQuantity <= 1) return;
      newQuantity = currentQuantity - 1;
    }

    axioosSecure
      .patch(`/carts/${item._id}`, {
        quantity: newQuantity,
        basePrice: basePrice,
      })
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          refetch();
        }
      })
      .catch(() => {
        Swal.fire("Error", "Failed to update quantity", "error");
      });
  };
  const totalPrice = cartsItem.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="w-[95%] mx-auto mt-10 bg-white p-5 rounded">
      <Helmet>
        <title>Cart | User - Bistro Boss</title>
      </Helmet>
      <div className="font-main flex flex-col sm:flex-row justify-between items-center text-center gap-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
          Total Order: {cartsItem.length}
        </h2>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
          Price: ${totalPrice.toFixed(2)}
        </h2>
        {cartsItem.length > 0 ? (
          <Link to="/dashboard/payment">
            <button className="btn btn-ghost bg-[#D1A054] font-bold text-white text-lg md:text-xl">
              Pay
            </button>
          </Link>
        ) : (
          <button
            disabled
            className="btn btn-ghost bg-[#D1A054] font-bold text-white text-lg md:text-xl opacity-50 cursor-not-allowed"
          >
            Pay
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <div className="max-h-[500px] overflow-y-auto mt-4 rounded border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white sticky top-0 z-10">
              <tr>
                <th className="p-2 sm:p-3">#</th>
                <th className="p-2 sm:p-3">Item Image</th>
                <th className="p-2 sm:p-3">Item Name</th>
                <th className="p-2 sm:p-3">Base Price</th>
                <th className="p-2 sm:p-3">Price</th>
                <th className="p-2 sm:p-3">Quantity</th>
                <th className="p-2 sm:p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {cartsItem.map((item, index) => (
                <tr key={item._id}>
                  <th className="p-2 sm:p-3">{index + 1}</th>
                  <td className="p-2 sm:p-3">
                    <div className="mask mask-squircle h-10 w-10">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-2 sm:p-3">{item.name}</td>
                  <td className="p-2 sm:p-3">
                    $
                    {(
                      item.basePrice || item.price / (item.quantity || 1)
                    ).toFixed(2)}
                  </td>
                  <td className="p-2 sm:p-3">${item.price.toFixed(2)}</td>
                  <td className="p-2 sm:p-3">
                    <div className="flex items-center">
                      <button
                        onClick={() => handleUpdateQuantity(item, "decrease")}
                        disabled={(item.quantity || 1) <= 1}
                        className="btn btn-xs sm:btn-sm bg-[#D1A054] text-white disabled:opacity-50"
                      >
                        -
                      </button>
                      <span className="mx-2 font-semibold">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item, "increase")}
                        className="btn btn-xs sm:btn-sm bg-[#D1A054] text-white"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-2 sm:p-3">
                    <button
                      onClick={() => handelDeleteItem(item)}
                      className="btn btn-ghost bg-red-600 text-white"
                    >
                      <RiDeleteBin6Line />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TotalOrderTable;
