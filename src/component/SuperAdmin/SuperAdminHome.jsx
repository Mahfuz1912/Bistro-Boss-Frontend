import React from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  FaStore,
  FaShoppingBag,
  FaPercentage,
  FaHourglassHalf,
} from "react-icons/fa";
import { GiWallet } from "react-icons/gi";
import SectionIntro from "../Shared/SectionIntro";
import Loading from "../Loading/Loading";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const SuperAdminHome = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["superAdminAnalytics", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/super-admin/analytics");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <Loading fullScreen={false} text="Loading platform analytics..." />
    );
  }

  const summary = data?.summary || {};
  const branches = data?.branches || [];

  const cards = [
    {
      id: 1,
      icon: <GiWallet />,
      value: `৳${parseFloat(summary.totalRevenue || 0).toFixed(2)}`,
      label: "Total Revenue",
      gradient: "from-indigo-600 to-purple-500",
    },
    {
      id: 2,
      icon: <FaPercentage />,
      value: `৳${parseFloat(summary.totalCommission || 0).toFixed(2)}`,
      label: "Platform Commission",
      gradient: "from-amber-500 to-yellow-400",
    },
    {
      id: 3,
      icon: <FaShoppingBag />,
      value: summary.totalOrders ?? 0,
      label: "Total Orders",
      gradient: "from-emerald-600 to-teal-400",
    },
    {
      id: 4,
      icon: <FaStore />,
      value: summary.approvedBranches ?? 0,
      label: "Active Branches",
      gradient: "from-sky-600 to-blue-400",
    },
    {
      id: 5,
      icon: <FaHourglassHalf />,
      value: summary.pendingBranches ?? 0,
      label: "Pending Requests",
      gradient: "from-rose-500 to-pink-400",
    },
  ];

  const chartData = branches.map((b) => ({
    name: b.location || b.name,
    Revenue: b.grossRevenue,
    Commission: b.platformCommission,
  }));

  return (
    <div className="font-inter">
      <Helmet>
        <title>Platform Analytics | Main Admin - Nawab's Bistro</title>
      </Helmet>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <SectionIntro
          title="Main Admin Analytics"
          subtitle="All Branches Sales & Revenue"
        />
        <Link
          to="/dashboard/manage-branches"
          className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
        >
          <FaStore /> Manage Branches
        </Link>
      </div>

      {isError && (
        <div className="alert alert-error mb-6 text-sm">
          Failed to load platform analytics. Please refresh.
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`rounded-xl shadow-lg p-5 text-white bg-linear-to-r ${card.gradient} flex items-center gap-4`}
          >
            <div className="text-3xl shrink-0">{card.icon}</div>
            <div className="min-w-0">
              <p className="font-bold text-2xl truncate">{card.value}</p>
              <p className="text-xs opacity-90">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Comparison Chart */}
      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 font-main">
          Revenue &amp; Commission by Branch
        </h2>
        {chartData.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            No branches registered yet.
          </p>
        ) : (
          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(val) => [`৳${val}`, ""]} />
                <Legend />
                <Bar dataKey="Revenue" fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="Commission"
                  fill="#D1A054"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Branch-by-Branch Accounting Table */}
      <div className="bg-white rounded-xl shadow border border-gray-200 mt-8 overflow-x-auto">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800 font-main">
            Branch Sales &amp; Revenue Breakdown
          </h2>
          <span className="text-xs text-gray-500">
            {branches.length} total branch(es)
          </span>
        </div>
        <table className="table table-zebra w-full">
          <thead className="bg-[#1F2937] text-white uppercase text-xs">
            <tr>
              <th>#</th>
              <th>Branch &amp; Location</th>
              <th>Branch Admin Email</th>
              <th className="text-center">Orders</th>
              <th className="text-right">Gross Revenue</th>
              <th className="text-right">Commission</th>
              <th className="text-right">Branch Net</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch, idx) => (
              <tr key={branch._id}>
                <th>{idx + 1}</th>
                <td>
                  <p className="font-semibold text-gray-800">{branch.name}</p>
                  <p className="text-xs text-gray-500">{branch.location}</p>
                </td>
                <td className="text-sm">{branch.ownerEmail}</td>
                <td className="text-center font-semibold">
                  {branch.ordersCount}
                </td>
                <td className="text-right font-semibold text-indigo-600">
                  ৳{parseFloat(branch.grossRevenue || 0).toFixed(2)}
                </td>
                <td className="text-right font-semibold text-[#BB8506]">
                  ৳{parseFloat(branch.platformCommission || 0).toFixed(2)}{" "}
                  <span className="text-[11px] text-gray-400">
                    ({branch.commissionRate}%)
                  </span>
                </td>
                <td className="text-right font-semibold text-emerald-600">
                  ৳{parseFloat(branch.netPayout || 0).toFixed(2)}
                </td>
                <td className="text-center">
                  <span
                    className={`badge badge-sm capitalize text-white border-none ${
                      branch.status === "approved"
                        ? "bg-emerald-500"
                        : branch.status === "suspended"
                        ? "bg-red-500"
                        : "bg-amber-500"
                    }`}
                  >
                    {branch.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SuperAdminHome;
