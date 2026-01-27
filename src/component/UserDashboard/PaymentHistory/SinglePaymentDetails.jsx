import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMenuData } from "../../../hooks/useMenuData";
import useAuth from "../../../hooks/useAuth";
import { Helmet } from "react-helmet-async";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiUser,
  FiCreditCard,
  FiCalendar,
  FiPackage,
} from "react-icons/fi";

const SinglePaymentDetails = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [allFood] = useMenuData();
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure.get(`/payment-history/${id}`).then((res) => {
      setPaymentDetails(res.data);
      setLoading(false);
    });
  }, [axiosSecure, id]);

  const { menuItemId = [] } = paymentDetails || {};

  const orderedMenu = menuItemId
    .map((id) => allFood.find((food) => food._id === id))
    .filter(Boolean);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-BD", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
      case "success":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "pending":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "failed":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-amber-500"></span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Helmet>
        <title>Payment Details | User - Bistro Boss</title>
      </Helmet>

      {/* Back Button */}
      <Link
        to="/dashboard/payment-history"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors mb-6"
      >
        <FiArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Payment History</span>
      </Link>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">Payment Receipt</h1>
              <p className="text-amber-100 text-sm">
                Order ID : {id}
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">
                ${paymentDetails?.price?.toFixed(2)}
              </p>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full text-xs font-semibold border ${getStatusColor(paymentDetails?.status)}`}
              >
                {paymentDetails?.status === "pending" ? (
                  <FiClock className="w-3 h-3" />
                ) : (
                  <FiCheckCircle className="w-3 h-3" />
                )}
                {paymentDetails?.status?.charAt(0).toUpperCase() +
                  paymentDetails?.status?.slice(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Customer Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Customer Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <FiUser className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Name</p>
                    <p className="font-medium">
                      {user?.displayName || "Guest"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <FiMail className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-medium">{paymentDetails?.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Payment Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <FiCalendar className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="font-medium">
                      {formatDate(paymentDetails?.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <FiCreditCard className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Transaction ID</p>
                    <p className="font-medium font-mono text-sm">
                      {paymentDetails?.transactionId}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ordered Items */}
          <div className="border-t border-gray-100 pt-6">
            <div className="flex items-center gap-2 mb-4">
              <FiPackage className="w-5 h-5 text-amber-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Ordered Items ({orderedMenu.length})
              </h3>
            </div>

            <div className="space-y-3">
              {orderedMenu.map((item, index) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors"
                >
                  <span className="text-sm font-medium text-gray-400 w-6">
                    {index + 1}.
                  </span>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shadow-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-500 capitalize">
                      {item.category}
                    </p>
                  </div>
                  <p className="font-bold text-amber-600">
                    ${item.price?.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
              <span className="text-lg font-semibold text-gray-700">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-amber-600">
                ${paymentDetails?.price?.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 text-center">
          <p className="text-sm text-gray-500">
            Thank you for dining with us! 🍽️
          </p>
        </div>
      </div>
    </div>
  );
};

export default SinglePaymentDetails;
