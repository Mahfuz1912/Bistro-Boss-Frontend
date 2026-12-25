import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaListUl,
  FaUsers,
  FaCalendarAlt,
  FaShoppingCart,
  FaHeart,
  FaClipboardList,
  FaInbox,
  FaCheckCircle,
  FaArchive,
  FaTag,
  FaStore,
  FaChartBar,
  FaCashRegister,
} from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import { FaBook } from "react-icons/fa6";
import { GiWallet } from "react-icons/gi";
import { TbMessageStar } from "react-icons/tb";
import { BsCalendar2DateFill } from "react-icons/bs";
import { FaListOl } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { GrMail } from "react-icons/gr";
import useRole from "../../../hooks/useRole";
import useCartItem from "../../../hooks/useCartItem";
import usePreferences from "../../../hooks/usePreferences";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const SideBar = ({ onNavigate }) => {
  const { isAdmin, isSuperAdmin } = useRole();
  const [cartsItem] = useCartItem();
  const { t } = usePreferences();
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: myBranch } = useQuery({
    queryKey: ["myBranch", user?.email],
    enabled:
      isAdmin &&
      !isSuperAdmin &&
      !authLoading &&
      !!user?.email &&
      !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches/my-branch");
      return res.data;
    },
  });

  const totalCartCount = cartsItem.reduce(
    (sum, item) => sum + (parseInt(item.quantity, 10) || 1),
    0,
  );

  const navStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
      isActive
        ? "bg-white text-[#BB8506] shadow-md"
        : "text-white hover:bg-[#BB8506]/40"
    }`;

  return (
    <div className="font-main">
      <div className="text-center mb-8 font-bold text-gray-900">
        <p className="text-2xl tracking-wide uppercase">Nawab's Bistro</p>
        <p className="text-sm tracking-[0.3em] uppercase opacity-80">
          Restaurant
        </p>
        {isAdmin && myBranch?.name && (
          <p className="mt-2 inline-block bg-black/15 text-gray-900 px-3 py-1 rounded-full text-[11px] font-inter font-semibold tracking-normal">
            {myBranch.location || myBranch.name}
          </p>
        )}
      </div>

      <ul className="space-y-2 menu font-semibold uppercase text-sm">
        {isSuperAdmin ? (
          <>
            <li>
              <NavLink
                to="/dashboard/super-admin"
                end
                className={navStyle}
                onClick={onNavigate}
              >
                <FaChartBar /> Platform Analytics
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-branches"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaStore /> Manage Branches
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/all-users"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaUsers /> All Users
              </NavLink>
            </li>
          </>
        ) : isAdmin ? (
          <>
            <li>
              <NavLink
                to="/dashboard/admin-home"
                end
                className={navStyle}
                onClick={onNavigate}
              >
                <FaHome /> {t("adminDashboard")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/pos-order"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaCashRegister /> Counter Order (POS)
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/add-item"
                className={navStyle}
                onClick={onNavigate}
              >
                <ImSpoonKnife /> {t("addItems")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-items"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaListUl /> {t("manageItems")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-bookings"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaBook /> {t("manageBookings")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-orders"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaClipboardList /> {t("manageOrders")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/ready-orders"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaCheckCircle /> {t("readyOrders")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/completed-orders"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaArchive /> {t("deliveredFailed")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-coupons"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaTag /> {t("manageCoupons")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/contact-messages"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaInbox /> Messages
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/branch-settings"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaStore /> Branch Info
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink
                to="/dashboard/user-home"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaHome /> User Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/reservation"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaCalendarAlt /> Reservation
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/payment-history"
                className={navStyle}
                onClick={onNavigate}
              >
                <GiWallet /> Payment History
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/my-cart"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaShoppingCart /> My Cart
                <span className="badge badge-sm bg-black/70 text-white border-none ml-auto">
                  {totalCartCount}
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/add-review"
                className={navStyle}
                onClick={onNavigate}
              >
                <TbMessageStar /> Add Review
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/my-booking"
                className={navStyle}
                onClick={onNavigate}
              >
                <BsCalendar2DateFill /> My Booking
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/my-wishlist"
                className={navStyle}
                onClick={onNavigate}
              >
                <FaHeart /> My Wishlist
              </NavLink>
            </li>
          </>
        )}

        <div className="border-t border-white/60 my-3"></div>

        <li>
          <NavLink to="/" className={navStyle} onClick={onNavigate}>
            <FaHome /> {t("home")}
          </NavLink>
        </li>
        <li>
          <NavLink to="/our-menu" className={navStyle} onClick={onNavigate}>
            <FaListOl /> {t("menu")}
          </NavLink>
        </li>
        <li>
          <NavLink to="/our-shop" className={navStyle} onClick={onNavigate}>
            <RiShoppingBag4Fill /> {t("shop")}
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={navStyle} onClick={onNavigate}>
            <GrMail /> {t("contact")}
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;
