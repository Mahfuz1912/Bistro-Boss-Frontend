import React, { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import { Helmet } from "react-helmet-async";
import { FaStar, FaRegStar } from "react-icons/fa";

const AddReview = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (rating === 0) {
      toast.warning("Please select a rating");
      return;
    }

    setIsSubmitting(true);
    const form = event.target;
    const name = form.name.value;
    const details = form.details.value;

    const review = {
      name,
      rating,
      details,
      email: user?.email,
      date: new Date().toISOString(),
    };

    try {
      const response = await axiosSecure.post("/reviews", review);
      if (response.data.insertedId) {
        toast.success("Thank you for your review!");
        form.reset();
        setRating(0);
      }
    } catch (error) {
    //   console.error("Error submitting review:", error);
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh]">
      <Helmet>
        <title>Add Review | User - Bistro Boss</title>
      </Helmet>

      <SectionIntro subtitle="Sharing is Caring!!!" title="Give a Review" />

      <div className="max-w-2xl mx-auto mt-8">
        <div className="bg-linear-to-br from-amber-50 to-orange-50 rounded-3xl shadow-xl p-8 md:p-12 border border-amber-100">
          {/* Rating Section */}
          <div className="text-center mb-8">
            <h3 className="text-gray-600 font-medium mb-4">Rate Us!</h3>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="text-4xl transition-transform duration-200 hover:scale-110 focus:outline-none"
                >
                  {star <= (hoveredRating || rating) ? (
                    <FaStar className="text-amber-400 drop-shadow-md" />
                  ) : (
                    <FaRegStar className="text-amber-300" />
                  )}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {rating === 0
                ? "Click to rate"
                : rating === 1
                  ? "Poor"
                  : rating === 2
                    ? "Fair"
                    : rating === 3
                      ? "Good"
                      : rating === 4
                        ? "Very Good"
                        : "Excellent!"}
            </p>
          </div>

          {/* Review Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                defaultValue={user?.displayName}
                placeholder="Enter your name"
                readOnly
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all duration-200"
              />
            </div>

            {/* Review Details */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Kindly express your care in a short way
              </label>
              <textarea
                name="details"
                rows="5"
                placeholder="Share your dining experience with us..."
                required
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all duration-200 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-10 py-4 bg-linear-to-r from-amber-500 to-orange-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="loading loading-spinner loading-sm"></span>
                    Submitting...
                  </span>
                ) : (
                  "Send Review"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddReview;
