import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ImSpoonKnife } from "react-icons/im";
import { FaShoppingCart, FaReceipt } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../Loading/Loading";
import { Helmet } from "react-helmet-async";

const UserHome = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: statsData, isLoading } = useQuery({
    queryKey: ["userStats", user?.email],
    enabled: !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/user-stats");
      return res.data;
    },
  });

  if (isLoading) {
    return <Loading fullScreen={false} text="Loading your dashboard..." />;
  }

  const stats = [
    {
      id: 1,
      icon: <ImSpoonKnife />,
      value: statsData?.menuCount ?? 0,
      label: "Menu Dishes",
      gradient: "from-purple-600 to-pink-400",
    },
    {
      id: 2,
      icon: <FaShoppingCart />,
      value: statsData?.cartCount ?? 0,
      label: "Items in Cart",
      gradient: "from-amber-500 to-yellow-400",
    },
    {
      id: 3,
      icon: <FaReceipt />,
      value: statsData?.ordersCount ?? 0,
      label: "Completed Orders",
      gradient: "from-rose-500 to-pink-400",
    },
  ];

  const avatarSrc =
    user?.photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.displayName || user?.email || "User",
    )}&background=D1A054&color=ffffff&size=256`;

  return (
    <div className="my-6 sm:my-10 mx-2 sm:mx-5 font-main">
      <Helmet>
        <title>User Home | Nawab's Bistro</title>
      </Helmet>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-gray-800">
        Hi, Welcome Back!
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`flex items-center gap-5 p-6 sm:p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.02] bg-linear-to-r ${stat.gradient} text-white`}
          >
            <div className="text-4xl sm:text-5xl shrink-0">{stat.icon}</div>
            <div className="flex flex-col">
              <span className="font-bold text-3xl sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-base sm:text-lg font-medium opacity-90 font-inter">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Profile & Activity */}
      <div className="mt-10 flex flex-col md:flex-row gap-6">
        {/* Profile Card */}
        <div className="flex flex-col items-center justify-center bg-white shadow-lg rounded-xl p-8 w-full md:w-1/2">
          <img
            className="w-36 h-36 rounded-full ring-4 ring-[#D1A054] mb-4 object-cover"
            src={avatarSrc}
            alt={user?.displayName || "User avatar"}
          />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
            {user?.displayName || "Valued Guest"}
          </h2>
          <p className="text-gray-500 text-sm font-inter mt-1">{user?.email}</p>
        </div>

        {/* Activity Card */}
        <div className="bg-amber-50 shadow-lg rounded-xl p-8 w-full md:w-1/2 flex flex-col justify-center gap-4 font-inter">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2 font-main">
            Your Activity
          </h2>
          <div className="flex justify-between text-gray-700 font-medium border-b border-amber-200 pb-2">
            <span>Orders:</span>
            <span className="font-bold">{statsData?.ordersCount ?? 0}</span>
          </div>
          <div className="flex justify-between text-gray-700 font-medium border-b border-amber-200 pb-2">
            <span>Reviews:</span>
            <span className="font-bold">{statsData?.reviewsCount ?? 0}</span>
          </div>
          <div className="flex justify-between text-gray-700 font-medium border-b border-amber-200 pb-2">
            <span>Bookings:</span>
            <span className="font-bold">{statsData?.bookingsCount ?? 0}</span>
          </div>
          <div className="flex justify-between text-gray-700 font-medium border-b border-amber-200 pb-2">
            <span>Cart Items:</span>
            <span className="font-bold">{statsData?.cartCount ?? 0}</span>
          </div>
          <div className="flex justify-between text-gray-700 font-medium">
            <span>Total Paid:</span>
            <span className="font-bold text-[#BB8506]">
              ৳{parseFloat(statsData?.totalSpent || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
