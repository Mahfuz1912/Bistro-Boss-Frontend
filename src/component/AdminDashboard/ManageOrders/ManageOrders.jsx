import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { FiRepeat } from "react-icons/fi";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageOrders = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [statusFilter, setStatusFilter] = useState("all");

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

  const { data: branches = [] } = useQuery({
    queryKey: ["approvedBranches"],
    queryFn: async () => {
      const res = await axiosSecure.get("/branches");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const handleTransferOrder = async (order) => {
    const otherBranches = branches.filter((b) => b._id !== order.branchId);
    if (otherBranches.length === 0) {
      toast.info("No other approved branches available to transfer to.");
      return;
    }

    const inputOptions = otherBranches.reduce((acc, b) => {
      acc[b._id] = `${b.location || b.name} — ${b.name}`;
      return acc;
    }, {});

    const { value: targetBranchId } = await Swal.fire({
      title: "Transfer Order",
      text: `Move order (${order.transactionId}) to another branch:`,
      input: "select",
      inputOptions,
      inputPlaceholder: "Select target branch...",
      showCancelButton: true,
      confirmButtonColor: "#D1A054",
      confirmButtonText: "Transfer Order",
      inputValidator: (value) => {
        if (!value) return "Please select a target branch!";
      },
    });

    if (!targetBranchId) return;

    try {
      const res = await axiosSecure.patch(`/orders/${order._id}/transfer`, {
        targetBranchId,
      });
      if (res.data?.modifiedCount > 0) {
        toast.success(
          `Order transferred to ${res.data.location || res.data.branchName}!`,
        );
        refetch();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to transfer order.",
      );
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      const res = await axiosSecure.patch(`/orders/${orderId}`, { status });
      if (res.data?.modifiedCount > 0) {
        toast.success(`Order status updated to "${status}".`);
        refetch();
      }
    } catch (error) {
      console.error("Order status update error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update order status.",
      );
    }
  };

  const statusBadge = (status) => {
    if (status === "preparing") return "badge-primary text-white";
    return "badge-warning";
  };

  // Only show recent (pending) and preparing orders in this queue
  const activeOrders = orders.filter((o) => {
    const s = o.status || "pending";
    return s === "pending" || s === "preparing";
  });

  const filteredOrders =
    statusFilter === "all"
      ? activeOrders
      : activeOrders.filter((o) => (o.status || "pending") === statusFilter);

  return (
    <div>
      <Helmet>
        <title>Manage Orders | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Manage Active Orders" subtitle="Recent & Preparing" />

      <div className="flex justify-between items-center mt-6 mb-4 gap-4 flex-wrap font-inter">
        <p className="font-semibold text-gray-700">
          Showing {filteredOrders.length} active order(s)
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select select-bordered select-sm bg-white"
          >
            <option value="all">All Active (Pending &amp; Preparing)</option>
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
          </select>
          <Link
            to="/dashboard/ready-orders"
            className="btn btn-sm btn-outline border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white"
          >
            Ready Orders
          </Link>
          <Link
            to="/dashboard/completed-orders"
            className="btn btn-sm btn-outline border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white"
          >
            Delivered &amp; Failed
          </Link>
        </div>
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading active orders..." />
      ) : filteredOrders.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow">
          No pending or preparing orders right now.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white uppercase">
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, idx) => {
                const currentStatus = order.status || "pending";
                return (
                  <tr key={order._id}>
                    <th>{idx + 1}</th>
                    <td>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p className="font-medium text-sm">
                          {order.customerName || order.email}
                        </p>
                        <span
                          className={`badge badge-xs border-none font-bold uppercase ${
                            order.paymentMethod === "cash"
                              ? "bg-emerald-600 text-white"
                              : "bg-indigo-600 text-white"
                          }`}
                        >
                          {order.paymentMethod === "cash" ? "CASH" : "CARD"}
                        </span>
                      </div>
                      {order.customerPhone && (
                        <p className="text-xs text-[#BB8506]">
                          {order.customerPhone}
                          {order.tableNumber ? ` · Table ${order.tableNumber}` : ""}
                        </p>
                      )}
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
                          className={`badge badge-sm capitalize ${statusBadge(currentStatus)}`}
                        >
                          {currentStatus}
                        </span>
                        <select
                          value={currentStatus}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className="select select-bordered select-xs"
                        >
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="delivered">Delivered</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleTransferOrder(order)}
                          className="btn btn-sm btn-ghost text-indigo-600 hover:bg-indigo-50"
                          title="Transfer order to another branch"
                          aria-label="Transfer order to another branch"
                        >
                          <FiRepeat size={17} />
                        </button>
                        <Link
                          to={`/dashboard/payment-history/${order._id}`}
                          className="btn btn-sm btn-ghost text-[#BB8506]"
                          aria-label="View order invoice"
                        >
                          <IoMdEye size={20} />
                        </Link>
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

export default ManageOrders;
