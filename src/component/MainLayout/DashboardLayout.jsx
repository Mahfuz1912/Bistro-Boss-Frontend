import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import SideBar from "../UserDashboard/UserDashboardComponent/SideBar";
import NotificationBell from "../Navbar/NotificationBell";
import usePreferences from "../../hooks/usePreferences";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { lang, toggleLang } = usePreferences();

  return (
    <div className="min-h-screen bg-[#f5ecec]">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-[#D1A054] text-white px-4 py-3 shadow-md sticky top-0 z-40">
        <span className="font-main font-bold text-xl tracking-wide">
          Nawab's Bistro
        </span>
        <div className="flex items-center gap-1">
          <NotificationBell iconClassName="text-white" />
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="btn btn-ghost btn-sm text-white"
            aria-label="Toggle dashboard menu"
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="max-w-[1380px] mx-auto flex min-h-screen relative">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#D1A054] p-4 shadow-xl transform transition-transform duration-300 ease-in-out overflow-y-auto lg:static lg:translate-x-0 lg:w-72 lg:shrink-0 lg:shadow-none ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-end lg:hidden mb-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="btn btn-ghost btn-sm text-white"
              aria-label="Close dashboard menu"
            >
              <FiX size={22} />
            </button>
          </div>
          <SideBar onNavigate={() => setSidebarOpen(false)} />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-[#f5ecec]">
          <div className="hidden lg:flex justify-end items-center gap-2 mb-2 print:hidden">
            <button
              type="button"
              onClick={toggleLang}
              className="btn btn-ghost btn-xs border border-gray-300 font-semibold"
              aria-label="Toggle language"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <NotificationBell iconClassName="text-gray-700" />
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
