import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Helmet } from "react-helmet-async";
import SectionIntro from "../../Shared/SectionIntro";
import { IoMdEye } from "react-icons/io";
import { Link } from "react-router-dom";
import Loading from "../../Loading/Loading";

const PaymentHistory = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: payments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["paymentHistory", user?.email],
    enabled: !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/payment-history", {
        params: { email: user.email },
      });
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  return (
    <div>
      <Helmet>
        <title>Payment History | User - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro
        title="Payment History"
        subtitle="Review your past transactions"
      />

      {isLoading ? (
        <Loading fullScreen={false} text="Loading payment history..." />
      ) : isError ? (
        <p className="text-center text-red-500 py-10">
          Failed to load payment history. Please try again.
        </p>
      ) : payments.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow mt-6">
          <p className="text-gray-500 text-lg mb-4">
            You have no past payments yet.
          </p>
          <Link
            to="/our-shop"
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
          >
            Browse Our Shop
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto overflow-y-auto mt-6 rounded-lg shadow bg-white border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-[#D1A054] text-white sticky top-0 z-10 uppercase">
              <tr>
                <th>#</th>
                <th>Transaction ID</th>
                <th>Price</th>
                <th>Date</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id}>
                  <th>{index + 1}</th>
                  <td className="font-mono text-xs">{payment.transactionId || "—"}</td>
                  <td>৳{parseFloat(payment.price || 0).toFixed(2)}</td>
                  <td>
                    {new Date(payment.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    <span className="badge badge-outline capitalize">
                      {payment.status || "pending"}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/dashboard/payment-history/${payment._id}`}
                      className="btn btn-sm btn-ghost text-[#BB8506]"
                      aria-label="View payment details"
                    >
                      <IoMdEye size={22} />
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

export default PaymentHistory;
