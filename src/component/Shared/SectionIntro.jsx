import React from "react";

const SectionIntro = ({
  title,
  subtitle,
  className = "",
  dividerClassName = "",
}) => {
  return (
    <div className="my-6">
      <p className="text-center text-[#D99904] font-inter italic text-base sm:text-xl">
        --- {subtitle} ---
      </p>
      <div
        className={`divider w-3/4 sm:w-[50%] max-w-md mx-auto my-2 ${dividerClassName}`}
      ></div>
      <h2
        className={`text-center text-2xl sm:text-3xl md:text-[40px] font-inter uppercase text-[#151515] ${className}`}
      >
        {title}
      </h2>
      <div
        className={`divider w-3/4 sm:w-[50%] max-w-md mx-auto my-2 ${dividerClassName}`}
      ></div>
    </div>
  );
};

export default SectionIntro;
