import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { FaStore, FaCheck, FaBan, FaTrash, FaQrcode } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../Shared/SectionIntro";
import BranchQrModal from "../Shared/BranchQrModal";
import Loading from "../Loading/Loading";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManageBranches = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    address: "",
    phone: "",
    ownerEmail: "",
    commissionRate: 10,
  });
  const [submitting, setSubmitting] = useState(false);
  const [qrBranch, setQrBranch] = useState(null);

  const {
    data: branches = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["allBranches", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches?all=true");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await axiosSecure.post("/branches", formData);
      if (res.data?.insertedId) {
        toast.success(`Branch "${formData.name}" opened and approved!`);
        setFormData({
          name: "",
          location: "",
          address: "",
          phone: "",
          ownerEmail: "",
          commissionRate: 10,
        });
        refetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create branch.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (branch, status) => {
    try {
      const res = await axiosSecure.patch(`/branches/${branch._id}/status`, {
        status,
      });
      if (res.data?.modifiedCount > 0) {
        toast.success(
          `"${branch.name}" marked as ${status}.`,
        );
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update branch status.",
      );
    }
  };

  const handleDelete = (branch) => {
    Swal.fire({
      title: "Delete branch?",
      text: `Remove "${branch.name}" permanently?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/branches/${branch._id}`);
          toast.success(`Branch "${branch.name}" deleted.`);
          refetch();
        } catch (error) {
          toast.error(
            error.response?.data?.message || "Failed to delete branch.",
          );
        }
      }
    });
  };

  return (
    <div className="font-inter">
      <Helmet>
        <title>Manage Branches | Main Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro
        title="Manage Branches"
        subtitle="Approve & Grant Restaurant Permissions"
      />

      {/* Create & Approve Branch Form */}
      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h3 className="font-main font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <FaStore className="text-[#D1A054]" /> Grant New Branch Permission
        </h3>
        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <input
            type="text"
            placeholder="Branch Name (e.g. Nawab's Bistro Gulshan) *"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            className="input input-bordered input-sm w-full"
            required
          />
          <input
            type="text"
            placeholder="City / Location (e.g. Gulshan, Dhaka) *"
            value={formData.location}
            onChange={(e) =>
              setFormData((p) => ({ ...p, location: e.target.value }))
            }
            className="input input-bordered input-sm w-full"
            required
          />
          <input
            type="email"
            placeholder="Branch Admin Email *"
            value={formData.ownerEmail}
            onChange={(e) =>
              setFormData((p) => ({ ...p, ownerEmail: e.target.value }))
            }
            className="input input-bordered input-sm w-full"
            required
          />
          <input
            type="text"
            placeholder="Full Address"
            value={formData.address}
            onChange={(e) =>
              setFormData((p) => ({ ...p, address: e.target.value }))
            }
            className="input input-bordered input-sm w-full"
          />
          <input
            type="tel"
            placeholder="Contact Phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData((p) => ({ ...p, phone: e.target.value }))
            }
            className="input input-bordered input-sm w-full"
          />
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              max="50"
              step="0.5"
              placeholder="Commission %"
              value={formData.commissionRate}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  commissionRate: e.target.value,
                }))
              }
              className="input input-bordered input-sm w-28"
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-sm flex-1 bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
            >
              {submitting ? "Creating..." : "Create Branch"}
            </button>
          </div>
        </form>
      </div>

      {/* Branches Table */}
      {isLoading ? (
        <Loading fullScreen={false} text="Loading branches..." />
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200 mt-6">
          <table className="table table-zebra w-full">
            <thead className="bg-[#1F2937] text-white uppercase text-xs">
              <tr>
                <th>#</th>
                <th>Branch</th>
                <th>Subdomain &amp; QR</th>
                <th>Branch Admin Email</th>
                <th className="text-center">Commission</th>
                <th className="text-center">Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch, idx) => (
                <tr key={branch._id}>
                  <th>{idx + 1}</th>
                  <td>
                    <p className="font-semibold">{branch.name}</p>
                    <p className="text-xs text-gray-500">{branch.location}</p>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-indigo-600 truncate max-w-[200px]">
                        {branch.subdomainUrl}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQrBranch(branch)}
                        className="btn btn-xs btn-outline border-[#D1A054] text-[#BB8506] hover:bg-[#D1A054] hover:text-white"
                        title="View & download branch QR code"
                      >
                        <FaQrcode size={12} /> QR
                      </button>
                    </div>
                  </td>
                  <td className="text-sm">{branch.ownerEmail}</td>
                  <td className="text-center font-semibold text-[#BB8506]">
                    {branch.commissionRate ?? 10}%
                  </td>
                  <td className="text-center">
                    <span
                      className={`badge badge-sm capitalize text-white border-none ${
                        branch.status === "approved"
                          ? "bg-emerald-500"
                          : branch.status === "suspended"
                          ? "bg-red-500"
                          : "bg-amber-500"
                      }`}
                    >
                      {branch.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex justify-center gap-1.5">
                      {branch.status !== "approved" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(branch, "approved")}
                          className="btn btn-xs btn-success text-white"
                          title="Approve branch"
                        >
                          <FaCheck size={12} />
                        </button>
                      )}
                      {branch.status === "approved" && !branch.isDefault && (
                        <button
                          type="button"
                          onClick={() =>
                            handleStatusChange(branch, "suspended")
                          }
                          className="btn btn-xs btn-warning"
                          title="Suspend branch"
                        >
                          <FaBan size={12} />
                        </button>
                      )}
                      {!branch.isDefault && (
                        <button
                          type="button"
                          onClick={() => handleDelete(branch)}
                          className="btn btn-xs bg-red-600 hover:bg-red-700 text-white border-none"
                          title="Delete branch"
                        >
                          <FaTrash size={12} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <BranchQrModal
        branch={qrBranch}
        isOpen={!!qrBranch}
        onClose={() => setQrBranch(null)}
      />
    </div>
  );
};

export default ManageBranches;
