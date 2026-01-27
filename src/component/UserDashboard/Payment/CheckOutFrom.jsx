import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useCartItem from "../../../hooks/useCartItem";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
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
  const totalPrice = cartsItem.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    if (totalPrice > 0) {
      axiosSecure.post("/payment-intent", { price: totalPrice }).then((res) => {
        setClientSecret(res.data.clientSecret);
      });
    }
  }, [axiosSecure, totalPrice]);

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    if (!card) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });
    if (error) {
      setError(error.message);
    } else {
      setError("");
    }

    setProcessing(true);
    setError("");

    setTimeout(() => {
      setProcessing(false);
    }, 1500);

    // Confirm Card Payment

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: card,
          billing_details: {
            email: user?.email || "anonymous",
            name: user?.displayName || "anonymous",
          },
        },
      });
    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    } else {
      if (paymentIntent.status === "succeeded") {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Payment Successful",
          showConfirmButton: false,
          timer: 1500,
        });

        setError("");

        const paymentInfo = {
          email: user?.email,
          transactionId: paymentIntent.id,
          price: totalPrice,
          date: new Date(),
          status: "pending",
          cartIds: cartsItem.map((item) => item._id),
          menuItemId: cartsItem.map((item) => item.menuItemId),
          quantity: cartsItem.map((item) => item.quantity),
        };

        const result = await axiosSecure.post("/payments", paymentInfo);
        if (result.data.result.insertedId) {
          navigate("/dashboard/payment-history");
          refetch();
        }
      }
    }

    setProcessing(false);
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Payment Details
        </h2>
        <h1 className="font-extrabold mb-4">Total Price: ${totalPrice}</h1>

        <form onSubmit={handelSubmit} className="space-y-4">
          <div className="border rounded-md p-3 focus-within:ring-2 focus-within:ring-blue-500">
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
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition disabled:opacity-50"
          >
            {processing ? "Processing..." : "Pay Now"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckOutFrom;
