import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiPrinter } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";

const ORDER_STEPS = ["pending", "preparing", "ready", "delivered"];

const SinglePaymentDetails = () => {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: payment,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["paymentDetail", id],
    enabled: !authLoading && !!user?.email && !!id && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get(`/payment-history/${id}`);
      return res.data;
    },
  });

  const activeStepIdx = Math.max(
    0,
    ORDER_STEPS.indexOf(payment?.status || "pending"),
  );

  return (
    <div className="max-w-3xl mx-auto">
      <Helmet>
        <title>Invoice &amp; Order Status | Bistro Boss</title>
      </Helmet>

      <div className="print:hidden">
        <SectionIntro title="Order Invoice" subtitle="Receipt & Tracking" />
      </div>

      {isLoading ? (
        <Loading fullScreen={false} text="Loading invoice..." />
      ) : isError || !payment ? (
        <div className="bg-white rounded-xl shadow p-8 text-center mt-6">
          <p className="text-red-500 mb-4">
            Unable to load this payment record.
          </p>
          <Link
            to="/dashboard/payment-history"
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
          >
            Back to Payment History
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mt-6 font-inter border border-gray-100 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-4 gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold font-main text-gray-900">
                Bistro Boss Restaurant
              </h2>
              <p className="text-xs text-gray-500">
                123 Bistro Avenue, Downtown, Dhaka 1205 · +88 01923-456789
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-2 print:hidden"
            >
              <FiPrinter /> Print / Save PDF
            </button>
          </div>

          {/* Order Tracking Stepper */}
          <div className="print:hidden">
            <p className="text-xs font-semibold uppercase text-gray-500 mb-3">
              Order Status Tracking
            </p>
            {payment.status === "failed" ? (
              <div className="alert alert-error text-sm text-white py-2.5">
                This order has been marked as <strong>Failed</strong>. Please
                contact support if you have questions.
              </div>
            ) : (
              <ul className="steps steps-horizontal w-full text-xs">
                {ORDER_STEPS.map((step, idx) => (
                  <li
                    key={step}
                    className={`step capitalize ${
                      idx <= activeStepIdx ? "step-warning" : ""
                    }`}
                  >
                    {step}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Meta Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg">
            <div>
              <span className="text-gray-500 block text-xs">Transaction ID</span>
              <span className="font-mono font-semibold text-gray-800 break-all">
                {payment.transactionId || "—"}
              </span>
            </div>
            <div>
              <span className="text-gray-500 block text-xs">
                {payment.customerName ? "Customer" : "Customer Email"}
              </span>
              <span className="text-gray-800 font-medium">
                {payment.customerName || payment.email}
              </span>
              {payment.customerPhone && (
                <span className="block text-xs text-[#BB8506]">
                  {payment.customerPhone}
                </span>
              )}
            </div>
            <div>
              <span className="text-gray-500 block text-xs">Order Date</span>
              <span className="text-gray-800">
                {new Date(payment.date).toLocaleString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <div>
              <span className="text-gray-500 block text-xs">
                Payment &amp; Status
              </span>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span
                  className={`badge badge-sm border-none font-bold uppercase text-white ${
                    payment.paymentMethod === "cash"
                      ? "bg-emerald-600"
                      : "bg-indigo-600"
                  }`}
                >
                  {payment.paymentMethod === "cash" ? "CASH" : "CARD"}
                </span>
                <span className="badge badge-sm badge-outline capitalize">
                  {payment.status || "pending"}
                </span>
                {payment.tableNumber && (
                  <span className="badge badge-sm badge-ghost">
                    Table {payment.tableNumber}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Itemized list if available */}
          {Array.isArray(payment.items) && payment.items.length > 0 && (
            <div className="overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th>Item</th>
                    <th className="text-center">Qty</th>
                    <th className="text-right">Price</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {payment.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="font-medium">{item.name}</td>
                      <td className="text-center">{item.quantity || 1}</td>
                      <td className="text-right">
                        ${parseFloat(item.price || 0).toFixed(2)}
                      </td>
                      <td className="text-right">
                        $
                        {(
                          parseFloat(item.price || 0) *
                          (parseInt(item.quantity, 10) || 1)
                        ).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Totals */}
          <div className="border-t pt-4 space-y-1.5 text-sm">
            {payment.subtotal != null && (
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${parseFloat(payment.subtotal).toFixed(2)}</span>
              </div>
            )}
            {payment.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>
                  Discount {payment.couponCode ? `(${payment.couponCode})` : ""}
                </span>
                <span>-${parseFloat(payment.discount).toFixed(2)}</span>
              </div>
            )}
            {payment.deliveryFee != null && (
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>
                  {payment.deliveryFee === 0
                    ? "Free"
                    : `$${parseFloat(payment.deliveryFee).toFixed(2)}`}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-2 text-lg font-bold">
              <span className="text-gray-800">Total Paid</span>
              <span className="text-[#BB8506]">
                ${parseFloat(payment.price || 0).toFixed(2)}
              </span>
            </div>
            {payment.paymentMethod === "cash" && (
              <div className="border-t pt-2 space-y-1 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Cash Received</span>
                  <span>
                    ${parseFloat(payment.cashReceived || payment.price || 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Change Returned</span>
                  <span>
                    ${parseFloat(payment.changeAmount || 0).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 print:hidden">
            <Link
              to="/dashboard/payment-history"
              className="btn btn-outline border-[#D1A054] text-[#BB8506] hover:bg-[#D1A054] hover:text-white inline-flex items-center gap-2"
            >
              <FiArrowLeft /> Back to Payment History
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default SinglePaymentDetails;
