import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaTag } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageCoupons = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [formData, setFormData] = useState({
    code: "",
    type: "percent",
    value: "",
    label: "",
    expiresAt: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const {
    data: coupons = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["adminCoupons", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/coupons");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await axiosSecure.post("/coupons", {
        ...formData,
        value: parseFloat(formData.value),
        expiresAt: formData.expiresAt || null,
      });
      if (res.data?.insertedId) {
        toast.success(`Coupon "${formData.code.toUpperCase()}" created!`);
        setFormData({
          code: "",
          type: "percent",
          value: "",
          label: "",
          expiresAt: "",
        });
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create coupon.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (coupon) => {
    try {
      const res = await axiosSecure.patch(`/coupons/${coupon._id}`, {
        active: !coupon.active,
      });
      if (res.data?.modifiedCount > 0) {
        toast.success(
          `Coupon "${coupon.code}" ${!coupon.active ? "activated" : "disabled"}.`,
        );
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update coupon.",
      );
    }
  };

  const handleDelete = (coupon) => {
    Swal.fire({
      title: "Delete coupon?",
      text: `Permanently delete promo code "${coupon.code}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/coupons/${coupon._id}`);
          if (res.data?.deletedCount > 0) {
            toast.success(`Coupon "${coupon.code}" deleted.`);
            refetch();
          }
        } catch {
          toast.error("Failed to delete coupon.");
        }
      }
    });
  };

  return (
    <div className="font-inter">
      <Helmet>
        <title>Manage Coupons | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Manage Coupons" subtitle="Promo Codes & Discounts" />

      {/* Create Coupon Form */}
      <div className="bg-white rounded-xl shadow p-5 sm:p-6 mt-6">
        <h3 className="font-main font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <FaTag className="text-[#D1A054]" /> Create New Coupon
        </h3>
        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Code *
            </label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) =>
                setFormData((p) => ({ ...p, code: e.target.value.toUpperCase() }))
              }
              placeholder="e.g. EID25"
              className="input input-bordered input-sm w-full uppercase"
              minLength={3}
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Type *
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData((p) => ({ ...p, type: e.target.value }))
              }
              className="select select-bordered select-sm w-full"
            >
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed (৳)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Value *
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              max={formData.type === "percent" ? 90 : undefined}
              value={formData.value}
              onChange={(e) =>
                setFormData((p) => ({ ...p, value: e.target.value }))
              }
              placeholder={formData.type === "percent" ? "15" : "5.00"}
              className="input input-bordered input-sm w-full"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Expiry (Optional)
            </label>
            <input
              type="date"
              value={formData.expiresAt}
              onChange={(e) =>
                setFormData((p) => ({ ...p, expiresAt: e.target.value }))
              }
              className="input input-bordered input-sm w-full"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
          >
            {submitting ? "Adding..." : "Add Coupon"}
          </button>
        </form>
      </div>

      {/* Coupons List */}
      {isLoading ? (
        <Loading fullScreen={false} text="Loading coupons..." />
      ) : coupons.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow mt-6">
          No coupons found.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200 mt-6">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white uppercase text-xs">
              <tr>
                <th>#</th>
                <th>Code</th>
                <th>Discount</th>
                <th>Expiry</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon, idx) => {
                const isExpired =
                  coupon.expiresAt && new Date(coupon.expiresAt) < new Date();
                return (
                  <tr key={coupon._id}>
                    <th>{idx + 1}</th>
                    <td className="font-mono font-bold text-gray-800">
                      {coupon.code}
                    </td>
                    <td>
                      {coupon.type === "percent"
                        ? `${coupon.value}% off`
                        : `৳${parseFloat(coupon.value).toFixed(2)} off`}
                    </td>
                    <td className="text-sm">
                      {coupon.expiresAt
                        ? new Date(coupon.expiresAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "No expiry"}
                      {isExpired && (
                        <span className="badge badge-xs badge-error text-white ml-2">
                          Expired
                        </span>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(coupon)}
                        className={`badge cursor-pointer border-none font-semibold ${
                          coupon.active
                            ? "bg-emerald-500 text-white"
                            : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {coupon.active ? "Active" : "Disabled"}
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleDelete(coupon)}
                        className="btn btn-xs bg-red-600 hover:bg-red-700 text-white border-none"
                        aria-label={`Delete coupon ${coupon.code}`}
                      >
                        <RiDeleteBin6Line size={15} />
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

export default ManageCoupons;
