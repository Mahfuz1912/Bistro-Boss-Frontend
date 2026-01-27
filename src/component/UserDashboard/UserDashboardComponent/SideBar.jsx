import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaListUl,
  FaUsers,
  FaCalendarAlt,
  FaShoppingCart,
} from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import { FaBook } from "react-icons/fa6";
import { GiWallet } from "react-icons/gi";
import { TbMessageStar } from "react-icons/tb";
import { BsCalendar2DateFill } from "react-icons/bs";
import { FaListOl } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { GrMail } from "react-icons/gr";
import useAdmin from "../../../hooks/useAdmin";
import useCartItem from "../../../hooks/useCartItem";

const SideBar = () => {
  const [isAdmin] = useAdmin();
  const [cartsItem] = useCartItem();


  const navStyle = ({ isActive }) =>
    `flex items-center gap-4 px-4 py-2 rounded-lg transition-all
     ${
       isActive
         ? "bg-white text-[#BB8506] shadow-md"
         : "text-white hover:bg-[#BB8506]/40"
     }`;

  return (
    <div className="font-main">
      <div className="text-center mb-8 font-bold">
        <h1 className="text-3xl">Bistro Boss</h1>
        <h1 className="text-2xl">Restaurant</h1>
      </div>

      <ul className="space-y-3 menu font-semibold uppercase">
        {isAdmin ? (
          <>
            <li>
              <NavLink to="/dashboard/admin-home" end className={navStyle}>
                <FaHome /> Admin Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/add-item" className={navStyle}>
                <ImSpoonKnife /> Add Items
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/manage-items" className={navStyle}>
                <FaListUl /> Manage Items
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/manage-order" className={navStyle}>
                <FaBook /> Manage Order
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/all-users" className={navStyle}>
                <FaUsers /> All Users
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard/admin-contact" className={navStyle}>
                <FaCalendarAlt /> Contact
              </NavLink>
            </li>

             <div className="border-t border-white my-4"></div>

            <li>
              <NavLink to="/dashboard/user-home" className={navStyle}>
                <FaHome /> User Home
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/dashboard/reservation" className={navStyle}>
                <FaCalendarAlt /> Reservation
              </NavLink>
            </li> */}
            <li>
              <NavLink to="/dashboard/payment-history" end className={navStyle}>
                <GiWallet /> Payment History
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/my-cart" className={navStyle}>
                <FaShoppingCart /> My Cart<span className="text-black">({cartsItem.length})</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/add-review" className={navStyle}>
                <TbMessageStar /> Add Review
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/dashboard/my-booking" className={navStyle}>
                <BsCalendar2DateFill /> My Booking
              </NavLink>
            </li> */}
          </>
        ) : (
          <>
            <li>
              <NavLink to="/dashboard/user-home" className={navStyle}>
                <FaHome /> User Home
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/dashboard/reservation" className={navStyle}>
                <FaCalendarAlt /> Reservation
              </NavLink>
            </li> */}
            <li>
              <NavLink to="/dashboard/payment-history" className={navStyle}>
                <GiWallet /> Payment History
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/my-cart" className={navStyle}>
                <FaShoppingCart /> My Cart <span className="text-black">({cartsItem.length})</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/add-review" className={navStyle}>
                <TbMessageStar /> Add Review
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/dashboard/my-booking" className={navStyle}>
                <BsCalendar2DateFill /> My Booking
              </NavLink>
            </li> */}
          </>
        )}

        <div className="border-t border-white my-4"></div>

        <li>
          <NavLink to="/" className={navStyle}>
            <FaHome /> Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/our-menu" className={navStyle}>
            <FaListOl /> Menu
          </NavLink>
        </li>
        <li>
          <NavLink to="/our-shop" className={navStyle}>
            <RiShoppingBag4Fill /> Shop
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={navStyle}>
            <GrMail /> Contact
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;
