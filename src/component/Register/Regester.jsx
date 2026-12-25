import React, { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { toast } from "react-toastify";
import { useNavigate, Link, useLocation } from "react-router-dom";
import imgLogin from "../../assets/assets/others/authentication2.png";
import imgBG from "../../assets/assets/others/authentication.png";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const Register = () => {
  const { handleRegister, updateUserProfile, handleLoginWithGoogle } =
    useAuth();

  const axiosPublic = useAxiosPublic();

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const name = e.target.name.value.trim();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const retypePassword = e.target.retypePassword.value;
    const rawImgUrl = e.target.imgUrl.value.trim();

    // 🔹 Auto-generate avatar
    const imgUrl =
      rawImgUrl ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name
      )}&background=D1A054&color=ffffff&size=256`;

    // 🔐 Validation
    if (password.length < 6) {
      setIsLoading(false);
      return toast.warn("Password must be at least 6 characters");
    }

    if (password !== retypePassword) {
      setIsLoading(false);
      return toast.warn("Passwords do not match");
    }

    if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      setIsLoading(false);
      return setError(
        "Password must contain uppercase, lowercase and a number."
      );
    }

    try {
      await handleRegister(email, password);
      await updateUserProfile(name, imgUrl).then(() => {
        // Save user to database
        const savedUser = { name, email };
        axiosPublic.post("/users", savedUser).then((res) => {
          if (res.data.insertedId) {
            console.log("User saved to database");
            navigate(location.state?.from || "/");
          }
        });
      });
      // await auth.signOut();

      // toast.success("Account created successfully!");
    } catch (err) {
      console.error(err);
      setError(err?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await handleLoginWithGoogle().then((result) => {
        const saveUserInfo = {
          email: result.user?.email,
          name: result.user?.displayName,
        };
        axiosPublic.post("/users", saveUserInfo).then((res) => {
          console.log("Google login user saved:", res.data);
          navigate(location.state?.from || "/", { replace: true });
        });
      });
    } catch (err) {
      console.error(err.message);
      // AuthProvider already displays the error toast
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="hero min-h-[500px] object-cover"
      style={{ backgroundImage: `url(${imgBG})` }}
    >
      <Helmet>
        <title>Register | Bistro Boss Restaurant</title>
      </Helmet>
      <div className="min-h-screen flex items-center p-6">
        <div
          className="hero mt-20 shadow-2xl mb-20"
          style={{ backgroundImage: `url(${imgBG})` }}
        >
          <div className="w-full max-w-6xl p-9 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center font-inter">
            {/* Form */}
            <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md mx-auto border">
              <h2 className="text-4xl font-bold text-center mb-6">Sign Up</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    className="input input-bordered w-full mt-1"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="input input-bordered w-full mt-1"
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Create a strong password"
                      className="input input-bordered w-full pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    At least 6 characters, including uppercase, lowercase and a
                    number
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="retypePassword"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Confirm Password
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="retypePassword"
                      name="retypePassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      placeholder="Re-type your password"
                      className="input input-bordered w-full pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <FiEyeOff size={18} />
                      ) : (
                        <FiEye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label
                    htmlFor="imgUrl"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Profile Image URL{" "}
                    <span className="text-xs text-gray-400">(Optional)</span>
                  </label>
                  <input
                    id="imgUrl"
                    name="imgUrl"
                    type="text"
                    placeholder="https://example.com/avatar.jpg"
                    className="input input-bordered w-full mt-1"
                  />
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn bg-[rgba(209,160,84,0.7)] text-white w-full"
                >
                  {isLoading ? "Creating Account..." : "Sign Up"}
                </button>
              </form>

              <p className="text-center mt-4 text-sm">
                Already registered?{" "}
                <Link to="/login" className="underline">
                  Login
                </Link>
              </p>

              {/* Social */}
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={handleGoogleLogin}
                  className="btn btn-outline rounded-full"
                >
                  <FcGoogle size={22} />
                </button>
                <button className="btn btn-outline rounded-full">
                  <FaFacebookF />
                </button>
                <button className="btn btn-outline rounded-full">
                  <FaXTwitter />
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="hidden lg:block">
              <img src={imgLogin} alt="Register" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
