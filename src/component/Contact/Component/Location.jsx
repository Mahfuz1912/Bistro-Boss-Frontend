import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineTimer } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

const locationData = [
  {
    id: 1,
    title: "phone",
    icon: <FiPhoneCall size={24} />,
    content: <p>+1234567890</p>,
  },
  {
    id: 2,
    title: "location",
    icon: <CiLocationOn size={24} />,
    content: <p>123 Main St, Anytown, USA</p>,
  },
  {
    id: 3,
    title: "working hours",
    icon: <MdOutlineTimer size={24} />,
    content: (
      <>
        <p>Mon - Fri: 8:00 - 22:00</p>
        <p>Sat - Sun: 10:00 - 23:00</p>
      </>
    ),
  },
];

const Location = () => {
  return (
    <div className="my-20">
      <SectionIntro title="Our Location" subtitle="Visit Us" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-inter mt-10 place-items-center">
        {locationData.map((item) => (
          <div
            key={item.id}
            className="text-center w-[385px] h-[420px]"
          >
            {/* Icon Header */}
            <div className="bg-[rgba(209,160,84,1)] text-white flex justify-center items-center h-[70px]">
              {item.icon}
            </div>

            {/* Card Body */}
            <div className="bg-[#E8E8E8] h-[350px] p-[0px_30px_30px_30px]">
              <div className="bg-[rgba(243,243,243,1)] h-full flex flex-col justify-center px-10">
                <p className="uppercase font-medium text-2xl mb-3">
                  {item.title}
                </p>
                {item.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Location;
