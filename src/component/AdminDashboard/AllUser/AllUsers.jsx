import React from "react";
import { useQuery } from "@tanstack/react-query";
import SectionIntro from "../../Shared/SectionIntro";
import { Helmet } from "react-helmet-async";
import useUsersData from "../../../hooks/useUsersData";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiUserGroup } from "react-icons/hi2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import Loading from "../../Loading/Loading";

const AllUsers = () => {
  const [users, refetch, isLoading] = useUsersData();
  const axiosSecure = useAxiosSecure();
  const { user: currentUser, loading: authLoading } = useAuth();

  const { data: branches = [] } = useQuery({
    queryKey: ["allBranches", currentUser?.email],
    enabled:
      !authLoading &&
      !!currentUser?.email &&
      !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches?all=true");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const getBranchInfo = (u) => {
    if (u.branchId) {
      const found = branches.find((b) => b._id === u.branchId);
      if (found) return found;
    }
    if (u.branchName) {
      return { name: u.branchName, location: "" };
    }
    return null;
  };

  const handelDeleteItem = (user) => {
    Swal.fire({
      title: "Are you sure?",
      text: `This will permanently remove ${user.name || user.email}.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete user",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/users/${user._id}`);
          if (res.data?.deletedCount > 0) {
            toast.success(`${user.name || user.email} deleted successfully.`);
            refetch();
          }
        } catch (error) {
          console.error("Error deleting user:", error);
          toast.error(
            error.response?.data?.message || "Failed to delete user.",
          );
        }
      }
    });
  };

  const handelRemoveAdmin = async (user) => {
    const result = await Swal.fire({
      title: "Remove Branch Admin?",
      text: `Demote ${user.name || user.email} back to regular Customer?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, remove admin",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(`/users/remove-admin/${user._id}`);
      if (res.data?.modifiedCount > 0) {
        toast.success(`${user.name || user.email} is now a regular user.`);
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove admin role.",
      );
    }
  };

  const handelMakeBranchAdmin = async (user) => {
    if (branches.length === 0) {
      toast.warn("Please create a branch first in Manage Branches.");
      return;
    }

    const inputOptions = branches.reduce((acc, b) => {
      acc[b._id] = `${b.name} (${b.location})`;
      return acc;
    }, {});

    const { value: selectedBranchId } = await Swal.fire({
      title: "Assign Branch Admin",
      text: `Select the branch for ${user.name || user.email}:`,
      input: "select",
      inputOptions,
      inputPlaceholder: "Choose a branch...",
      showCancelButton: true,
      confirmButtonColor: "#D1A054",
      confirmButtonText: "Make Branch Admin",
      inputValidator: (value) => {
        if (!value) return "Please select a branch!";
      },
    });

    if (!selectedBranchId) return;

    try {
      const res = await axiosSecure.patch(`/users/admin/${user._id}`, {
        branchId: selectedBranchId,
      });
      if (res.data?.matchedCount > 0) {
        toast.success(
          `${user.name || user.email} is now Branch Admin of ${
            res.data.branchName || "selected branch"
          }!`,
        );
        refetch();
      }
    } catch (error) {
      console.error("Error making branch admin:", error);
      toast.error(
        error.response?.data?.message || "Failed to assign branch admin.",
      );
    }
  };

  return (
    <div>
      <Helmet>
        <title>All Users | Super Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Manage All Users" subtitle="Assign Branch Admins" />

      {isLoading ? (
        <Loading fullScreen={false} text="Loading users..." />
      ) : users.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No users found.</p>
      ) : (
        <div className="max-h-[550px] overflow-y-auto overflow-x-auto mt-6 font-inter rounded-lg shadow bg-white">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] uppercase text-white sticky top-0 z-10">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Branch</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => {
                const assignedBranch = getBranchInfo(user);
                return (
                  <tr key={user._id}>
                    <th>{index + 1}</th>
                    <td>{user.name || "—"}</td>
                    <td>{user.email}</td>
                    <td>
                      {user.role === "superadmin" ? (
                        <span className="badge bg-indigo-600 text-white border-none font-semibold">
                          Main Admin
                        </span>
                      ) : user.role === "admin" ? (
                        <span className="badge bg-[#D1A054] text-white border-none font-semibold">
                          Branch Admin
                        </span>
                      ) : (
                        <button
                          onClick={() => handelMakeBranchAdmin(user)}
                          className="btn btn-sm btn-ghost bg-[#D1A054] hover:bg-[#BB8506] text-white gap-1.5"
                          title="Assign as Branch Admin"
                        >
                          <HiUserGroup size={18} />
                          <span className="text-xs hidden sm:inline">
                            Make Branch Admin
                          </span>
                        </button>
                      )}
                    </td>
                    <td>
                      {user.role === "superadmin" ? (
                        <span className="text-xs font-semibold text-indigo-600">
                          All Branches
                        </span>
                      ) : user.role === "admin" ? (
                        <div className="flex flex-col items-start gap-0.5">
                          <span className="text-sm font-semibold text-gray-800">
                            {assignedBranch?.location ||
                              assignedBranch?.name ||
                              "Unassigned"}
                          </span>
                          {assignedBranch?.location && assignedBranch?.name && (
                            <span className="text-[11px] text-gray-500">
                              {assignedBranch.name}
                            </span>
                          )}
                          <div className="flex items-center gap-2 mt-0.5">
                            <button
                              type="button"
                              onClick={() => handelMakeBranchAdmin(user)}
                              className="text-[11px] text-indigo-600 hover:underline font-medium"
                            >
                              Change Branch
                            </button>
                            <span className="text-gray-300">|</span>
                            <button
                              type="button"
                              onClick={() => handelRemoveAdmin(user)}
                              className="text-[11px] text-red-600 hover:underline font-medium"
                            >
                              Remove Admin
                            </button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                    <td>
                      {user.role === "superadmin" ? (
                        <span className="text-xs text-gray-400">Protected</span>
                      ) : (
                        <button
                          onClick={() => handelDeleteItem(user)}
                          className="btn btn-sm btn-ghost bg-red-600 hover:bg-red-700 text-white"
                          title="Delete User"
                          aria-label={`Delete ${user.name || user.email}`}
                        >
                          <RiDeleteBin6Line size={20} />
                        </button>
                      )}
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

export default AllUsers;
