import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../UserDashboard/UserDashboardComponent/SideBar";

const DashboardLayout = () => {
  return (
    <div>
      <div>
        <div className="max-w-[1380px] mx-auto flex flex-col md:flex-row min-h-screen">
          <div className="w-full md:w-1/4 p-4 border-2  bg-[#D1A054] sidebar ">
            <SideBar />
          </div>
          <div className="w-full md:w-3/4 p-4 border-2  bg-[#f5ecec]">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
