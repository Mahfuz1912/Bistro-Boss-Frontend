import { GiWallet } from "react-icons/gi";
import { BsShop } from "react-icons/bs";
import useAuth from "../../../hooks/useAuth";
import CategoryAreaChart from "./Chart/CategoryAreaChart";
import CategoryPieChart from "./Chart/CategoryPieChart";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMenuData } from "../../../hooks/useMenuData";
import useUsersData from "../../../hooks/useUsersData";
import { AiFillProduct } from "react-icons/ai";
import { TbTruckDelivery } from "react-icons/tb";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Loading/Loading";
import { Helmet } from "react-helmet-async";

const AdminHome = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [allFood] = useMenuData();
  const [users] = useUsersData();

  // Fetch category order count using TanStack Query
  const { data: categoryOrderCount = [], isLoading: isCategoryLoading } =
    useQuery({
      queryKey: ["category-order-count"],
      queryFn: async () => {
        const res = await axiosSecure.get("/category-order-count");
        return res.data;
      },
    });

  // Fetch orders using TanStack Query
  const { data: orders = [], isLoading: isOrdersLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/orders");
      return res.data;
    },
  });

  const pieData = categoryOrderCount.map((item) => ({
    name: item.category,
    value: item.orderCount,
  }));

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.price || 0),
    0,
  );

  const stats = [
    {
      id: 1,
      icon: <GiWallet />,
      value: `$${totalRevenue.toFixed(2)}`,
      label: "Revenue",
      gradient: "from-purple-500 to-pink-300",
    },
    {
      id: 2,
      icon: <BsShop />,
      value: users?.length || 0,
      label: "Customers",
      gradient: "from-yellow-400 to-amber-200",
    },
    {
      id: 3,
      icon: <AiFillProduct />,
      value: allFood?.length || 0,
      label: "Products",
      gradient: "from-pink-500 to-rose-200",
    },
    {
      id: 4,
      icon: <TbTruckDelivery />,
      value: orders.length,
      label: "Orders",
      gradient: "from-[rgba(106,174,255,1)] to-[rgba(182,11,246,1)]",
    },
  ];

  if (isCategoryLoading || isOrdersLoading) {
    return <Loading text="Loading dashboard..." />;
  }

  return (
    <div className="my-10 mx-5 font-main">
      <Helmet>
        <title>Admin Home | Admin - Bistro Boss</title>
      </Helmet>
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
        Hi, Welcome Mr Admin {user?.displayName}!
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <CategoryAreaChart data={categoryOrderCount} />
        <CategoryPieChart data={pieData} />
      </div>
    </div>
  );
};

export default AdminHome;
