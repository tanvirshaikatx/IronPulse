import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../api";

export default function Profile() {
  const queryClient = useQueryClient();

  const { data: user = {} } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => (await api.get("/profile")).data,
  });

  const { register, handleSubmit, reset } = useForm({
    values: user,
  });

  const mutation = useMutation({
    mutationFn: (data) => api.put("/profile", data),
    onSuccess: () => {
      toast.success("Profile Updated");
      queryClient.invalidateQueries(["profile"]);
    },
  });

  const onSubmit = (data) => mutation.mutate(data);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">
        My Profile
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <input
          className="input input-bordered w-full"
          placeholder="Name"
          {...register("name")}
        />

        <input
          className="input input-bordered w-full"
          placeholder="Phone"
          {...register("phone")}
        />

        <input
          className="input input-bordered w-full"
          placeholder="Address"
          {...register("address")}
        />

        <input
          className="input input-bordered w-full"
          placeholder="Photo URL"
          {...register("photoURL")}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          rows={4}
          placeholder="Bio"
          {...register("bio")}
        />

        <button className="btn btn-primary">
          Save Changes
        </button>
      </form>
    </div>
  );
}