import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { Helmet } from "react-helmet-async";

import { RiDeleteBin6Line, RiEdit2Fill } from "react-icons/ri";
import Swal from "sweetalert2";

import { useMenuData } from "../../../hooks/useMenuData";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { NavLink } from "react-router-dom";

const ManageItems = () => {
  const [allFood, , refetch] = useMenuData();
  const axiosSecure = useAxiosSecure();

  const handelDeleteItem = (item) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert ${item.name}!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await axiosSecure.delete(`/menu/${item._id}`);
        if (res.data.deletedCount > 0) {
          Swal.fire("Deleted!", `${item.name} has been deleted.`, "success");
          refetch();
        }
      } else {
        Swal.fire("Cancelled", `${item.name} is safe :)`, "info");
      }
    });
  };

  return (
    <div>
      <Helmet>
        <title>All Item| Admin - Bistro Boss</title>
      </Helmet>
      <SectionIntro title="Manage All Items" subtitle="Hurry Up!!" />
      <div>
        <h2>Total Items: {allFood.length}</h2>
        <div className=" overflow-y-auto mt-4 rounded border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white sticky top-0 z-10">
              <tr>
                <th>#</th>
                <th>Item Image</th>
                <th>Item Name</th>
                <th>Price</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {allFood.map((item, index) => (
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
                    <NavLink to={`/dashboard/update-item/${item._id}`}>
                      {" "}
                      <button className="btn btn-ghost bg-[#D1A054] text-white mr-2">
                        <RiEdit2Fill size={24} />
                      </button>
                    </NavLink>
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

export default ManageItems;
