import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

export const useMenuData = () => {
  const axiosPublic = useAxiosPublic();

  const { data: allFood = [], isPending:loading, refetch } = useQuery({
    queryKey: ["allFood"],
    queryFn: async () => {
      const res = await axiosPublic.get("/menu");
      return res.data;
    },
  });

  return [allFood, loading, refetch];
};
