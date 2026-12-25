import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { FaStore, FaSave, FaQrcode } from "react-icons/fa";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import BranchQrModal from "../../Shared/BranchQrModal";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const BranchInfoForm = ({ branch, adminEmail, onSaved }) => {
  const axiosSecure = useAxiosSecure();
  const [saving, setSaving] = useState(false);
  const [togglingOpen, setTogglingOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const isOpen = branch?.isOpen !== false;

  const handleToggleOpenStatus = async () => {
    setTogglingOpen(true);
    try {
      const res = await axiosSecure.patch("/branches/my-branch/open-status", {
        isOpen: !isOpen,
      });
      if (res.data?.matchedCount > 0) {
        toast.success(
          `${branch.name} is now ${!isOpen ? "OPEN for orders" : "CLOSED"}!`,
        );
        onSaved();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update open/closed status.",
      );
    } finally {
      setTogglingOpen(false);
    }
  };
  const [formData, setFormData] = useState({
    name: branch?.name || "",
    location: branch?.location || "",
    address: branch?.address || "",
    phone: branch?.phone || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axiosSecure.patch("/branches/my-branch", formData);
      if (res.data?.matchedCount > 0) {
        toast.success("Branch information updated successfully!");
        onSaved();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update branch info.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 sm:p-8 max-w-2xl mx-auto mt-6">
      {/* Read-only SaaS info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-center text-sm bg-amber-50/70 border border-amber-100 rounded-lg p-4">
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
          <span
            className={`badge badge-sm capitalize text-white border-none mt-1 ${
              branch.status === "approved"
                ? "bg-emerald-500"
                : branch.status === "suspended"
                ? "bg-red-500"
                : "bg-amber-500"
            }`}
          >
            {branch.status}
          </span>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Commission Rate
          </p>
          <p className="font-bold text-[#BB8506] mt-0.5">
            {branch.commissionRate ?? 10}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Branch Admin Email
          </p>
          <p className="font-medium text-gray-800 truncate mt-0.5">
            {adminEmail || branch.ownerEmail}
          </p>
        </div>
      </div>

      {/* Live Open / Closed Toggle */}
      <div
        className={`mb-6 rounded-xl p-4 border flex flex-col sm:flex-row items-center justify-between gap-3 ${
          isOpen
            ? "bg-emerald-50 border-emerald-200"
            : "bg-red-50 border-red-200"
        }`}
      >
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold uppercase text-gray-500">
            Live Branch Status
          </p>
          <p
            className={`font-bold text-lg flex items-center justify-center sm:justify-start gap-2 ${
              isOpen ? "text-emerald-700" : "text-red-700"
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isOpen ? "bg-emerald-500 animate-pulse" : "bg-red-500"
              }`}
            />
            {isOpen ? "OPEN — Accepting Orders" : "CLOSED — Orders Paused"}
          </p>
        </div>
        <button
          type="button"
          disabled={togglingOpen}
          onClick={handleToggleOpenStatus}
          className={`btn btn-sm text-white border-none ${
            isOpen
              ? "bg-red-600 hover:bg-red-700"
              : "bg-emerald-600 hover:bg-emerald-700"
          }`}
        >
          {togglingOpen
            ? "Updating..."
            : isOpen
            ? "Close Branch"
            : "Open Branch"}
        </button>
      </div>

      {/* Subdomain & Automatic QR Code Card */}
      <div className="mb-6 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left min-w-0">
          <p className="text-xs uppercase font-semibold text-gray-500">
            Branch Subdomain URL
          </p>
          <p className="font-mono text-sm font-semibold text-indigo-600 truncate mt-0.5">
            {branch.subdomainUrl}
          </p>
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="btn btn-xs bg-[#D1A054] hover:bg-[#BB8506] text-white border-none mt-2 inline-flex items-center gap-1.5"
          >
            <FaQrcode size={12} /> View &amp; Download QR
          </button>
        </div>
        {branch.qrCodeUrl && (
          <img
            src={branch.qrCodeUrl}
            alt={`QR code for ${branch.name}`}
            className="w-24 h-24 rounded-lg border border-[#D1A054]/40 bg-white p-1 shrink-0 cursor-pointer"
            onClick={() => setQrOpen(true)}
          />
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Branch Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            City / Location *
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) =>
              setFormData((p) => ({ ...p, location: e.target.value }))
            }
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Full Address
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) =>
              setFormData((p) => ({ ...p, address: e.target.value }))
            }
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Contact Phone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData((p) => ({ ...p, phone: e.target.value }))
            }
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn w-full bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-2"
        >
          <FaSave />
          {saving ? "Saving..." : "Save Branch Info"}
        </button>
      </form>

      <BranchQrModal
        branch={branch}
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
      />
    </div>
  );
};

const BranchSettings = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: branch,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myBranch", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches/my-branch");
      return res.data;
    },
  });

  return (
    <div className="font-inter">
      <Helmet>
        <title>Branch Info | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro
        title="Branch Info"
        subtitle="Update Your Restaurant Details"
      />

      {isLoading ? (
        <Loading fullScreen={false} text="Loading branch info..." />
      ) : isError || !branch ? (
        <div className="bg-white rounded-xl shadow p-10 text-center max-w-xl mx-auto mt-6">
          <FaStore className="text-4xl text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">
            No branch is currently assigned to your account.
          </p>
        </div>
      ) : (
        <BranchInfoForm
          key={`${branch._id}-${branch.updatedAt || ""}`}
          branch={branch}
          adminEmail={user?.email}
          onSaved={refetch}
        />
      )}
    </div>
  );
};

export default BranchSettings;
