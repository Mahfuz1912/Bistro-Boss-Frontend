import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { FiSearch } from "react-icons/fi";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ReadyOrders = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const {
    data: orders = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["adminOrders", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/orders");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const handleStatusChange = async (orderId, status) => {
    try {
      const res = await axiosSecure.patch(`/orders/${orderId}`, { status });
      if (res.data?.modifiedCount > 0) {
        toast.success(`Order marked as "${status}".`);
        refetch();
      }
    } catch (error) {
      console.error("Order status update error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update order status.",
      );
    }
  };

  const readyOrders = useMemo(
    () => orders.filter((o) => o.status === "ready"),
    [orders],
  );

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return readyOrders.filter((order) => {
      const matchesSearch =
        !q ||
        order.email?.toLowerCase().includes(q) ||
        order.transactionId?.toLowerCase().includes(q);
      const orderDate = order.date
        ? new Date(order.date).toISOString().split("T")[0]
        : "";
      const matchesDate = !dateFilter || orderDate === dateFilter;
      return matchesSearch && matchesDate;
    });
  }, [readyOrders, searchTerm, dateFilter]);

  return (
    <div>
      <Helmet>
        <title>Ready Orders | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Ready Orders" subtitle="Ready for Pickup / Delivery" />

      <div className="flex justify-between items-center mt-6 mb-4 gap-4 flex-wrap font-inter">
        <p className="font-semibold text-gray-700">
          Showing {filteredOrders.length} of {readyOrders.length} ready order(s)
        </p>
        <div className="flex gap-2">
          <Link
            to="/dashboard/manage-orders"
            className="btn btn-sm btn-outline border-[#D1A054] text-[#BB8506] hover:bg-[#D1A054] hover:text-white"
          >
            Active Orders
          </Link>
          <Link
            to="/dashboard/completed-orders"
            className="btn btn-sm btn-outline border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white"
          >
            Delivered &amp; Failed
          </Link>
        </div>
      </div>

      {/* Search & Date Filter */}
      <div className="bg-white rounded-xl shadow p-4 mb-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center font-inter">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer email or transaction ID..."
            className="input input-bordered input-sm w-full pl-9"
          />
        </div>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="input input-bordered input-sm sm:w-44"
          aria-label="Filter ready orders by date"
        />
        {(searchTerm || dateFilter) && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setDateFilter("");
            }}
            className="btn btn-sm btn-ghost text-[#BB8506]"
          >
            Reset
          </button>
        )}
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading ready orders..." />
      ) : filteredOrders.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow">
          {readyOrders.length === 0
            ? "No orders are currently marked as ready."
            : "No ready orders match your search."}
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-sky-600 text-white uppercase">
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, idx) => (
                <tr key={order._id}>
                  <th>{idx + 1}</th>
                  <td>
                    <p className="font-medium text-sm">{order.email}</p>
                    <p className="text-xs font-mono text-gray-500">
                      {order.transactionId}
                    </p>
                  </td>
                  <td className="font-semibold text-[#BB8506]">
                    ৳{parseFloat(order.price || 0).toFixed(2)}
                  </td>
                  <td className="text-sm">
                    {new Date(order.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    <div className="flex flex-col items-start gap-1">
                      <span className="badge badge-sm badge-info text-white capitalize">
                        ready
                      </span>
                      <select
                        value="ready"
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="select select-bordered select-xs"
                      >
                        <option value="ready">Ready</option>
                        <option value="delivered">Delivered</option>
                        <option value="failed">Failed</option>
                      </select>
                    </div>
                  </td>
                  <td>
                    <Link
                      to={`/dashboard/payment-history/${order._id}`}
                      className="btn btn-sm btn-ghost text-[#BB8506]"
                      aria-label="View order invoice"
                    >
                      <IoMdEye size={20} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReadyOrders;
