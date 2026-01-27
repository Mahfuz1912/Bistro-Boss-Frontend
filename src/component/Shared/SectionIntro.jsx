import React from "react";

const SectionIntro = ({ title, subtitle, className, dividerClassName }) => {
  return (
    <div>
      <h1 className="text-center text-[rgba(217,153,4,1)] font-inter italic text-xl">
        ---{subtitle}---
      </h1>
      <div className={`divider w-[50%] mx-auto ${dividerClassName}`}></div>
      <h1
        className={`text-center text-[40px] font-inter uppercase text-[rgba(21,21,21,1)] ${className}`}
      >
        {title}
      </h1>
      <div className={`divider w-[50%] mx-auto ${dividerClassName}`}></div>
    </div>
  );
};

export default SectionIntro;
