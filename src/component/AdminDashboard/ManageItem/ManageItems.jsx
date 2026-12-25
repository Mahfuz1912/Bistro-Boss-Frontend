import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { Helmet } from "react-helmet-async";
import { RiDeleteBin6Line, RiEdit2Fill } from "react-icons/ri";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { useMenuData } from "../../../hooks/useMenuData";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Loading from "../../Loading/Loading";

const ManageItems = () => {
  const [allFood, loading, refetch] = useMenuData();
  const axiosSecure = useAxiosSecure();
  const { user, loading: authLoading } = useAuth();

  const { data: myBranch } = useQuery({
    queryKey: ["myBranch", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches/my-branch");
      return res.data;
    },
  });

  const activeBranchId = myBranch?._id || null;

  const isSoldOutForBranch = (item) => {
    if (activeBranchId && Array.isArray(item.outOfStockBranches)) {
      return item.outOfStockBranches.includes(activeBranchId);
    }
    return item.available === false;
  };

  const handleToggleAvailability = async (item) => {
    const currentlySoldOut = isSoldOutForBranch(item);
    const nextAvailable = currentlySoldOut;
    try {
      const res = await axiosSecure.patch(`/menu/${item._id}/availability`, {
        available: nextAvailable,
      });
      if (res.data?.matchedCount > 0) {
        toast.success(
          `${item.name} marked as ${nextAvailable ? "In Stock" : "Sold Out"} for ${
            myBranch?.name || "your branch"
          }.`,
        );
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update availability.",
      );
    }
  };

  const handelDeleteItem = (item) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert deleting ${item.name}!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/menu/${item._id}`);
          if (res.data?.deletedCount > 0) {
            Swal.fire("Deleted!", `${item.name} has been deleted.`, "success");
            refetch();
          }
        } catch (error) {
          console.error("Delete item error:", error);
          toast.error(
            error.response?.data?.message || "Failed to delete item.",
          );
        }
      }
    });
  };

  return (
    <div>
      <Helmet>
        <title>Manage Items | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Manage All Items" subtitle="Hurry Up!!" />

      {loading ? (
        <Loading fullScreen={false} text="Loading menu items..." />
      ) : allFood.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          No menu items found. Add your first dish!
        </p>
      ) : (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">
            Total Items: {allFood.length}
          </h2>
          <div className="overflow-x-auto overflow-y-auto max-h-[550px] rounded-lg border border-gray-200 bg-white shadow">
            <table className="table table-zebra w-full">
              <thead className="bg-[#D1A054] text-white sticky top-0 z-10 uppercase">
                <tr>
                  <th>#</th>
                  <th>Item Image</th>
                  <th>Item Name</th>
                  <th>Price</th>
                  <th>Stock</th>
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
                          loading="lazy"
                        />
                      </div>
                    </td>
                    <td className="font-medium">{item.name}</td>
                    <td>৳{parseFloat(item.price || 0).toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleToggleAvailability(item)}
                        className={`badge cursor-pointer border-none font-semibold text-xs ${
                          isSoldOutForBranch(item)
                            ? "bg-red-500 text-white"
                            : "bg-emerald-500 text-white"
                        }`}
                        title="Click to toggle stock for your branch"
                      >
                        {isSoldOutForBranch(item) ? "Sold Out" : "In Stock"}
                      </button>
                    </td>
                    <td>
                      <Link
                        to={`/dashboard/update-item/${item._id}`}
                        className="btn btn-sm btn-ghost bg-[#D1A054] hover:bg-[#BB8506] text-white"
                        aria-label={`Edit ${item.name}`}
                      >
                        <RiEdit2Fill size={20} />
                      </Link>
                    </td>
                    <td>
                      <button
                        onClick={() => handelDeleteItem(item)}
                        className="btn btn-sm btn-ghost bg-red-600 hover:bg-red-700 text-white"
                        aria-label={`Delete ${item.name}`}
                      >
                        <RiDeleteBin6Line size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageItems;
