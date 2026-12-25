import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";

const useCartItem = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { refetch, data: cartsItem = [], isLoading } = useQuery({
    queryKey: ["cartsItem", user?.email],
    enabled: !loading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get(`/carts?email=${user.email}`);
      return res.data;
    },
  });

  return [cartsItem, refetch, isLoading];
};

export default useCartItem;
