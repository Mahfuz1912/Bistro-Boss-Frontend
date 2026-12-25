import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { FaCalendarAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SectionIntro from "../../Shared/SectionIntro";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useBranch from "../../../hooks/useBranch";

const Reservation = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { branches, activeBranch } = useBranch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const [selectedBranchId, setSelectedBranchId] = useState("");
  const effectiveBranchId = selectedBranchId || activeBranch?._id || "";

  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    phone: "",
    date: "",
    time: "19:00",
    guests: 2,
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await axiosSecure.post("/bookings", {
        ...formData,
        guests: parseInt(formData.guests, 10),
        branchId: effectiveBranchId || null,
      });
      if (res.data?.insertedId) {
        toast.success("Table reservation request submitted!");
        navigate("/dashboard/my-booking");
      }
    } catch (error) {
      console.error("Reservation error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to book table. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Helmet>
        <title>Reservation | User - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Book A Table" subtitle="Reservation" />

      <div className="bg-white rounded-xl shadow p-6 sm:p-8 max-w-3xl mx-auto mt-6 font-inter">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Branch Selector */}
          {branches.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Branch *
              </label>
              <select
                value={effectiveBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                className="select select-bordered w-full bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              >
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.location} — {branch.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                placeholder="Your Name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                placeholder="+88 01XXXXXXXXX"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Guests *
              </label>
              <input
                type="number"
                name="guests"
                min="1"
                max="20"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Special Requests (Optional)
            </label>
            <textarea
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
              placeholder="Window seat, birthday celebration, dietary needs..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none px-8 inline-flex items-center gap-2 disabled:opacity-60"
          >
            <FaCalendarAlt />
            {submitting ? "Booking..." : "Book A Table"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservation;
