
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Helmet } from "react-helmet-async";
import SectionIntro from "../../Shared/SectionIntro";
import { IoMdEye } from "react-icons/io";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Loading/Loading";

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  // Fetch payments using TanStack Query
  const {
    data: payments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["payment-history", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get("/payment-history", {
        params: { email: user?.email },
      });
      return res.data;
    },
    enabled: !!user?.email,
  });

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

  // Sort payments by date (latest first)
  const sortedPayments = [...payments].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  if (isLoading) return <Loading text="Loading payment history..." />;

  if (isError) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">
          Failed to load payment history. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Helmet>
        <title>Payment History | User - Bistro Boss</title>
      </Helmet>
      <SectionIntro
        title="Payment History"
        subtitle="Review your past transactions"
      />

      <div className="mt-6">
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="table table-zebra w-full">
            <thead className="bg-gradient-to-r from-amber-500 to-orange-500 text-white sticky top-0 z-10">
              <tr>
                <th className="text-center">#</th>
                <th>Email</th>
                <th>Price</th>
                <th>Date</th>
                <th className="text-center">Status</th>
                <th className="text-center">Details</th>
              </tr>
            </thead>
            <tbody>
              {sortedPayments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No payment history found
                  </td>
                </tr>
              ) : (
                sortedPayments.map((payment, index) => (
                  <tr key={payment._id} className="hover:bg-amber-50/50">
                    <th className="text-center">{index + 1}</th>
                    <td className="font-medium">{payment.email}</td>
                    <td className="font-semibold text-amber-600">
                      ${payment.price?.toFixed(2)}
                    </td>
                    <td>
                      {new Date(payment.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="text-center">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(payment.status)}`}
                      >
                        {payment.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <Link to={`/dashboard/payment-history/${payment._id}`}>
                        <button className="btn btn-ghost btn-sm hover:bg-amber-100 hover:text-amber-600 transition-colors">
                          <IoMdEye size={20} />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-gray-500 text-right">
          Total Payments:{" "}
          <span className="font-semibold text-gray-700">{payments.length}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
