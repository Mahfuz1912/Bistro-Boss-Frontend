import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { PiForkKnifeFill } from "react-icons/pi";
import { useForm } from "react-hook-form";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const image_upload_token = import.meta.env.VITE_IMAGE_UPLOAD_API_KEY;
const image_upload_url = `https://api.imgbb.com/1/upload?key=${image_upload_token}`;

const AddItems = () => {
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();

  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    const imageFile = { image: data.Image[0] };

    axiosPublic
      .post(image_upload_url, imageFile, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        if (res.data.success) {
          const menuItem = {
            name: data.RecipeName,
            category: data.Category,
            type: data.Type,
            price: parseFloat(data.Price),
            recipe: data.Details,
            image: res.data.data.display_url,
          };
          axiosSecure.post("/menu", menuItem).then(() => {
            toast.success(`${data.RecipeName} added successfully!`);
          });

          reset();
        }
      });
  };

  return (
    <div>
      <SectionIntro subtitle="What's New" title="Add An Item" />
      <Helmet>
        <title>Add Item | Admin - Bistro Boss</title>
      </Helmet>
      <div className="bg-[rgba(243,243,243,1)] flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="px-12">
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Recipe Name */}
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-700">
                  Recipe Name *
                </label>
                <input
                  {...register("RecipeName")}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Category & Type & Price */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    {...register("Category", { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select Category</option>
                    <option value="pizza">Pizza</option>
                    <option value="soup">Soup</option>
                    <option value="salad">Salad</option>
                    <option value="dessert">Dessert</option>
                    <option value="drinks">Drinks</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="pasta">Pasta</option>
                    <option value="main">Main</option>
                    <option value="appetizer">Appetizer</option>
                    <option value="sandwich">Sandwich</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Type *
                  </label>
                  <select
                    {...register("Type", { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select Type</option>
                    <option value="regular">Regular</option>
                    <option value="popular">Popular</option>
                    <option value="offered">Offered</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Price *
                  </label>
                  <input
                    {...register("Price")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* Details */}
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-700">
                  Details *
                </label>
                <textarea
                  {...register("Details")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              {/* Image */}
              <div className="mb-4">
                <input
                  type="file"
                  {...register("Image", { required: true })}
                  accept="image/*"
                  className="file-input file-input-ghost"
                  required
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="mt-5 px-6 py-3 bg-linear-to-r from-[rgba(131,93,35,1)] to-yellow-600 text-white rounded-lg font-semibold"
              >
                Add Item{" "}
                <PiForkKnifeFill size={24} className="inline-block ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddItems;
