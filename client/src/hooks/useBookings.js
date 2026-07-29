import { useQuery } from "@tanstack/react-query";
import api from "../api";

export default function useBookings() {
  return useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      const res = await api.get("/bookings");
      return res.data;
    },
  });
}