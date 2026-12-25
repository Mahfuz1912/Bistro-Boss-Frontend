import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useCartItem from "../../../hooks/useCartItem";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CheckOutFrom = () => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const [cartsItem, refetch] = useCartItem();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const { user } = useAuth();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const [billingSummary, setBillingSummary] = useState({
    subtotal: 0,
    discount: 0,
    deliveryFee: 0,
    totalPrice: 0,
  });

  const localSubtotal = cartsItem.reduce(
    (sum, item) =>
      sum + parseFloat(item.price || 0) * (parseInt(item.quantity, 10) || 1),
    0,
  );

  useEffect(() => {
    if (localSubtotal > 0) {
      axiosSecure
        .post("/payment-intent", {
          couponCode: appliedCoupon?.code || null,
        })
        .then((res) => {
          setClientSecret(res.data.clientSecret);
          setBillingSummary({
            subtotal: res.data.subtotal ?? localSubtotal,
            discount: res.data.discount ?? 0,
            deliveryFee: res.data.deliveryFee ?? 0,
            totalPrice: res.data.totalPrice ?? localSubtotal,
          });
        })
        .catch((err) => {
          console.error("Payment intent error:", err);
          setError(
            err.response?.data?.message ||
              "Unable to initialize payment. Please try again.",
          );
        });
    }
  }, [axiosSecure, localSubtotal, appliedCoupon]);

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setApplyingCoupon(true);
    try {
      const res = await axiosSecure.post("/validate-coupon", { code });
      if (res.data?.valid) {
        setAppliedCoupon({ code: res.data.code, label: res.data.label });
        toast.success(`Promo "${res.data.code}" applied (${res.data.label})!`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid promo code.");
      setAppliedCoupon(null);
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret || processing) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setProcessing(true);
    setError("");

    try {
      const { error: pmError } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (pmError) {
        setError(pmError.message);
        return;
      }

      const { paymentIntent, error: confirmError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card,
            billing_details: {
              email: user?.email || "anonymous",
              name: user?.displayName || "anonymous",
            },
          },
        });

      if (confirmError) {
        setError(confirmError.message);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        const result = await axiosSecure.post("/payments", {
          transactionId: paymentIntent.id,
        });

        if (result.data?.result?.insertedId) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Payment Successful",
            text: `Transaction ID: ${paymentIntent.id}`,
            showConfirmButton: false,
            timer: 1800,
          });
          await refetch();
          navigate("/dashboard/payment-history");
        }
      }
    } catch (err) {
      console.error("Payment submission error:", err);
      setError(
        err.response?.data?.message ||
          "Payment could not be completed. Please try again.",
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh] px-4 py-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 font-inter">
        <h2 className="text-2xl font-bold text-center mb-5 text-gray-800 font-main">
          Payment Details
        </h2>

        {cartsItem.length === 0 ? (
          <p className="text-center text-gray-500 py-6">
            Your cart is empty. Add items from the shop before paying.
          </p>
        ) : (
          <form onSubmit={handelSubmit} className="space-y-4">
            {/* Promo code input */}
            <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-100">
              <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                Promo Code (try BISTRO10, WELCOME20, SAVE100)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code"
                  className="input input-bordered input-sm flex-1 bg-white uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={applyingCoupon || !couponInput.trim()}
                  className="btn btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none"
                >
                  {applyingCoupon ? "..." : "Apply"}
                </button>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between items-center text-xs text-emerald-700 mt-1.5">
                  <span>
                    Applied: <strong>{appliedCoupon.code}</strong> (
                    {appliedCoupon.label})
                  </span>
                  <button
                    type="button"
                    className="underline text-red-500"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponInput("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="text-sm space-y-1.5 border rounded-lg p-3 bg-gray-50">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳{billingSummary.subtotal.toFixed(2)}</span>
              </div>
              {billingSummary.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount</span>
                  <span>-৳{billingSummary.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>
                  {billingSummary.deliveryFee === 0
                    ? "Free"
                    : `৳${billingSummary.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base border-t pt-2 text-[#BB8506]">
                <span>Total Due</span>
                <span>৳{billingSummary.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Card Element */}
            <div className="border rounded-md p-3 focus-within:ring-2 focus-within:ring-[#D1A054]">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#32325d",
                      fontFamily: "Arial, sans-serif",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#e53e3e",
                    },
                  },
                }}
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={!stripe || processing || !clientSecret}
              className="w-full bg-[#D1A054] hover:bg-[#BB8506] text-white font-semibold py-2.5 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processing
                ? "Processing..."
                : `Pay ৳${billingSummary.totalPrice.toFixed(2)}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CheckOutFrom;
