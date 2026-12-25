import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";
import { useQuery } from "@tanstack/react-query";

const useRole = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data, isPending: isRoleLoading } = useQuery({
    queryKey: [user?.email, "roleInfo"],
    enabled:
      !loading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/admin/${user.email}`);
      return res.data;
    },
  });

  const role = data?.role || (data?.superAdmin ? "superadmin" : data?.admin ? "admin" : "user");
  const isSuperAdmin = Boolean(data?.superAdmin || role === "superadmin");
  const isAdmin = Boolean(data?.admin || role === "admin");

  return {
    role,
    isAdmin,
    isSuperAdmin,
    branchId: data?.branchId || null,
    isRoleLoading,
  };
};

export default useRole;
