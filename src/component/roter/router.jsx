import React, { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Home from "../Home/Home";
import ErrorPage from "../ErrorPage/ErrorPage";
import PrivateRoute from "../privateRoute/PrivateRoute";
import AdminRoute from "../privateRoute/AdminRoute";
import UserRoute from "../privateRoute/UserRoute";
import SuperAdminRoute from "../privateRoute/SuperAdminRoute";
import Loading from "../Loading/Loading";

// Lazy-loaded pages for route-level code splitting
const Login = lazy(() => import("../Login/Login"));
const Register = lazy(() => import("../Register/Regester"));
const Profile = lazy(() => import("../Profile/Profile"));
const Contact = lazy(() => import("../Contact/Contact"));
const OurShop = lazy(() => import("../OurShop/OurShop"));
const OurMenus = lazy(() => import("../Menu/OurMenus"));

const DashboardLayout = lazy(() => import("../MainLayout/DashboardLayout"));
const UserHome = lazy(() => import("../UserDashboard/UserHome/UserHome"));
const Reservation = lazy(() =>
  import("../UserDashboard/Reservation/Reservation"),
);
const PaymentHistory = lazy(() =>
  import("../UserDashboard/PaymentHistory/PaymentHistory"),
);
const MyCart = lazy(() => import("../UserDashboard/MyCart/MyCart"));
const AddReview = lazy(() => import("../UserDashboard/AddReview/AddReview"));
const MyBooking = lazy(() => import("../UserDashboard/MyBooking/MyBooking"));
const Payment = lazy(() => import("../UserDashboard/Payment/Payment"));
const SinglePaymentDetails = lazy(() =>
  import("../UserDashboard/PaymentHistory/SinglePaymentDetails"),
);

const AllUsers = lazy(() => import("../AdminDashboard/AllUser/AllUsers"));
const AddItems = lazy(() => import("../AdminDashboard/AddItem/AddItems"));
const ManageItems = lazy(() =>
  import("../AdminDashboard/ManageItem/ManageItems"),
);
const ManageBookings = lazy(() =>
  import("../AdminDashboard/ManageBooking/ManageBookings"),
);
const AdminHome = lazy(() => import("../AdminDashboard/Admin/AdminHome"));
const UpdateItem = lazy(() =>
  import("../AdminDashboard/ManageItem/UpdateItem"),
);
const ManageOrders = lazy(() =>
  import("../AdminDashboard/ManageOrders/ManageOrders"),
);
const ReadyOrders = lazy(() =>
  import("../AdminDashboard/ManageOrders/ReadyOrders"),
);
const CompletedOrders = lazy(() =>
  import("../AdminDashboard/ManageOrders/CompletedOrders"),
);
const ManageCoupons = lazy(() =>
  import("../AdminDashboard/ManageCoupons/ManageCoupons"),
);
const BranchSettings = lazy(() =>
  import("../AdminDashboard/BranchSettings/BranchSettings"),
);
const PosOrder = lazy(() =>
  import("../AdminDashboard/PosOrder/PosOrder"),
);
const SuperAdminHome = lazy(() =>
  import("../SuperAdmin/SuperAdminHome"),
);
const ManageBranches = lazy(() =>
  import("../SuperAdmin/ManageBranches"),
);
const ContactMessages = lazy(() =>
  import("../AdminDashboard/ContactMessages/ContactMessages"),
);
const MyWishlist = lazy(() =>
  import("../UserDashboard/Wishlist/MyWishlist"),
);

const withSuspense = (node) => (
  <Suspense fallback={<Loading text="Loading page..." />}>{node}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: <PrivateRoute>{withSuspense(<Profile />)}</PrivateRoute>,
      },
      {
        path: "/contact",
        element: withSuspense(<Contact />),
      },
      {
        path: "/our-shop/:category",
        element: withSuspense(<OurShop />),
      },
      {
        path: "/our-shop",
        element: withSuspense(<OurShop />),
      },
      {
        path: "/our-menu",
        element: withSuspense(<OurMenus />),
      },
      {
        path: "/:branchSlug",
        element: <Home />,
      },
    ],
  },
  {
    path: "login",
    element: withSuspense(<Login />),
  },
  {
    path: "register",
    element: withSuspense(<Register />),
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
  {
    path: "/dashboard",
    element: <PrivateRoute>{withSuspense(<DashboardLayout />)}</PrivateRoute>,
    children: [
      {
        path: "/dashboard/user-home",
        element: <UserRoute>{withSuspense(<UserHome />)}</UserRoute>,
      },
      {
        path: "reservation",
        element: <UserRoute>{withSuspense(<Reservation />)}</UserRoute>,
      },
      {
        path: "payment",
        element: <UserRoute>{withSuspense(<Payment />)}</UserRoute>,
      },
      {
        path: "payment-history",
        element: <UserRoute>{withSuspense(<PaymentHistory />)}</UserRoute>,
      },
      {
        path: "payment-history/:id",
        element: withSuspense(<SinglePaymentDetails />),
      },
      {
        path: "my-cart",
        element: <UserRoute>{withSuspense(<MyCart />)}</UserRoute>,
      },
      {
        path: "add-review",
        element: <UserRoute>{withSuspense(<AddReview />)}</UserRoute>,
      },
      {
        path: "my-booking",
        element: <UserRoute>{withSuspense(<MyBooking />)}</UserRoute>,
      },
      {
        path: "my-wishlist",
        element: <UserRoute>{withSuspense(<MyWishlist />)}</UserRoute>,
      },

      // Admin routes
      {
        path: "all-users",
        element: <SuperAdminRoute>{withSuspense(<AllUsers />)}</SuperAdminRoute>,
      },
      {
        path: "add-item",
        element: <AdminRoute>{withSuspense(<AddItems />)}</AdminRoute>,
      },
      {
        path: "manage-items",
        element: <AdminRoute>{withSuspense(<ManageItems />)}</AdminRoute>,
      },
      {
        path: "update-item/:id",
        element: <AdminRoute>{withSuspense(<UpdateItem />)}</AdminRoute>,
      },
      {
        path: "manage-bookings",
        element: <AdminRoute>{withSuspense(<ManageBookings />)}</AdminRoute>,
      },
      {
        path: "manage-orders",
        element: <AdminRoute>{withSuspense(<ManageOrders />)}</AdminRoute>,
      },
      {
        path: "ready-orders",
        element: <AdminRoute>{withSuspense(<ReadyOrders />)}</AdminRoute>,
      },
      {
        path: "completed-orders",
        element: <AdminRoute>{withSuspense(<CompletedOrders />)}</AdminRoute>,
      },
      {
        path: "manage-coupons",
        element: <AdminRoute>{withSuspense(<ManageCoupons />)}</AdminRoute>,
      },
      {
        path: "branch-settings",
        element: <AdminRoute>{withSuspense(<BranchSettings />)}</AdminRoute>,
      },
      {
        path: "pos-order",
        element: <AdminRoute>{withSuspense(<PosOrder />)}</AdminRoute>,
      },
      {
        path: "contact-messages",
        element: <AdminRoute>{withSuspense(<ContactMessages />)}</AdminRoute>,
      },
      {
        path: "/dashboard/admin-home",
        element: <AdminRoute>{withSuspense(<AdminHome />)}</AdminRoute>,
      },

      // Main Admin (Super Admin / Semi-SaaS) routes
      {
        path: "super-admin",
        element: <SuperAdminRoute>{withSuspense(<SuperAdminHome />)}</SuperAdminRoute>,
      },
      {
        path: "manage-branches",
        element: <SuperAdminRoute>{withSuspense(<ManageBranches />)}</SuperAdminRoute>,
      },
    ],
  },
]);
