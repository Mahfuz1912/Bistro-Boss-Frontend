import React from "react";
import useAxiosSecure from "./useAxiosSecure";
// import useAuth from "./useAuth";
import { useQuery } from "@tanstack/react-query";

const useUsersData = () => {
  const axiosSecure = useAxiosSecure();
  // const { user } = useAuth();
  const { data: users = [], refetch } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  return [users, refetch];
};

export default useUsersData;
