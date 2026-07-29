import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "../api";
import useFavorites from "../hooks/useFavorites";
import useAuth from "../hooks/useAuth";

export default function FavoriteButton({ classId }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data = [] } = useFavorites();

  const favorite = data.find((item) => item._id === classId);

  const addMutation = useMutation({
    mutationFn: async () => {
      await api.post("/favorites", { classId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["favorites"],
      });

      toast.success("Added to favorites");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Unable to add favorite"
      );
    },
  });

  const removeMutation = useMutation({
    mutationFn: async () => {
      await api.delete(`/favorites/${classId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["favorites"],
      });

      toast.success("Removed from favorites");
    },
  });

  if (!user) return null;

  return (
    <button
      className="btn btn-circle btn-outline"
      onClick={() =>
        favorite
          ? removeMutation.mutate()
          : addMutation.mutate()
      }
      aria-label={
        favorite ? "Remove from favorites" : "Add to favorites"
      }
    >
      {favorite ? (
        <FaHeart className="text-error text-lg" />
      ) : (
        <FaRegHeart className="text-lg" />
      )}
    </button>
  );
}