import React from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { PiForkKnifeFill } from "react-icons/pi";
import { useNavigate, useParams } from "react-router-dom";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import Swal from "sweetalert2";

const image_upload_token = import.meta.env.VITE_IMAGE_UPLOAD_API_KEY;
const image_upload_url = `https://api.imgbb.com/1/upload?key=${image_upload_token}`;

const UpdateItem = () => {
  const { register, handleSubmit, reset } = useForm();
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  useEffect(() => {
    axiosSecure.get(`/menu/${id}`).then((res) => {
      const item = res.data;

      reset({
        RecipeName: item.name,
        Category: item.category,
        Price: item.price,
        Type: item.type,
        Details: item.recipe,
      });
    });
  }, [id, axiosSecure, reset]);

  const onSubmit = async (data) => {
    try {
      let imageUrl = "";

      // 🔹 image দেওয়া থাকলে upload করো
      if (data.Image && data.Image.length > 0) {
        const formData = new FormData();
        formData.append("image", data.Image[0]);

        const imgRes = await axiosPublic.post(image_upload_url, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        imageUrl = imgRes.data.data.display_url;
      }

      // 🔹 updated item
      const menuItem = {
        name: data.RecipeName,
        category: data.Category,
        price: parseFloat(data.Price),
        recipe: data.Details,
        type: data.Type,
        ...(imageUrl && { image: imageUrl }), // image থাকলেই পাঠাবে
      };

      // 🔹 update call
      const response = await axiosSecure.patch(`/menu/${id}`, menuItem);

      if (response.data.modifiedCount > 0) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Item updated successfully!",
          timer: 1500,
          showConfirmButton: false,
        });
        navigate("/dashboard/manage-items");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update item",
      });
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold my-6 text-center uppercase font-main">
        Update Item
      </h1>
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

              {/* Category & Price */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    {...register("Category", { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  >
                    <option value=" ">Select Category</option>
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
                  {...register("Image")}
                  accept="image/*"
                  placeholder="Optional"
                  className="file-input file-input-ghost"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="mt-5 px-6 py-3 bg-linear-to-r from-[rgba(131,93,35,1)] to-yellow-600 text-white rounded-lg font-semibold text-center"
              >
                Update Recipe Details{" "}
                <PiForkKnifeFill size={24} className="inline-block ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateItem;
