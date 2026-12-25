import React, { useState } from "react";
import { BsSendFill } from "react-icons/bs";
import { toast } from "react-toastify";
import useAxiosPublic from "../../../hooks/useAxiosPublic";

const ContactFrom = () => {
  const axiosPublic = useAxiosPublic();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await axiosPublic.post("/contacts", formData);
      if (res.data?.insertedId) {
        toast.success(
          "Thank you for reaching out! Our team will contact you soon.",
        );
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to send message. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 mb-16">
      <div className="bg-[rgba(243,243,243,1)] flex items-center justify-center p-6 sm:p-10 rounded-lg">
        <div className="w-full max-w-4xl">
          <div className="p-2 sm:p-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-main">
              Send Us a Message
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Have questions or need help? Reach out to our team. We&apos;re here
              to assist you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                  required
                />
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="mt-4 px-8 py-3 bg-linear-to-r from-[rgba(131,93,35,1)] to-yellow-600 text-white rounded-lg font-semibold hover:opacity-90 transition duration-300 inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending..." : "Send Message"}
                <BsSendFill className="text-white" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactFrom;
