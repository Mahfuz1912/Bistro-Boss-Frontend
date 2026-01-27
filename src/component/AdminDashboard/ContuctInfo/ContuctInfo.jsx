import React from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useEffect } from "react";
import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiUser,
  FiMessageSquare,
  FiInbox,
} from "react-icons/fi";

const ContuctInfo = () => {
  const axiosSecure = useAxiosSecure();
  const [contactMessages, setContactMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get("/contact-messages")
      .then((res) => {
        setContactMessages(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [axiosSecure]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
          <FiInbox className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Contact Messages
          </h2>
          <p className="text-gray-500 text-sm">
            {contactMessages.length} message
            {contactMessages.length !== 1 ? "s" : ""} received
          </p>
        </div>
      </div>

      {contactMessages.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <FiInbox className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">No messages yet</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {contactMessages.map((message, index) => (
            <div
              key={message._id}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-amber-200 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Index Badge */}
                <div className="hidden md:flex w-10 h-10 rounded-full bg-amber-100 text-amber-600 font-bold text-sm items-center justify-center flex-shrink-0">
                  {index + 1}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  {/* Name & Contact Info */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FiUser className="w-4 h-4 text-amber-500" />
                      <span className="font-semibold text-gray-800">
                        {message.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <FiMail className="w-4 h-4" />
                      <span>{message.email}</span>
                    </div>
                    {message.phone && (
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <FiPhone className="w-4 h-4" />
                        <span>{message.phone}</span>
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex gap-2 p-3 bg-gray-50 rounded-lg">
                    <FiMessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {message.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContuctInfo;
