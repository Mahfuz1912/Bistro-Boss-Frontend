import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";
import { useQuery } from "@tanstack/react-query";

const useUsersData = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: users = [], refetch, isLoading } = useQuery({
    queryKey: ["users", user?.email],
    enabled: !loading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  return [users, refetch, isLoading];
};

export default useUsersData;
