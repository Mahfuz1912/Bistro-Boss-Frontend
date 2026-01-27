import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { IoCartSharp } from "react-icons/io5";
import useCartItem from "../../hooks/useCartItem";
import useAdmin from "../../hooks/useAdmin";
const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const [cartItems] = useCartItem();
  const [isAdmin] = useAdmin();
  // console.log(cartItems.length);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/our-menu", label: "Our Menu" },
    { path: "/our-shop", label: "Our Shop" },
    { path: "/contact", label: "Contact Us" },
  ];
  // { path: "/dashboard", label: "Dashboard" },
  const linkStyle = ({ isActive }) =>
    `font-semibold drop-shadow-md transition-colors duration-200 ${
      isActive ? "text-yellow-400" : "hover:text-green-400"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* background layer */}
      <div className="bg-[rgba(21,21,21,0.5)] backdrop-blur-[6px] shadow-lg shadow-black/20">
        <div className="navbar max-w-7xl mx-auto text-white px-2 sm:px-4 md:px-6 lg:px-8">
          {/* ================= Left ================= */}
          <div className="navbar-start">
            {/* Mobile menu */}
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-ghost lg:hidden">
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
              </label>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-black/90 text-white rounded-box w-52"
              >
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink to={link.path} className={linkStyle}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
                {user ? (
                  isAdmin ? (
                    <li>
                      <NavLink to="/dashboard/admin-home" className={linkStyle}>
                        Dashboard
                      </NavLink>
                    </li>
                  ) : (
                    <li>
                      <NavLink to="/dashboard/user-home" className={linkStyle}>
                        Dashboard
                      </NavLink>
                    </li>
                  )
                ) : null}
              </ul>
            </div>

            {/* Logo */}
            <Link to="/" className="leading-tight hidden sm:block">
              <span className="font-extrabold text-3xl font-main drop-shadow-lg">
                Bistro Boss
              </span>
              <br />
              <span className="text-xl tracking-[0.38em] font-semibold font-main">
                RESTAURANT
              </span>
            </Link>
          </div>

          {/* ================= Center ================= */}
          <div className="navbar-center hidden lg:flex font-inter">
            <ul className="menu menu-horizontal gap-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} className={linkStyle}>
                    {link.label}
                  </NavLink>
                </li>
              ))}

              {user ? (
                isAdmin ? (
                  <li>
                    <NavLink to="/dashboard/admin-home" className={linkStyle}>
                      Dashboard
                    </NavLink>
                  </li>
                ) : (
                  <li>
                    <NavLink to="/dashboard/user-home" className={linkStyle}>
                      Dashboard
                    </NavLink>
                  </li>
                )
              ) : null}
            </ul>
          </div>

          {/* ================= Right ================= */}
          <div className="navbar-end gap-3">
            {/* {!isAdmin ? (

            ) : null} */}

            {!isAdmin && (
              <Link
                to="/dashboard/my-cart"
                className="btn btn-ghost btn-circle w-10 h-10 mr-4"
              >
                <IoCartSharp className="text-7xl" />
                <div className="badge badge-sm font-extrabold text-black badge-error bg-red-500 absolute rounded-full top-0 mt-12 -mr-8">
                  {cartItems.length}
                </div>
              </Link>
            )}
            {user ? (
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="btn btn-ghost btn-circle avatar ring-2 ring-yellow-400 ring-offset-2 ring-offset-black"
                >
                  <div className="w-10 rounded-full">
                    <img
                      alt="User"
                      src={
                        user.photoURL ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.displayName || user.email,
                        )}&background=random`
                      }
                    />
                  </div>
                </label>

                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 w-56 rounded-box bg-black/90 text-white shadow-lg p-2"
                >
                  <li className="menu-title">
                    <span className="text-xs opacity-70 text-white">
                      Signed in as
                    </span>
                    <span className="text-sm truncate font-semibold text-white">
                      {user.displayName || user.email}
                    </span>
                  </li>
                  <div className="divider my-1"></div>
                  <li>
                    <NavLink to="/profile">Profile</NavLink>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="text-red-400 hover:text-red-500"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-ghost btn-sm hover:text-black text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm hidden sm:block p-2"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
