import React from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Helmet } from "react-helmet-async";
import SectionIntro from "../../Shared/SectionIntro";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Loading from "../../Loading/Loading";

const ManageOrder = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Fetch orders using TanStack Query
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["manage-orders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/manage-order");
      return res.data;
    },
  });

  // Mutation for updating order status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ orderId, status }) => {
      const res = await axiosSecure.patch(`/update-order-status/${orderId}`, {
        status,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["manage-orders"] });
      toast.success("Order status updated successfully!");
    },
    onError: () => {
      toast.error("Failed to update order status");
    },
  });

  const handleStatusChange = (orderId, status) => {
    if (status) {
      updateStatusMutation.mutate({ orderId, status });
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-amber-100 text-amber-700 border-amber-200",
      received: "bg-blue-100 text-blue-700 border-blue-200",
      completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
      failed: "bg-red-100 text-red-700 border-red-200",
    };
    return (
      styles[status?.toLowerCase()] ||
      "bg-gray-100 text-gray-700 border-gray-200"
    );
  };

  if (isLoading) return <Loading text="Loading orders..." />;

  if (isError) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">Failed to load orders. Please try again.</p>
      </div>
    );
  }
const statusPriority = {
  pending: 1,
  received: 2,
  completed: 3,
  failed: 4,
};

const getLocalDate = (date) =>
  new Date(date).toLocaleDateString("en-CA"); // YYYY-MM-DD

const sortedOrders = [...orders].sort((a, b) => {
  const dateA = getLocalDate(a.date);
  const dateB = getLocalDate(b.date);

  // 🔥 latest local date first
  if (dateA !== dateB) {
    return dateB.localeCompare(dateA);
  }

  // 🔥 same date → status priority
  const statusA = statusPriority[a.status?.toLowerCase()] ?? 99;
  const statusB = statusPriority[b.status?.toLowerCase()] ?? 99;

  return statusA - statusB;
});



  return (
    <div>
      <Helmet>
        <title>Manage Order | Admin - Bistro Boss</title>
      </Helmet>
      <SectionIntro
        title="Manage Order"
        subtitle="Review and manage all orders"
      />

      <div className="mt-6">
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="table table-zebra w-full">
            <thead className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
              <tr>
                <th className="text-center">#</th>
                <th>Email</th>
                <th>Price</th>
                <th>Date</th>
                <th className="text-center">Status</th>
                <th className="text-center">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No orders found
                  </td>
                </tr>
              ) : (
                sortedOrders.map((order, index) => (
                  <tr key={order._id} className="hover:bg-amber-50/50">
                    <th className="text-center">{index + 1}</th>
                    <td className="font-medium">{order.email}</td>
                    <td className="font-semibold text-amber-600">
                      ${order.price?.toFixed(2)}
                    </td>
                    <td>
                      {new Date(order.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="text-center">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="text-center">
                      {order.status === "completed" ||
                      order.status === "failed" ? (
                        <span className="text-gray-400 italic">
                          No actions available
                        </span>
                      ) : (
                        <select
                          className="select select-bordered select-sm w-full max-w-[150px] focus:border-amber-400 focus:outline-none"
                          defaultValue=""
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          disabled={updateStatusMutation.isPending}
                        >
                          <option value="" disabled>
                            Change Status
                          </option>
                          <option value="pending">Pending</option>
                          <option value="received">Received</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-gray-500 text-right">
          Total Orders:{" "}
          <span className="font-semibold text-gray-700">{orders.length}</span>
        </div>
      </div>
    </div>
  );
};

export default ManageOrder;
