import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { IoCartSharp } from "react-icons/io5";
import {
  FiHome,
  FiPhone,
  FiGrid,
  FiShoppingBag,
  FiUser,
  FiLogOut,
  FiHeart,
  FiCalendar,
  FiClipboard,
  FiMail,
  FiCreditCard,
  FiMapPin,
} from "react-icons/fi";
import useCartItem from "../../hooks/useCartItem";
import useRole from "../../hooks/useRole";
import usePreferences from "../../hooks/usePreferences";
import useBranch from "../../hooks/useBranch";
import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const [cartItems] = useCartItem();
  const { isAdmin, isSuperAdmin } = useRole();
  const { lang, toggleLang, t } = usePreferences();
  const { branches, activeBranch, setActiveBranch } = useBranch();
  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + (parseInt(item.quantity, 10) || 1),
    0,
  );

  const dashboardPath = isSuperAdmin
    ? "/dashboard/super-admin"
    : isAdmin
    ? "/dashboard/admin-home"
    : "/dashboard/user-home";

  const closeDropdown = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const navLinks = [
    { path: "/", label: t("home"), icon: <FiHome size={16} /> },
    { path: "/contact", label: t("contactUs"), icon: <FiPhone size={16} /> },
    { path: "/our-menu", label: t("ourMenu"), icon: <FiGrid size={16} /> },
    { path: "/our-shop", label: t("ourShop"), icon: <FiShoppingBag size={16} /> },
  ];

  const linkStyle = ({ isActive }) =>
    `font-semibold drop-shadow-md transition-colors duration-200 ${
      isActive ? "text-yellow-400" : "hover:text-[#D1A054]"
    }`;

  const dropdownItemClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
      isActive
        ? "bg-[#D1A054]/20 text-yellow-400 font-semibold"
        : "text-gray-200 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      <div className="bg-[rgba(21,21,21,0.7)] backdrop-blur-md shadow-lg shadow-black/20">
        <div className="navbar max-w-7xl mx-auto text-white px-4 lg:px-8">
          {/* Left */}
          <div className="navbar-start gap-2">
            {/* Mobile Navigation Dropdown */}
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-sm lg:hidden"
                aria-label="Open navigation menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow-2xl bg-[#151515]/95 backdrop-blur-md border border-white/10 text-white rounded-xl w-60 z-50 space-y-1 font-inter"
              >
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      className={dropdownItemClass}
                      onClick={closeDropdown}
                    >
                      {link.icon}
                      {link.label}
                    </NavLink>
                  </li>
                ))}

                {user && (
                  <>
                    <div className="divider my-1 before:bg-white/15 after:bg-white/15"></div>
                    <li>
                      <NavLink
                        to={dashboardPath}
                        className={dropdownItemClass}
                        onClick={closeDropdown}
                      >
                        <FiGrid size={16} />
                        {isAdmin ? "Admin Dashboard" : "My Dashboard"}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/profile"
                        className={dropdownItemClass}
                        onClick={closeDropdown}
                      >
                        <FiUser size={16} />
                        Profile
                      </NavLink>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          closeDropdown();
                          handleLogout();
                        }}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/15 hover:text-red-300"
                      >
                        <FiLogOut size={16} />
                        Logout
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Logo */}
            <Link to="/" className="leading-none">
              <span className="font-extrabold text-xl sm:text-2xl lg:text-3xl font-main drop-shadow-lg block">
                Nawab's Bistro
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.35em] font-semibold font-main block mt-0.5 text-yellow-400/90">
                RESTAURANT
              </span>
            </Link>
          </div>

          {/* Center */}
          <div className="navbar-center hidden lg:flex font-inter">
            <ul className="menu menu-horizontal gap-2 uppercase text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} className={linkStyle}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {user && (
                <li>
                  <NavLink to={dashboardPath} className={linkStyle}>
                    {t("dashboard")}
                  </NavLink>
                </li>
              )}
            </ul>
          </div>

          {/* Right */}
          <div className="navbar-end gap-1.5 sm:gap-2">
            {/* Branch Switcher (Customers / Guests) */}
            {!isAdmin && !isSuperAdmin && branches.length > 0 && (
              <div className="dropdown dropdown-end hidden md:block">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-xs text-white border border-white/25 hover:border-[#D1A054] hover:text-[#D1A054] font-inter gap-1 max-w-[130px]"
                  title="Select restaurant branch"
                >
                  <FiMapPin size={12} className="text-[#D1A054] shrink-0" />
                  <span className="truncate">
                    {activeBranch?.location || activeBranch?.name || "Branch"}
                  </span>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 w-56 rounded-xl bg-[#151515]/95 backdrop-blur-md border border-white/10 text-white shadow-2xl p-2 z-50 space-y-1 font-inter"
                >
                  <li className="px-2 py-1 text-[11px] uppercase tracking-wider text-gray-400 pointer-events-none">
                    Select Branch
                  </li>
                  {branches.map((branch) => (
                    <li key={branch._id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveBranch(branch);
                          closeDropdown();
                        }}
                        className={`flex flex-col items-start rounded-lg px-3 py-2 text-left ${
                          activeBranch?._id === branch._id
                            ? "bg-[#D1A054]/20 text-yellow-400 font-semibold"
                            : "text-gray-200 hover:bg-white/10"
                        }`}
                      >
                        <span className="text-xs leading-tight">{branch.name}</span>
                        <span className="text-[10px] opacity-70">{branch.location}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              className="btn btn-ghost btn-xs text-white border border-white/25 hover:border-[#D1A054] hover:text-[#D1A054] font-inter font-semibold"
              title="Switch language"
              aria-label="Toggle language between English and Bangla"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>

            <NotificationBell iconClassName="text-white" />

            {!isAdmin && !isSuperAdmin && (
              <Link
                to="/dashboard/my-cart"
                className="btn btn-ghost btn-circle btn-sm sm:btn-md relative"
                aria-label={`Shopping cart with ${totalCartCount} items`}
              >
                <IoCartSharp className="text-2xl text-white" />
                <span className="badge badge-xs sm:badge-sm font-bold text-white bg-red-600 border-none absolute -top-0.5 -right-0.5 min-w-5 h-5">
                  {totalCartCount}
                </span>
              </Link>
            )}

            {user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className={`btn btn-ghost btn-circle avatar ring-2 ring-offset-2 ring-offset-black w-9 h-9 sm:w-10 sm:h-10 min-h-0 ${
                    isSuperAdmin
                      ? "ring-indigo-500"
                      : isAdmin
                      ? "ring-[#D1A054]"
                      : "ring-emerald-500"
                  }`}
                  aria-label="User menu"
                >
                  <div className="w-full rounded-full">
                    <img
                      alt={user.displayName || "User avatar"}
                      src={
                        user.photoURL ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.displayName || user.email,
                        )}&background=D1A054&color=ffffff`
                      }
                    />
                  </div>
                </div>

                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 w-64 rounded-xl bg-[#151515]/95 backdrop-blur-md border border-white/10 text-white shadow-2xl p-2 z-50 space-y-1 font-inter"
                >
                  <li className="px-3 py-2 pointer-events-none">
                    <div className="flex items-center justify-between gap-2 p-0">
                      <span className="text-xs text-gray-400">Signed in as</span>
                      <span
                        className={`badge badge-xs border-none font-semibold ${
                          isSuperAdmin
                            ? "bg-indigo-500 text-white"
                            : isAdmin
                            ? "bg-[#D1A054] text-black"
                            : "bg-emerald-600 text-white"
                        }`}
                      >
                        {isSuperAdmin
                          ? "Main Admin"
                          : isAdmin
                          ? "Admin"
                          : "Customer"}
                      </span>
                    </div>
                    <span className="text-sm truncate font-semibold text-white p-0 mt-0.5">
                      {user.displayName || user.email}
                    </span>
                  </li>
                  <div className="divider my-1 before:bg-white/15 after:bg-white/15"></div>

                  {isSuperAdmin ? (
                    <>
                      <li>
                        <NavLink
                          to="/dashboard/super-admin"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiGrid size={15} /> Platform Analytics
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/manage-branches"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiShoppingBag size={15} /> Manage Branches
                        </NavLink>
                      </li>
                    </>
                  ) : isAdmin ? (
                    <>
                      <li>
                        <NavLink
                          to="/dashboard/admin-home"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiGrid size={15} /> Admin Dashboard
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/manage-orders"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiClipboard size={15} /> Manage Orders
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/manage-bookings"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiCalendar size={15} /> Manage Bookings
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/contact-messages"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiMail size={15} /> Messages
                        </NavLink>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <NavLink
                          to="/dashboard/user-home"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiGrid size={15} /> My Dashboard
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/my-cart"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <IoCartSharp size={15} /> My Cart
                          <span className="badge badge-xs bg-[#D1A054] text-black border-none ml-auto font-bold">
                            {totalCartCount}
                          </span>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/my-wishlist"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiHeart size={15} /> My Wishlist
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/my-booking"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiCalendar size={15} /> My Bookings
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/dashboard/payment-history"
                          className={dropdownItemClass}
                          onClick={closeDropdown}
                        >
                          <FiCreditCard size={15} /> Payment History
                        </NavLink>
                      </li>
                    </>
                  )}

                  <div className="divider my-1 before:bg-white/15 after:bg-white/15"></div>
                  <li>
                    <NavLink
                      to="/profile"
                      className={dropdownItemClass}
                      onClick={closeDropdown}
                    >
                      <FiUser size={15} /> Profile
                    </NavLink>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        closeDropdown();
                        handleLogout();
                      }}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/15 hover:text-red-300"
                    >
                      <FiLogOut size={15} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2">
                <Link
                  to="/login"
                  className="btn btn-ghost btn-xs sm:btn-sm text-white hover:text-yellow-400"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn btn-xs sm:btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
