import { useState } from "react";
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
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai"; // Import icons for menu toggle
import useAdmin from "../../../hooks/useAdmin";
import useCartItem from "../../../hooks/useCartItem";

const SideBar = () => {
  const [isAdmin] = useAdmin();
  const [cartsItem] = useCartItem();
  const [isOpen, setIsOpen] = useState(false); // State for menu toggle

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navStyle = ({ isActive }) =>
    `flex items-center gap-4 px-4 py-2 rounded-lg transition-all
     ${
       isActive
         ? "bg-white text-[#BB8506] shadow-md"
         : "text-white hover:bg-[#BB8506]/40"
     }`;

  return (
    <div className="font-main">
      <div className="flex justify-between items-center md:block mb-8 font-bold">
        <div className="flex gap-2 md:flex-col">
          <h1 className="text-xl sm:text-2xl md:text-3xl">Bistro Boss</h1>
          <h1 className="text-lg sm:text-xl md:text-2xl">Restaurant</h1>
        </div>
        <button className="md:hidden text-white" onClick={toggleMenu}>
          {isOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
        </button>
      </div>

      <ul
        className={`space-y-3 menu font-semibold uppercase ${isOpen ? "block" : "hidden"} md:block`}
      >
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
          </>
        ) : (
          <>
            <li>
              <NavLink to="/dashboard/user-home" className={navStyle}>
                <FaHome /> User Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/payment-history" className={navStyle}>
                <GiWallet /> Payment History
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/my-cart" className={navStyle}>
                <FaShoppingCart /> My Cart{" "}
                <span className="text-black">({cartsItem.length})</span>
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
