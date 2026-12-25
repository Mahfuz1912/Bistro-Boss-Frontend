import React from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ContactMessages = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: messages = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["contactMessages", user?.email],
    enabled: !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/contacts");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const handleDelete = (msg) => {
    Swal.fire({
      title: "Delete message?",
      text: `Remove message from ${msg.name}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/contacts/${msg._id}`);
          if (res.data?.deletedCount > 0) {
            toast.success("Message deleted.");
            refetch();
          }
        } catch (error) {
          console.error("Delete contact error:", error);
          toast.error("Failed to delete message.");
        }
      }
    });
  };

  return (
    <div>
      <Helmet>
        <title>Contact Messages | Admin - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Contact Messages" subtitle="Customer Inbox" />

      {isLoading ? (
        <Loading fullScreen={false} text="Loading messages..." />
      ) : messages.length === 0 ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl shadow mt-6">
          No messages received yet.
        </p>
      ) : (
        <div className="space-y-4 mt-6 font-inter">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="bg-white rounded-xl shadow p-5 border border-gray-100 flex flex-col sm:flex-row justify-between gap-4"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-bold text-lg text-gray-800">{msg.name}</h3>
                  <span className="text-xs text-gray-500">
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : ""}
                  </span>
                </div>
                <p className="text-sm text-[#BB8506]">
                  {msg.email} {msg.phone ? `· ${msg.phone}` : ""}
                </p>
                <p className="text-gray-700 text-sm pt-2 whitespace-pre-line">
                  {msg.message}
                </p>
              </div>
              <div className="flex sm:flex-col justify-end">
                <button
                  onClick={() => handleDelete(msg)}
                  className="btn btn-sm btn-ghost bg-red-600 hover:bg-red-700 text-white"
                  aria-label={`Delete message from ${msg.name}`}
                >
                  <RiDeleteBin6Line size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactMessages;
