import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { toast } from "react-toastify";
import Loading from "../Loading/Loading";
import { Helmet } from "react-helmet-async";
import {
  FiEdit3,
  FiLogOut,
  FiSave,
  FiX,
  FiMail,
  FiShield,
  FiClock,
  FiUser,
} from "react-icons/fi";

const Profile = () => {
  const { user, handleLogout, updateUserProfile, loading } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.displayName || "");
  const [photoInput, setPhotoInput] = useState(user?.photoURL || "");
  const [saving, setSaving] = useState(false);

  // Keep local inputs in sync when the user object becomes available/changes
  useEffect(() => {
    setNameInput(user?.displayName || "");
    setPhotoInput(user?.photoURL || "");
  }, [user]);

  if (loading) return <Loading text="Loading profile..." />;
  if (!user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-white to-orange-50 pt-25  px-4">
      <Helmet>
        <title>
          {user?.displayName || "User"}'s Profile | Bistro Boss Restaurant
        </title>
      </Helmet>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-300/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-xl mx-auto relative z-10">
        {/* Profile Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-amber-900/10 overflow-hidden border border-amber-100">
          {/* Header Background with Pattern */}
          <div className="h-36 bg-linear-to-r from-amber-600 via-amber-500 to-yellow-500 relative">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>

          {/* Profile Content */}
          <div className="px-8 pb-8 -mt-16 relative">
            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <div className="relative group">
                <div className="absolute -inset-1 bg-linear-to-r from-amber-400 to-orange-400 rounded-full blur opacity-50 group-hover:opacity-80 transition duration-300"></div>
                <div className="relative w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-amber-50 flex items-center justify-center">
                  {photoInput ? (
                    <img
                      src={photoInput}
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FiUser className="text-5xl text-amber-300" />
                  )}
                </div>
                {/* Online Status Indicator */}
                <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 rounded-full border-3 border-white shadow-lg"></div>
              </div>
            </div>

            {/* User Info */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2 tracking-tight">
                {nameInput || user.displayName || "User"}
              </h2>
              <div className="flex items-center justify-center gap-2 text-gray-500 mb-3">
                <FiMail className="w-4 h-4" />
                <p className="text-sm font-medium">{user.email}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-600 text-xs font-semibold">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                Active Account
              </span>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-linear-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200/50 hover:border-amber-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <FiShield className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 font-medium mb-1">
                  Email Verified
                </p>
                <p className="text-lg font-bold">
                  {user.emailVerified ? (
                    <span className="text-emerald-600">✓ Verified</span>
                  ) : (
                    <span className="text-rose-500">✗ Pending</span>
                  )}
                </p>
              </div>
              <div className="p-4 bg-linear-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200/50 hover:border-amber-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <FiClock className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 font-medium mb-1">
                  Last Sign-In
                </p>
                <p className="text-sm font-bold text-gray-700">
                  {user?.metadata?.lastLoginAt
                    ? new Date(
                        Number(user.metadata.lastLoginAt)
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
            </div>

            {/* Action Buttons / Edit Form */}
            <div className="space-y-4">
              {!isEditing ? (
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 text-white font-bold shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <FiEdit3 className="w-5 h-5" />
                    Edit Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-6 py-3.5 rounded-xl bg-gray-100 text-gray-600 font-semibold border border-gray-200 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 transition-all duration-300"
                  >
                    <FiLogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSaving(true);
                    try {
                      await updateUserProfile(nameInput, photoInput);
                      toast.success("Profile updated successfully!");
                      setIsEditing(false);
                    } catch (err) {
                      console.error(err);
                      toast.error(err.message || "Update failed");
                    } finally {
                      setSaving(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
                      Display Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:bg-white transition-all duration-200"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
                      Photo URL
                    </label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:bg-white transition-all duration-200"
                      value={photoInput}
                      onChange={(e) => setPhotoInput(e.target.value)}
                      placeholder="https://example.com/photo.jpg"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-linear-to-r from-emerald-500 to-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FiSave className="w-5 h-5" />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setNameInput(user?.displayName || "");
                        setPhotoInput(user?.photoURL || "");
                      }}
                      className="px-6 py-3.5 rounded-xl bg-gray-100 text-gray-600 font-semibold border border-gray-200 hover:bg-gray-200 transition-all duration-300"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Member since{" "}
          {user?.metadata?.creationTime
            ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })
            : "N/A"}
        </p>
      </div>
    </div>
  );
};

export default Profile;
