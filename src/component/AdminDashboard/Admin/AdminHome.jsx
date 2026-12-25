import React from "react";
import { useQuery } from "@tanstack/react-query";
import { GiWallet } from "react-icons/gi";
import { FaUsers, FaShoppingBag } from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import CategoryAreaChart from "./Chart/CategoryAreaChart";
import CategoryPieChart from "./Chart/CategoryPieChart";
import Loading from "../../Loading/Loading";
import { Helmet } from "react-helmet-async";

const AdminHome = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: statsData, isLoading, isError } = useQuery({
    queryKey: ["adminStats", user?.email],
    enabled: !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/admin-stats");
      return res.data;
    },
  });

  const { data: myBranch } = useQuery({
    queryKey: ["myBranch", user?.email],
    enabled: !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches/my-branch");
      return res.data;
    },
  });

  if (isLoading) {
    return <Loading fullScreen={false} text="Loading dashboard metrics..." />;
  }

  const chartData = statsData?.categoryStats || [];
  const pieData = chartData.map((item) => ({
    name: item.category,
    value: item.sold,
  }));
  const monthlyRevenue = statsData?.monthlyRevenue || [];
  const topItems = statsData?.topItems || [];

  const stats = [
    {
      id: 1,
      icon: <GiWallet />,
      value: `$${parseFloat(statsData?.revenue || 0).toFixed(2)}`,
      label: "Revenue",
      gradient: "from-purple-600 to-pink-400",
    },
    {
      id: 2,
      icon: <FaUsers />,
      value: statsData?.users ?? 0,
      label: "Customers",
      gradient: "from-amber-500 to-yellow-400",
    },
    {
      id: 3,
      icon: <ImSpoonKnife />,
      value: statsData?.menuItems ?? 0,
      label: "Menu Items",
      gradient: "from-rose-500 to-pink-400",
    },
    {
      id: 4,
      icon: <FaShoppingBag />,
      value: statsData?.orders ?? 0,
      label: "Orders",
      gradient: "from-sky-500 to-indigo-500",
    },
  ];

  return (
    <div className="my-6 sm:my-10 mx-2 sm:mx-5 font-main">
      <Helmet>
        <title>Admin Home | Bistro Boss</title>
      </Helmet>

      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            {myBranch?.name || "Bistro Boss Restaurant"}
          </h1>
          <p className="text-sm text-gray-500 font-inter mt-1">
            {myBranch?.location ? `${myBranch.location} · ` : ""}
            Branch Admin: {user?.displayName || user?.email}
          </p>
        </div>
        {myBranch && (
          <span
            className={`badge badge-lg font-inter font-semibold text-white border-none gap-2 ${
              myBranch.isOpen === false ? "bg-red-600" : "bg-emerald-600"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full bg-white ${
                myBranch.isOpen === false ? "" : "animate-pulse"
              }`}
            />
            {myBranch.isOpen === false ? "CLOSED" : "OPEN"}
          </span>
        )}
      </div>

      {isError && (
        <div className="alert alert-error mb-6 text-sm font-inter">
          Failed to load live dashboard metrics. Please refresh the page.
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`flex items-center gap-5 p-6 sm:p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.02] bg-linear-to-r ${stat.gradient} text-white`}
          >
            <div className="text-4xl sm:text-5xl shrink-0">{stat.icon}</div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-3xl sm:text-4xl truncate">
                {stat.value}
              </span>
              <span className="text-base sm:text-lg font-medium opacity-90 font-inter">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Cash vs Card Revenue Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 font-inter">
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-emerald-500 flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-600 uppercase">
            Cash Revenue (POS)
          </span>
          <span className="text-xl font-bold text-emerald-600">
            ${parseFloat(statsData?.cashRevenue || 0).toFixed(2)}
          </span>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-indigo-500 flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-600 uppercase">
            Card Revenue (Stripe)
          </span>
          <span className="text-xl font-bold text-indigo-600">
            ${parseFloat(statsData?.cardRevenue || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Real Monthly Revenue Trend + Top Selling Items */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold text-gray-700 mb-4 text-center font-inter">
            Monthly Revenue Trend
          </h2>
          {monthlyRevenue.length === 0 ? (
            <p className="text-center text-gray-500 py-16 font-inter">
              No completed orders yet.
            </p>
          ) : (
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(val) => [`$${val}`, "Revenue"]} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#D1A054"
                    fill="#D1A054"
                    fillOpacity={0.25}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl shadow font-inter">
          <h2 className="text-lg font-bold text-gray-700 mb-4 text-center">
            Top Selling Dishes
          </h2>
          {topItems.length === 0 ? (
            <p className="text-center text-gray-500 py-16">
              Top sellers will appear after orders are placed.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr className="text-gray-600">
                    <th>#</th>
                    <th>Dish</th>
                    <th className="text-center">Qty Sold</th>
                    <th className="text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {topItems.map((item, idx) => (
                    <tr key={item.name}>
                      <th>{idx + 1}</th>
                      <td className="font-medium">{item.name}</td>
                      <td className="text-center">{item.quantity}</td>
                      <td className="text-right text-[#BB8506] font-semibold">
                        ${parseFloat(item.revenue || 0).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Category Charts */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-4 sm:p-6 rounded-xl shadow">
        <div>
          <h2 className="text-lg font-bold text-gray-700 mb-4 text-center font-inter">
            Menu Items by Category
          </h2>
          <CategoryAreaChart data={chartData} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-700 mb-4 text-center font-inter">
            Category Distribution
          </h2>
          <CategoryPieChart data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
