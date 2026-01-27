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
  const totalPrice = cartsItem.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="w-[95%] mx-auto mt-10 bg-white p-5 rounded">
      <Helmet>
        <title>Cart | User - Bistro Boss</title>
      </Helmet>
      <div className="font-main flex justify-between items-center text-center">
        <h2 className="text-3xl font-bold">Total Order: {cartsItem.length}</h2>
        <h2 className="text-3xl font-bold">Price:${totalPrice.toFixed(2)}</h2>
        {cartsItem.length > 0 ? (
          <Link to="/dashboard/payment">
            <button className="btn btn-ghost bg-[#D1A054] font-bold text-white text-xl">
              Pay
            </button>
          </Link>
        ) : (
          <button
            disabled
            className="btn btn-ghost bg-[#D1A054] font-bold text-white text-xl opacity-50 cursor-not-allowed"
          >
            Pay
          </button>
        )}
      </div>
      <div>
        <div className="max-h-[400px] overflow-y-auto mt-4 rounded border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white sticky top-0 z-10">
              <tr>
                <th>#</th>
                <th>Item Image</th>
                <th>Item Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartsItem.map((item, index) => (
                <tr key={item._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="mask mask-squircle h-10 w-10">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <button className="btn">+</button>
                    <span>0</span>
                    <button className="btn">-</button>
                  </td>
                  <td>
                    <button
                      onClick={() => handelDeleteItem(item)}
                      className="btn btn-ghost bg-red-600 text-white"
                    >
                      <RiDeleteBin6Line size={24} />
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
