import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Login from "../Login/Login";
import Register from "../Register/Regester";
import Profile from "../Profile/Profile";
import Home from "../Home/Home";
import ErrorPage from "../ErrorPage/ErrorPage";
import Contact from "../Contact/Contact";
import PrivateRoute from "../privateRoute/PrivateRoute";
import OurShop from "../OurShop/OurShop";
import OurMenus from "../Menu/OurMenus";
import UserHome from "../UserDashboard/UserHome/UserHome";
import Reservation from "../UserDashboard/Reservation/Reservation";
import PaymentHistory from "../UserDashboard/PaymentHistory/PaymentHistory";
import MyCart from "../UserDashboard/MyCart/MyCart";
import AddReview from "../UserDashboard/AddReview/AddReview";
import MyBooking from "../UserDashboard/MyBooking/MyBooking";
import DashboardLayout from "../MainLayout/DashboardLayout";
import AllUsers from "../AdminDashboard/AllUser/AllUsers";
import AddItems from "../AdminDashboard/AddItem/AddItems";
import ManageItems from "../AdminDashboard/ManageItem/ManageItems";
import AdminHome from "../AdminDashboard/Admin/AdminHome";
import AdminRoute from "../privateRoute/AdminRoute";
import UpdateItem from "../AdminDashboard/ManageItem/UpdateItem";
import Payment from "../UserDashboard/Payment/Payment";
import SinglePaymentDetails from "../UserDashboard/PaymentHistory/SinglePaymentDetails";
import ManageOrder from "../AdminDashboard/ManageBooking/ManageOrder";
import OfferedFood from "../OfferedFood/OfferedFood";
import ContactInfo from "../AdminDashboard/ContuctInfo/ContuctInfo";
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
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/offers",
        element: <OfferedFood />,
      },
      {
        path: "/contact",
        element: (
          <PrivateRoute>
            <Contact />
          </PrivateRoute>
        ),
      },
      {
        path: "/our-shop/:category",
        element: <OurShop />,
      },
      {
        path: "/our-shop",
        element: <OurShop />,
      },
      {
        path: "/our-menu",
        element: <OurMenus />,
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: "/dashboard/user-home",
        element: <UserHome />,
      },
      {
        path: "reservation",
        element: <Reservation />,
      },
      {
        path: "payment",
        element: <Payment />,
      },
      {
        path: "payment-history",
        element: <PaymentHistory />,
      },
      {
        path: "payment-history/:id",
        element: <SinglePaymentDetails />,
      },
      {
        path: "my-cart",
        element: <MyCart />,
      },
      {
        path: "add-review",
        element: <AddReview />,
      },
      {
        path: "my-booking",
        element: <MyBooking />,
      },

      //admin routes
      {
        path: "all-users",
        element: (
          <AdminRoute>
            <AllUsers />
          </AdminRoute>
        ),
      },
      {
        path: "add-item",
        element: (
          <AdminRoute>
            <AddItems />
          </AdminRoute>
        ),
      },
      {
        path: "manage-items",
        element: (
          <AdminRoute>
            <ManageItems />
          </AdminRoute>
        ),
      },
      {
        path: "update-item/:id",
        element: (
          <AdminRoute>
            <UpdateItem />
          </AdminRoute>
        ),
      },
      {
        path: "manage-order",
        element: (
          <AdminRoute>
            <ManageOrder />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/admin-home",
        element: (
          <AdminRoute>
            <AdminHome />
          </AdminRoute>
        ),
      },
      {
        path: "admin-contact",
        element: (
          <AdminRoute>
            <ContactInfo />
          </AdminRoute>
        ),
      },
    ],
  },
]);
