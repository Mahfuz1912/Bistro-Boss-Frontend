import React, { useState } from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { PiForkKnifeFill } from "react-icons/pi";
import { useForm } from "react-hook-form";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { toast } from "react-toastify";

const image_upload_token = import.meta.env.VITE_IMAGE_UPLOAD_API_KEY;
const image_upload_url = `https://api.imgbb.com/1/upload?key=${image_upload_token}`;

const AddItems = () => {
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("image", data.Image[0]);

      const imgRes = await axiosPublic.post(image_upload_url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (!imgRes.data?.success) {
        toast.error("Image upload failed. Please try again.");
        return;
      }

      const menuItem = {
        name: data.RecipeName.trim(),
        category: data.Category,
        price: parseFloat(data.Price),
        recipe: data.Details.trim(),
        image: imgRes.data.data.display_url,
      };

      const res = await axiosSecure.post("/menu", menuItem);
      if (res.data?.insertedId) {
        toast.success(`${data.RecipeName} added successfully!`);
        reset();
      }
    } catch (error) {
      console.error("Add item error:", error);
      toast.error(
        error.response?.data?.message || "Failed to add item. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SectionIntro subtitle="What's New" title="Add An Item" />

      <div className="bg-[rgba(243,243,243,1)] flex items-center justify-center p-4 sm:p-6 rounded-lg mt-6">
        <div className="w-full max-w-4xl">
          <div className="px-2 sm:px-8">
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Recipe Name */}
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-700">
                  Recipe Name *
                </label>
                <input
                  {...register("RecipeName", { required: "Recipe name is required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                  placeholder="e.g. Grilled Salmon"
                />
                {errors.RecipeName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.RecipeName.message}
                  </p>
                )}
              </div>

              {/* Category & Price */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    defaultValue=""
                    {...register("Category", { required: "Please select a category" })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                  >
                    <option value="" disabled>
                      Select Category
                    </option>
                    <option value="pizza">Pizza</option>
                    <option value="soup">Soup</option>
                    <option value="salad">Salad</option>
                    <option value="dessert">Dessert</option>
                    <option value="drinks">Drinks</option>
                    <option value="popular">Popular</option>
                    <option value="offered">Offered</option>
                  </select>
                  {errors.Category && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.Category.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    {...register("Price", {
                      required: "Price is required",
                      min: { value: 0.01, message: "Price must be greater than 0" },
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                    placeholder="e.g. 14.50"
                  />
                  {errors.Price && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.Price.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-700">
                  Details *
                </label>
                <textarea
                  rows={4}
                  {...register("Details", { required: "Recipe details are required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                  placeholder="Describe the ingredients and preparation..."
                />
                {errors.Details && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.Details.message}
                  </p>
                )}
              </div>

              {/* Image */}
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-700">
                  Item Image *
                </label>
                <input
                  type="file"
                  {...register("Image", { required: "Image is required" })}
                  accept="image/*"
                  className="file-input file-input-bordered w-full max-w-xs"
                />
                {errors.Image && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.Image.message}
                  </p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={submitting}
                className="mt-5 px-6 py-3 bg-linear-to-r from-[rgba(131,93,35,1)] to-yellow-600 text-white rounded-lg font-semibold flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Adding Item..." : "Add Item"}
                <PiForkKnifeFill size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddItems;
