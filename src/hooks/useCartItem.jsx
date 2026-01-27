import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
import React from "react";
// import { useEffect } from "react";
// import { useState } from "react";
import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";

const useCartItem = () => {
  const axiosSecure = useAxiosSecure();
  const {user} = useAuth();

  const { refetch, data: cartsItem = [] } = useQuery({
    queryKey: ["cartsItem", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/carts?email=${user?.email}`);
      return res.data;
    },
  });

  return [cartsItem, refetch];
};

export default useCartItem;
