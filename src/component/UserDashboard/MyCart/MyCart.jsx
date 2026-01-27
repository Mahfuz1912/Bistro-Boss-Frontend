import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import TotalOrderTable from "./TotalOrder/TotalOrderTable";

const MyCart = () => {
  return (
    <div className="w-full min-h-screen ">
      <SectionIntro title="Wanna add more ?" subtitle="my cart" />
      <TotalOrderTable />
    </div>
  );
};

export default MyCart;
