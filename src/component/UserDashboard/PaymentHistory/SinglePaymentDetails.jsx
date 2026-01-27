import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMenuData } from "../../../hooks/useMenuData";
import useAuth from "../../../hooks/useAuth";
import { Helmet } from "react-helmet-async";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { FiArrowLeft, FiDownload, FiAlertCircle } from "react-icons/fi";

// PDF Styles
const pdfStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 11,
    backgroundColor: "#ffffff",
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#f59e0b",
    paddingBottom: 15,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2937",
  },
  headerSubtitle: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  infoLabel: {
    color: "#6b7280",
    fontSize: 10,
  },
  infoValue: {
    fontWeight: "bold",
    color: "#1f2937",
    fontSize: 10,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    padding: 8,
    marginBottom: 4,
  },
  tableHeaderText: {
    fontWeight: "bold",
    color: "#374151",
    fontSize: 10,
  },
  tableRow: {
    flexDirection: "row",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  colIndex: { width: "8%" },
  colName: { width: "40%" },
  colQty: { width: "15%", textAlign: "center" },
  colUnitPrice: { width: "18%", textAlign: "right" },
  colPrice: { width: "19%", textAlign: "right" },
  totalSection: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: "#f59e0b",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1f2937",
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#d97706",
  },
  footer: {
    marginTop: 30,
    textAlign: "center",
  },
  footerText: {
    fontSize: 9,
    color: "#6b7280",
  },
});

// PDF Document Component
const PaymentReceiptPDF = ({
  paymentDetails,
  orderedMenu,
  user,
  formatCurrency,
  formatDate,
}) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      {/* Header */}
      <View style={pdfStyles.header}>
        <Text style={pdfStyles.headerTitle}>Payment Receipt</Text>
        <Text style={pdfStyles.headerSubtitle}>
          Order #{paymentDetails?._id?.slice(-8).toUpperCase()} •{" "}
          {formatDate(paymentDetails?.date)}
        </Text>
      </View>

      {/* Customer & Payment Info */}
      <View style={pdfStyles.section}>
        <View style={pdfStyles.infoRow}>
          <Text style={pdfStyles.infoLabel}>Customer</Text>
          <Text style={pdfStyles.infoValue}>
            {user?.displayName || "Guest"}
          </Text>
        </View>
        <View style={pdfStyles.infoRow}>
          <Text style={pdfStyles.infoLabel}>Email</Text>
          <Text style={pdfStyles.infoValue}>{paymentDetails?.email}</Text>
        </View>
        <View style={pdfStyles.infoRow}>
          <Text style={pdfStyles.infoLabel}>Transaction ID</Text>
          <Text style={pdfStyles.infoValue}>
            {paymentDetails?.transactionId || "N/A"}
          </Text>
        </View>
        <View style={pdfStyles.infoRow}>
          <Text style={pdfStyles.infoLabel}>Status</Text>
          <Text style={pdfStyles.infoValue}>
            {paymentDetails?.status?.toUpperCase() || "PENDING"}
          </Text>
        </View>
      </View>

      {/* Order Items */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Order Items</Text>
        <View style={pdfStyles.tableHeader}>
          <Text style={[pdfStyles.tableHeaderText, pdfStyles.colIndex]}>#</Text>
          <Text style={[pdfStyles.tableHeaderText, pdfStyles.colName]}>
            Item
          </Text>
          <Text style={[pdfStyles.tableHeaderText, pdfStyles.colQty]}>Qty</Text>
          <Text style={[pdfStyles.tableHeaderText, pdfStyles.colUnitPrice]}>
            Unit Price
          </Text>
          <Text style={[pdfStyles.tableHeaderText, pdfStyles.colPrice]}>
            Total
          </Text>
        </View>
        {orderedMenu.map((item, index) => (
          <View key={item._id} style={pdfStyles.tableRow}>
            <Text style={pdfStyles.colIndex}>{index + 1}</Text>
            <Text style={pdfStyles.colName}>{item.name}</Text>
            <Text style={pdfStyles.colQty}>
              {paymentDetails?.quantity?.[index] || 1}
            </Text>
            <Text style={pdfStyles.colUnitPrice}>
              {formatCurrency(item.price)}
            </Text>
            <Text style={[pdfStyles.infoValue, pdfStyles.colPrice]}>
              {formatCurrency(
                item.price * (paymentDetails?.quantity?.[index] || 1),
              )}
            </Text>
          </View>
        ))}
      </View>

      {/* Total */}
      <View style={pdfStyles.totalSection}>
        <Text style={pdfStyles.totalLabel}>Grand Total</Text>
        <Text style={pdfStyles.totalAmount}>
          {formatCurrency(paymentDetails?.price)}
        </Text>
      </View>

      {/* Footer */}
      <View style={pdfStyles.footer}>
        <Text style={pdfStyles.footerText}>
          Bistro Boss Restaurant • Thank you for your order!
        </Text>
      </View>
    </Page>
  </Document>
);

