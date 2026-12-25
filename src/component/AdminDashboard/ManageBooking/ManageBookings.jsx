import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiCheck, FiX, FiSearch } from "react-icons/fi";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageBookings = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");

  const {
    data: bookings = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["allBookings", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/bookings?all=true");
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
    const q = searchTerm.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" || (b.status || "pending") === statusFilter;
      const matchesDate = !dateFilter || b.date === dateFilter;
      const matchesSearch =
        !q ||
        b.name?.toLowerCase().includes(q) ||
        b.email?.toLowerCase().includes(q) ||
        b.phone?.toLowerCase().includes(q);
      return matchesStatus && matchesDate && matchesSearch;
    });
  }, [bookings, searchTerm, statusFilter, dateFilter]);

  const handleStatusChange = async (bookingId, status) => {
    try {
      const res = await axiosSecure.patch(`/bookings/${bookingId}`, { status });
      if (res.data?.modifiedCount > 0) {
        toast.success(`Booking marked as ${status}.`);
        refetch();
      }
    } catch (error) {
      console.error("Update booking status error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update booking status.",
      );
    }
  };

  const handleDelete = (booking) => {
    Swal.fire({
      title: "Delete booking?",
      text: `Remove reservation for ${booking.name} (${booking.date})?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/bookings/${booking._id}`);
          if (res.data?.deletedCount > 0) {
            toast.success("Booking deleted.");
            refetch();
          }
        } catch (error) {
          console.error("Delete booking error:", error);
          toast.error("Failed to delete booking.");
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
        <title>Manage Bookings | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Manage All Bookings" subtitle="At a Glance" />

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-[#D1A054]">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Total Bookings
          </p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-amber-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Pending
          </p>
          <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-emerald-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Confirmed
          </p>
          <p className="text-2xl font-bold text-emerald-600">
            {stats.confirmed}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Cancelled
          </p>
          <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow p-4 mt-6 mb-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by guest name, email, or phone..."
            className="input input-bordered input-sm w-full pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="select select-bordered select-sm md:w-44"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="input input-bordered input-sm md:w-44"
          aria-label="Filter by reservation date"
        />
        {(searchTerm || statusFilter !== "all" || dateFilter) && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setDateFilter("");
            }}
            className="btn btn-sm btn-ghost text-[#BB8506]"
          >
            Reset
          </button>
        )}
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading bookings..." />
      ) : isError ? (
        <p className="text-center text-red-500 py-10 bg-white rounded-xl shadow">
          Failed to load bookings. Please refresh.
        </p>
      ) : filteredBookings.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow">
          No bookings match the current filters.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white uppercase text-xs">
              <tr>
                <th>#</th>
                <th>Guest</th>
                <th>Date &amp; Time</th>
                <th>Guests</th>
                <th>Notes</th>
                <th>Status</th>
                <th className="text-center">Quick Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking, idx) => {
                const status = booking.status || "pending";
                return (
                  <tr key={booking._id}>
                    <th>{idx + 1}</th>
                    <td>
                      <p className="font-semibold text-sm">{booking.name}</p>
                      <p className="text-xs text-gray-500">{booking.email}</p>
                      <p className="text-xs text-[#BB8506]">{booking.phone}</p>
                    </td>
                    <td className="text-sm whitespace-nowrap">
                      <p className="font-medium">{booking.date}</p>
                      <p className="text-xs text-gray-500">{booking.time}</p>
                    </td>
                    <td className="font-semibold text-center">
                      {booking.guests}
                    </td>
                    <td className="max-w-[180px] text-xs text-gray-600">
                      {booking.notes || "—"}
                    </td>
                    <td>
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`badge badge-sm capitalize ${statusBadge(status)}`}
                        >
                          {status}
                        </span>
                        {(status === "confirmed" || status === "cancelled") && (
                          <span
                            className={`text-[11px] font-medium ${
                              status === "confirmed"
                                ? "text-emerald-700"
                                : "text-red-600"
                            }`}
                          >
                            Locked
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center justify-center gap-1.5">
                        {status === "pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(booking._id, "confirmed")
                              }
                              className="btn btn-xs btn-success text-white"
                              title="Confirm booking"
                              aria-label={`Confirm booking for ${booking.name}`}
                            >
                              <FiCheck size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(booking._id, "cancelled")
                              }
                              className="btn btn-xs btn-warning"
                              title="Cancel booking"
                              aria-label={`Cancel booking for ${booking.name}`}
                            >
                              <FiX size={14} />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(booking)}
                          className="btn btn-xs bg-red-600 hover:bg-red-700 text-white border-none"
                          title="Delete booking"
                          aria-label={`Delete booking for ${booking.name}`}
                        >
                          <RiDeleteBin6Line size={14} />
                        </button>
                      </div>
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

export default ManageBookings;
