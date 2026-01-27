import React, { useEffect, useState } from "react";
import { GiWallet } from "react-icons/gi";
import { BsShop } from "react-icons/bs";
import { RiOrderPlayFill } from "react-icons/ri";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMenuData } from "../../../hooks/useMenuData";
import { Link } from "react-router-dom";

const UserHome = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [allFood] = useMenuData();
  const [reviewlength, setReviewLength] = useState(0);
  const [paymentInfo, setPaymentInfo] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    // You can fetch user-specific data here if needed
    axiosSecure.get("/reviews/" + user?.email).then((response) => {
      // Handle the response data
      console.log(response.data);
      setReviewLength(response.data.length);
    });

    axiosSecure
      .get("/payment-history", {
        params: { email: user?.email },
      })
      .then((response) => {
        console.log("Payment History Data:", response.data);
        setPaymentInfo(response.data);
        setMenuItems(response.data);
      });
  }, [axiosSecure, user?.email]);

  const totalpayments = paymentInfo.reduce(
    (sum, payment) => sum + (payment.price || 0),
    0,
  );
  const totalOrder = menuItems.map((item) => item.menuItemId.length);
  const orderCount = totalOrder.reduce((sum, count) => sum + count, 0);
  // console.log("Total Payments:", totalpayments);
  // console.log("Total Orders:", orderCount);

  const stats = [
    {
      id: 1,
      icon: <GiWallet />,
      value: `$${totalpayments.toFixed(2)}`,
      label: "Total Payments",
      gradient: "from-purple-500 to-pink-300",
    },
    {
      id: 2,
      icon: <RiOrderPlayFill />,
      value: orderCount,
      label: "Orders",
      gradient: "from-yellow-400 to-amber-200",
    },
    {
      id: 3,
      icon: <BsShop />,
      value: allFood?.length || 0,
      label: "Menu Items",
      gradient: "from-pink-500 to-rose-200",
    },
  ];

  return (
    <div className="my-10 mx-5 font-main">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
        Hi, Welcome Back!
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`flex items-center gap-6 p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 bg-linear-to-r ${stat.gradient} text-white`}
          >
            <div className="text-5xl">{stat.icon}</div>
            <div className="flex flex-col">
              <span className="font-bold text-4xl">{stat.value}</span>
              <span className="text-lg font-medium opacity-90">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Profile & Activity */}
      <div className="mt-12 flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center bg-white shadow-lg rounded-xl p-8 w-full md:w-1/2">
          <img
            className="w-40 h-40 rounded-full ring-4 ring-amber-500 mb-4 object-cover"
            src={user?.photoURL}
            alt={user?.displayName}
          />
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            {user?.displayName}
          </h1>
          <Link
            to="/profile"
            className="text-yellow-500 font-bold hover:underline hover:text-black"
          >
            View Profile
          </Link>
        </div>

        {/* Activity Card */}
        <div className="bg-yellow-50 shadow-lg rounded-xl p-8 w-full md:w-1/2 flex flex-col gap-4">
          <h1 className="text-2xl font-extrabold text-gray-700 mb-4">
            Your Activity
          </h1>
          <div className="flex justify-between text-gray-600 font-medium">
            <span>Orders:</span>
            <span>{orderCount}</span>
          </div>
          <div className="flex justify-between text-gray-600 font-medium">
            <span>Reviews:</span>
            <span>{reviewlength}</span>
          </div>
          {/* <div className="flex justify-between text-gray-600 font-medium">
            <span>Booking:</span>
            <span>5</span>
          </div> */}
          <div className="flex justify-between text-gray-600 font-medium">
            <span>Payments:</span>
            <span>${totalpayments.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
