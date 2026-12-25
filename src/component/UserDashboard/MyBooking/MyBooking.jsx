import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaCalendarAlt, FaUsers, FaClock } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MyBooking = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [statusFilter, setStatusFilter] = useState("all");

  const {
    data: bookings = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myBookings", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/bookings");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const stats = useMemo(() => {
    const counts = { total: bookings.length, pending: 0, confirmed: 0, cancelled: 0 };
    for (const b of bookings) {
      const s = b.status || "pending";
      if (s === "confirmed") counts.confirmed += 1;
      else if (s === "cancelled") counts.cancelled += 1;
      else counts.pending += 1;
    }
    return counts;
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (statusFilter === "all") return bookings;
    return bookings.filter((b) => (b.status || "pending") === statusFilter);
  }, [bookings, statusFilter]);

  const handleCancel = (booking) => {
    Swal.fire({
      title: "Cancel reservation?",
      text: `Cancel booking for ${booking.date} at ${booking.time}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, cancel it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/bookings/${booking._id}`);
          if (res.data?.deletedCount > 0) {
            toast.success("Reservation cancelled.");
            refetch();
          }
        } catch (error) {
          console.error("Cancel booking error:", error);
          toast.error(
            error.response?.data?.message || "Failed to cancel reservation.",
          );
        }
      }
    });
  };

  const statusBadge = (status) => {
    if (status === "confirmed") return "badge-success text-white";
    if (status === "cancelled") return "badge-error text-white";
    return "badge-warning";
  };

  return (
    <div className="font-inter">
      <Helmet>
        <title>My Bookings | User - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="My Bookings" subtitle="Excellent Ambience" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-[#D1A054]">
          <p className="text-xs text-gray-500 uppercase font-semibold">Total</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-emerald-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Confirmed
          </p>
          <p className="text-2xl font-bold text-emerald-600">
            {stats.confirmed}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-amber-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Pending
          </p>
          <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Cancelled
          </p>
          <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mt-6 mb-4">
        <div className="flex flex-wrap gap-2">
          {["all", "pending", "confirmed", "cancelled"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`btn btn-sm capitalize ${
                statusFilter === s
                  ? "bg-[#D1A054] text-white border-none"
                  : "btn-outline border-gray-300 text-gray-700"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <Link
          to="/dashboard/reservation"
          className="btn btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-2"
        >
          <FaCalendarAlt /> Book New Table
        </Link>
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading your bookings..." />
      ) : isError ? (
        <p className="text-center text-red-500 py-10 bg-white rounded-xl shadow">
          Failed to load bookings. Please refresh.
        </p>
      ) : filteredBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center max-w-2xl mx-auto mt-6">
          <p className="text-gray-600 text-lg mb-4">
            {bookings.length === 0
              ? "You have no table reservations yet."
              : "No reservations match this status filter."}
          </p>
          {bookings.length === 0 && (
            <Link
              to="/dashboard/reservation"
              className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
            >
              Book A Table
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-xl shadow p-5 border border-gray-100 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 font-main">
                      {booking.name}
                    </h3>
                    <p className="text-xs text-gray-500">{booking.phone}</p>
                  </div>
                  <span
                    className={`badge capitalize ${statusBadge(booking.status)}`}
                  >
                    {booking.status || "pending"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-sm text-gray-700 bg-amber-50/60 p-3 rounded-lg">
                  <div className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#D1A054] shrink-0" />
                    <span className="truncate">{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaClock className="text-[#D1A054] shrink-0" />
                    <span>{booking.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaUsers className="text-[#D1A054] shrink-0" />
                    <span>{booking.guests} guests</span>
                  </div>
                </div>

                {booking.notes && (
                  <p className="text-xs text-gray-600 mt-3 italic bg-gray-50 p-2.5 rounded-lg">
                    Note: &ldquo;{booking.notes}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center border-t pt-3">
                <span className="text-[11px] text-gray-400">
                  Booked{" "}
                  {booking.createdAt
                    ? new Date(booking.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : ""}
                </span>
                <button
                  type="button"
                  onClick={() => handleCancel(booking)}
                  className="btn btn-xs sm:btn-sm btn-ghost text-red-600 hover:bg-red-50 inline-flex items-center gap-1"
                >
                  <RiDeleteBin6Line size={16} /> Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBooking;