const SinglePaymentDetails = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [allFood] = useMenuData();
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatCurrency = useCallback((amount) => {
    if (!amount && amount !== 0) return "$0.00";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }, []);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }, []);

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        setLoading(true);
        const res = await axiosSecure.get(`/payment-history/${id}`);
        setPaymentDetails(res.data);
      } catch (err) {
        setError("Failed to load payment details.");
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentDetails();
  }, [axiosSecure, id]);

  const orderedMenu = React.useMemo(() => {
    const menuItemId = paymentDetails?.menuItemId || [];
    return menuItemId
      .map((itemId) => allFood.find((food) => food._id === itemId))
      .filter(Boolean);
  }, [paymentDetails, allFood]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !paymentDetails) {
    return (
      <div className="text-center py-20">
        <FiAlertCircle className="w-12 h-12 mx-auto text-red-500 mb-4" />
        <p className="text-gray-600 mb-4">{error || "Payment not found"}</p>
        <Link
          to="/dashboard/payment-history"
          className="text-amber-600 hover:underline"
        >
          ← Back to Payment History
        </Link>
      </div>
    );
  }

  const statusColor =
    paymentDetails?.status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <Helmet>
        <title>Payment #{id?.slice(-8).toUpperCase()} | Bistro Boss</title>
      </Helmet>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link
          to="/dashboard/payment-history"
          className="flex items-center gap-2 text-gray-600 hover:text-amber-600"
        >
          <FiArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </Link>

        <PDFDownloadLink
          document={
            <PaymentReceiptPDF
              paymentDetails={paymentDetails}
              orderedMenu={orderedMenu}
              user={user}
              formatCurrency={formatCurrency}
              formatDate={formatDate}
            />
          }
          fileName={`Receipt_${id?.slice(-8).toUpperCase()}.pdf`}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
        >
          {({ loading: pdfLoading }) =>
            pdfLoading ? (
              <span>Loading...</span>
            ) : (
              <>
                <FiDownload className="w-4 h-4" />
                <span>Download</span>
              </>
            )
          }
        </PDFDownloadLink>
      </div>

      {/* Receipt Card */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        {/* Title */}
        <div className="border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Payment Receipt</h1>
          <p className="text-gray-500 text-sm mt-1">
            Order #{id?.slice(-8).toUpperCase()} •{" "}
            {formatDate(paymentDetails?.date)}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6 text-sm">
          <div>
            <p className="text-gray-500">Customer</p>
            <p className="font-medium">{user?.displayName || "Guest"}</p>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium">{paymentDetails?.email}</p>
          </div>
          <div>
            <p className="text-gray-500">Transaction ID</p>
            <p className="font-mono text-xs">
              {paymentDetails?.transactionId || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Status</p>
            <span
              className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusColor}`}
            >
              {paymentDetails?.status?.charAt(0).toUpperCase() +
                paymentDetails?.status?.slice(1)}
            </span>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">Order Items</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="p-3 font-medium text-gray-600">#</th>
                  <th className="p-3 font-medium text-gray-600">Item</th>
                  <th className="p-3 font-medium text-gray-600 text-center">
                    Qty
                  </th>
                  <th className="p-3 font-medium text-gray-600 text-right">
                    Unit Price
                  </th>
                  <th className="p-3 font-medium text-gray-600 text-right">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {orderedMenu.map((item, index) => (
                  <tr key={item._id} className="border-b">
                    <td className="p-3 text-gray-500">{index + 1}</td>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-center">
                      {paymentDetails?.quantity?.[index] || 1}
                    </td>
                    <td className="p-3 text-right text-gray-600">
                      {formatCurrency(item.price)}
                    </td>
                    <td className="p-3 text-right font-medium">
                      {formatCurrency(
                        item.price * (paymentDetails?.quantity?.[index] || 1),
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center pt-4 border-t">
          <span className="font-semibold text-gray-800">Grand Total</span>
          <span className="text-2xl font-bold text-amber-600">
            {formatCurrency(paymentDetails?.price)}
          </span>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-gray-400 text-sm mt-6">
        Thank you for dining with Bistro Boss! 🍽️
      </p>
    </div>
  );
};

export default SinglePaymentDetails;
