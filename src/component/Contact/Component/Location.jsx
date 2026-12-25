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
    content: <p>+88 01923-456789</p>,
  },
  {
    id: 2,
    title: "location",
    icon: <CiLocationOn size={24} />,
    content: <p>123 Bistro Avenue, Downtown, Dhaka 1205</p>,
  },
  {
    id: 3,
    title: "working hours",
    icon: <MdOutlineTimer size={24} />,
    content: (
      <>
        <p>Mon - Fri: 08:00 - 22:00</p>
        <p>Sat - Sun: 10:00 - 23:00</p>
      </>
    ),
  },
];

const Location = () => {
  return (
    <div className="my-16 px-4">
      <SectionIntro title="Our Location" subtitle="Visit Us" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-inter mt-10 justify-items-center">
        {locationData.map((item) => (
          <div
            key={item.id}
            className="text-center w-full max-w-sm flex flex-col border border-gray-200"
          >
            {/* Icon Header */}
            <div className="bg-[rgba(209,160,84,1)] text-white flex justify-center items-center h-16">
              {item.icon}
            </div>

            {/* Card Body */}
            <div className="bg-[#E8E8E8] flex-1 p-[0px_24px_24px_24px]">
              <div className="bg-[rgba(243,243,243,1)] h-full min-h-[180px] flex flex-col justify-center px-6 py-8">
                <h3 className="uppercase font-medium text-xl mb-3 text-gray-800">
                  {item.title}
                </h3>
                <div className="text-gray-600">{item.content}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Location;
