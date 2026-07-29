import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

import api from "../../api";

export default function EditClass() {
  const { id } = useParams();

  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const { isLoading } = useQuery({
    queryKey: ["editClass", id],

    queryFn: async () => {
      const res = await api.get(`/classes/${id}`);

      reset(res.data);

      return res.data;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      await api.put(`/classes/${id}`, data);
    },

    onSuccess: () => {
      toast.success("Class updated successfully.");

      queryClient.invalidateQueries({
        queryKey: ["trainerClasses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["details", id],
      });

      navigate("/dashboard/trainer/my-classes");
    },

    onError: () => {
      toast.error("Unable to update class.");
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">

      <div className="card-body">

        <h2 className="text-4xl font-black mb-8">
          Edit Class
        </h2>

        <form
          onSubmit={handleSubmit((data) => updateMutation.mutate(data))}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            {...register("title")}
            className="input input-bordered"
            placeholder="Title"
          />

          <input
            {...register("category")}
            className="input input-bordered"
            placeholder="Category"
          />

          <input
            {...register("duration")}
            className="input input-bordered"
            placeholder="Duration"
          />

          <input
            type="number"
            {...register("price")}
            className="input input-bordered"
            placeholder="Price"
          />

          <input
            type="number"
            {...register("availableSeats")}
            className="input input-bordered"
            placeholder="Available Seats"
          />

          <input
            {...register("image")}
            className="input input-bordered md:col-span-2"
            placeholder="Image URL"
          />

          <textarea
            {...register("description")}
            className="textarea textarea-bordered md:col-span-2"
            rows="5"
          />

          <button
            className="btn btn-primary md:col-span-2"
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending
              ? "Updating..."
              : "Update Class"}
          </button>

        </form>

      </div>

    </div>
  );
}