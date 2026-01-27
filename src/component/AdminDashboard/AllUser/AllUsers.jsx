import React from "react";
import SectionIntro from "../../Shared/SectionIntro";
import { Helmet } from "react-helmet-async";
import useUsersData from "../../../hooks/useUsersData";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiUserGroup } from "react-icons/hi2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const AllUsers = () => {
  const [users, refetch] = useUsersData();
  const axiosSecure = useAxiosSecure();

  const handelDeleteItem = (user) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Delete ${user.name}? This cannot be undone!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/users/${user._id}`).then(() => {
          toast.success(`${user.name} has been deleted`);
          refetch();
        });
      }
    });
  };

  const handelMakeAdmin = (user) => {
    Swal.fire({
      title: "Make Admin?",
      text: `Are you sure you want to make ${user.name} an admin?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#D1A054",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, make admin!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .patch(`/users/admin/${user._id}`)
          .then((data) => {
            if (data.data.modifiedCount) {
              Swal.fire({
                icon: "success",
                title: "Success!",
                text: `${user.name} is now an Admin!`,
                timer: 1500,
                showConfirmButton: false,
              });
              refetch();
            }
          })
          .catch(() => {
            toast.error("Failed to make admin");
          });
      }
    });
  };

  return (
    <div>
      <Helmet>
        <title>All Users | Admin - Bistro Boss</title>
      </Helmet>
      <SectionIntro title="Manage All Users" subtitle="How Many??" />
      <div className="max-h-[400px] overflow-y-auto overflow-x-auto mt-4 font-inter rounded">
        <table className="table table-zebra w-full">
          <thead className="bg-[#D1A054] uppercase text-white sticky top-0 z-10">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <th>{index + 1}</th>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  {user.role === "admin" ? (
                    "admin"
                  ) : (
                    <button
                      onClick={() => handelMakeAdmin(user)}
                      className="btn btn-ghost bg-[rgba(209,160,84,1)] text-white"
                    >
                      <HiUserGroup size={24} />
                    </button>
                  )}
                </td>
                <td>
                  <button
                    onClick={() => handelDeleteItem(user)}
                    className="btn btn-ghost bg-red-600 text-white"
                  >
                    <RiDeleteBin6Line size={24} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
