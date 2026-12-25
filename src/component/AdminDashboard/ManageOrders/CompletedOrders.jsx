import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { FiSearch } from "react-icons/fi";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const CompletedOrders = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["adminOrders", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/orders");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const closedOrders = useMemo(
    () =>
      orders.filter((o) => o.status === "delivered" || o.status === "failed"),
    [orders],
  );

  const deliveredCount = closedOrders.filter(
    (o) => o.status === "delivered",
  ).length;
  const failedCount = closedOrders.filter((o) => o.status === "failed").length;

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return closedOrders.filter((order) => {
      const matchesStatus = filter === "all" || order.status === filter;
      const matchesSearch =
        !q ||
        order.email?.toLowerCase().includes(q) ||
        order.transactionId?.toLowerCase().includes(q);
      const orderDate = order.date
        ? new Date(order.date).toISOString().split("T")[0]
        : "";
      const matchesDate = !dateFilter || orderDate === dateFilter;
      return matchesStatus && matchesSearch && matchesDate;
    });
  }, [closedOrders, filter, searchTerm, dateFilter]);

  return (
    <div>
      <Helmet>
        <title>Delivered &amp; Failed Orders | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro
        title="Delivered & Failed Orders"
        subtitle="Closed Order Archive"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 font-inter">
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-[#D1A054]">
          <p className="text-xs text-gray-500 uppercase font-semibold">Total Closed</p>
          <p className="text-2xl font-bold text-gray-800">{closedOrders.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-emerald-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">Delivered</p>
          <p className="text-2xl font-bold text-emerald-600">{deliveredCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500">
          <p className="text-xs text-gray-500 uppercase font-semibold">Failed</p>
          <p className="text-2xl font-bold text-red-600">{failedCount}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-between items-center mt-6 mb-4 gap-3 flex-wrap font-inter">
        <div className="flex gap-2">
          {[
            { id: "all", label: "All Closed" },
            { id: "delivered", label: "Delivered" },
            { id: "failed", label: "Failed" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`btn btn-sm ${
                filter === tab.id
                  ? "bg-[#D1A054] text-white border-none"
                  : "btn-outline border-gray-300 text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/dashboard/manage-orders"
          className="btn btn-sm btn-outline border-[#D1A054] text-[#BB8506] hover:bg-[#D1A054] hover:text-white"
        >
          Back to Active Orders
        </Link>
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
          aria-label="Filter closed orders by date"
        />
        {(searchTerm || dateFilter || filter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setDateFilter("");
              setFilter("all");
            }}
            className="btn btn-sm btn-ghost text-[#BB8506]"
          >
            Reset
          </button>
        )}
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading closed orders..." />
      ) : filteredOrders.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow">
          {closedOrders.length === 0
            ? "No delivered or failed orders found."
            : "No orders match your search."}
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#1F2937] text-white uppercase">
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
                      <span
                        className={`badge badge-sm text-white capitalize ${
                          order.status === "delivered"
                            ? "badge-success"
                            : "badge-error"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">
                        Locked
                      </span>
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

export default CompletedOrders;
