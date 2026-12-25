import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";
import Navbar from "../Navbar/Navbar";
import useBranch from "../../hooks/useBranch";

const MainLayout = () => {
  const { activeBranch } = useBranch();
  const isBranchClosed = activeBranch?.isOpen === false;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {isBranchClosed && (
        <div className="bg-red-600 text-white text-center text-sm font-inter font-medium py-2.5 px-4 mt-16 z-40">
          <strong>{activeBranch.name}</strong> ({activeBranch.location}) is
          currently <strong>CLOSED</strong>. Ordering is temporarily paused.
        </div>
      )}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
