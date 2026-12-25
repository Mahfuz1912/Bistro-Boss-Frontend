import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

import imgLogin from "../../assets/assets/others/authentication2.png";
import imgBG from "../../assets/assets/others/authentication.png";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import {
  loadCaptchaEnginge,
  LoadCanvasTemplateNoReload,
  validateCaptcha,
} from "react-simple-captcha";
import { Helmet } from "react-helmet-async";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const Login = () => {
  const { handleLoginWithGoogle, handleLogin, handlePasswordReset } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [captchaValue, setCaptchaValue] = useState("");
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const captchaInputRef = useRef(null);

  const from = location.state?.from || "/";

  useEffect(() => {
    loadCaptchaEnginge(6);
  }, []);

  const handleCaptchaChange = (value) => {
    setCaptchaValue(value);
    setCaptchaError("");
    // Reset validation state when user is typing
    if (isCaptchaValid) {
      setIsCaptchaValid(false);
    }
  };

  // Separate function to validate captcha without auto-reload
  const verifyCaptcha = () => {
    if (!captchaValue.trim()) {
      setCaptchaError("Please enter the captcha");
      setIsCaptchaValid(false);
      return false;
    }

    const isValid = validateCaptcha(captchaValue, false); // false = don't reload on failure
    setIsCaptchaValid(isValid);

    if (!isValid) {
      setCaptchaError("Captcha doesn't match. Please try again.");
    }

    return isValid;
  };

  const reloadCaptcha = () => {
    loadCaptchaEnginge(6);
    setCaptchaValue("");
    setIsCaptchaValid(false);
    setCaptchaError("");

    // Focus on captcha input after reloading
    setTimeout(() => {
      if (captchaInputRef.current) {
        captchaInputRef.current.focus();
      }
    }, 100);
  };

  const validateFormCaptcha = () => {
    return verifyCaptcha();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setCaptchaError("");

    // Validate captcha
    if (!validateFormCaptcha()) {
      setIsLoading(false);
      return;
    }

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await handleLogin(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err.message);
      // AuthProvider already displays the error toast
      reloadCaptcha();
    } finally {
      setIsLoading(false);
    }
  };
  const axiosPublic = useAxiosPublic();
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
          navigate(from, { replace: true });
        });
      });
    } catch (err) {
      console.error(err.message);
      // AuthProvider already displays the error toast
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!resetEmail) return;
    setIsLoading(true);
    try {
      await handlePasswordReset(resetEmail);
      setShowForgotPassword(false);
      setResetEmail("");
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
      style={{
        backgroundImage: `url(${imgBG})`,
      }}
    >
      {" "}
      <Helmet>
        <title>Login | Bistro Boss Restaurant</title>
      </Helmet>
      <div className="min-h-screen flex items-center p-6">
        <div
          className="hero mt-20 h-full shadow-2xl object-cover mb-20"
          style={{
            backgroundImage: `url(${imgBG})`,
          }}
        >
          <div className="w-full max-w-6xl p-9 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center font-inter">
            {/* Left Side - Image */}
            <div className="hidden lg:block">
              <img src={imgLogin} alt="Login" className="w-full h-auto" />
            </div>
            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto border border-gray-200">
              {showForgotPassword ? (
                /* Forgot Password Form */
                <>
                  <h2 className="text-2xl font-semibold text-center mb-2 text-gray-800">
                    Reset Password
                  </h2>
                  <p className="text-center text-gray-500 mb-6">
                    Enter your email to receive a password reset link
                  </p>
                  <form onSubmit={handleForgotPassword}>
                    <div className="space-y-4">
                      <div>
                        <label className="label-text font-medium">Email</label>
                        <input
                          type="email"
                          className="input input-bordered w-full mt-1"
                          placeholder="Enter your email"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                          "Send Reset Link"
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost w-full"
                        onClick={() => setShowForgotPassword(false)}
                      >
                        Back to Login
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                /* Login Form */
                <>
                  <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
                    Login
                  </h2>

                  {/* Email/Password Form */}
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label className="label-text font-medium">Email</label>
                        <input
                          type="email"
                          className="input input-bordered w-full mt-1"
                          placeholder="Enter your email"
                          name="email"
                          required
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center">
                          <label className="label-text font-medium">
                            Password
                          </label>
                          <button
                            type="button"
                            className="text-sm text-[rgba(209,160,84,0.7)] hover:underline"
                            onClick={() => setShowForgotPassword(true)}
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative mt-1">
                          <input
                            type={showPassword ? "text" : "password"}
                            className="input input-bordered w-full pr-10"
                            placeholder="Enter your password"
                            name="password"
                            required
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
                      </div>

                      {/* Updated Captcha Section */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="label-text font-medium">
                            Captcha Verification
                          </label>
                          <button
                            type="button"
                            onClick={reloadCaptcha}
                            className="text-sm text-[rgba(209,160,84,0.8)] hover:underline flex items-center gap-1"
                            aria-label="Reload captcha"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                              />
                            </svg>
                            Reload
                          </button>
                        </div>

                        {/* Captcha Canvas Container */}
                        <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
                          <div className="flex-1">
                            <LoadCanvasTemplateNoReload
                              reloadText=""
                              reloadColor="transparent"
                            />
                          </div>
                        </div>

                        {/* Captcha Input with Error Handling */}
                        <div className="mt-2">
                          <input
                            ref={captchaInputRef}
                            type="text"
                            className={`input input-bordered w-full ${
                              captchaError
                                ? "input-error"
                                : isCaptchaValid
                                ? "input-success"
                                : ""
                            }`}
                            placeholder="Type the characters above"
                            value={captchaValue}
                            onChange={(e) =>
                              handleCaptchaChange(e.target.value)
                            }
                            maxLength={6}
                            aria-label="Captcha input"
                            aria-describedby={
                              captchaError ? "captcha-error" : "captcha-help"
                            }
                          />

                          {/* Help Text */}
                          {!captchaError && !isCaptchaValid && captchaValue && (
                            <p
                              id="captcha-help"
                              className="text-sm text-amber-600 mt-1"
                            >
                              Enter exactly as shown (case-sensitive)
                            </p>
                          )}

                          {/* Success Message */}
                          {isCaptchaValid && (
                            <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              Captcha verified successfully
                            </p>
                          )}

                          {/* Error Message */}
                          {captchaError && (
                            <p
                              id="captcha-error"
                              className="text-sm text-red-600 mt-1 flex items-center gap-1"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {captchaError}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading || captchaValue.length < 6}
                        className={`btn w-full ${
                          captchaValue.length >= 6
                            ? "bg-[rgba(209,160,84,0.7)] hover:bg-[rgba(209,160,84,0.8)]"
                            : "bg-gray-300 cursor-not-allowed"
                        } text-white`}
                      >
                        {isLoading ? (
                          <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                          "Sign In"
                        )}
                      </button>
                    </div>
                  </form>

                  {/* Register Link */}
                  <p className="text-center text-[rgba(209,160,84,0.7)] text-xl font-medium mt-6">
                    New here?{" "}
                    <Link
                      to="/register"
                      className="text-[rgba(209,160,84,0.7)] text-xl font-medium hover:underline"
                    >
                      Create a New Account
                    </Link>
                  </p>

                  {/* Divider */}
                  <div className="flex justify-center items-center my-4 text-center">
                    <p className="px-3 text-[rgba(68,68,68,1)] text-xl font-medium text-center">
                      Or Sign in With
                    </p>
                  </div>

                  {/* Social Login Buttons */}
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={handleGoogleLogin}
                      className="btn rounded-full border-gray-500 border-2 p-2 hover:bg-gray-50 transition-colors"
                      disabled={isLoading}
                    >
                      <FcGoogle size={24} />
                    </button>
                    <button
                      className="btn rounded-full border-2 border-gray-500 p-3 hover:bg-gray-50 transition-colors"
                      disabled={isLoading}
                    >
                      <FaFacebookF size={21} />
                    </button>
                    <button
                      className="btn rounded-full border-gray-500 border-2 p-2 hover:bg-gray-50 transition-colors"
                      disabled={isLoading}
                    >
                      <FaXTwitter size={24} />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
