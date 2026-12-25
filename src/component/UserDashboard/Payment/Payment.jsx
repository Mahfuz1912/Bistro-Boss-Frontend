import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckOutFrom from "./CheckOutFrom";

const stypePromise = loadStripe(`${import.meta.env.VITE_STRIPE_PK}`);
const Payment = () => {
  return (
    <div>
      {/* <h1 className="text-3xl font-extrabold">Payment Page</h1> */}
      <Elements stripe={stypePromise}>
        {/* <CheckoutForm></CheckoutForm> */}
        <CheckOutFrom />
      </Elements>
    </div>
  );
};

export default Payment;
