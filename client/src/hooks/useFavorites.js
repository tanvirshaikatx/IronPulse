import { useQuery } from "@tanstack/react-query";
import api from "../api";

export default function useFavorites() {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      const res = await api.get("/favorites");
      return res.data;
    },
  });
}