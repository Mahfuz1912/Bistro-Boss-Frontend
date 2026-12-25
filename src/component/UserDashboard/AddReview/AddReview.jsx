import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { FaRocket } from "react-icons/fa";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AddReview = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [rating, setRating] = useState(5);
  const [recipe, setRecipe] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating < 1) {
      return toast.warn("Please select a star rating.");
    }
    setSubmitting(true);
    try {
      const res = await axiosSecure.post("/reviews", {
        name: user?.displayName || user?.email?.split("@")[0],
        recipe,
        details,
        rating,
      });
      if (res.data?.insertedId) {
        toast.success("Thank you for your review!");
        setRecipe("");
        setDetails("");
        setRating(5);
      }
    } catch (error) {
      console.error("Add review error:", error);
      toast.error(
        error.response?.data?.message || "Failed to submit review.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Helmet>
        <title>Add Review | User - Nawab's Bistro</title>
      </Helmet>
      <SectionIntro title="Give A Review" subtitle="Sharing is Caring" />

      <div className="bg-white rounded-xl shadow p-6 sm:p-8 max-w-2xl mx-auto mt-6 font-inter">
        <div className="text-center mb-6">
          <p className="font-main text-xl font-bold uppercase text-gray-800 mb-3">
            Rate Us!
          </p>
          <div className="flex justify-center">
            <Rating
              style={{ maxWidth: 200 }}
              value={rating}
              onChange={setRating}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Which dish did you like most?
            </label>
            <input
              type="text"
              value={recipe}
              onChange={(e) => setRecipe(e.target.value)}
              placeholder="e.g. Grilled Salmon"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kindly express your experience *
            </label>
            <textarea
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us about the food, service, and ambience..."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
              minLength={5}
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn bg-[#D1A054] hover:bg-[#BB8506] text-white border-none px-8 inline-flex items-center gap-2 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Send Review"}
            <FaRocket />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddReview;
