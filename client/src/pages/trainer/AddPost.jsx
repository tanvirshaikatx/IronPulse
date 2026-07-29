import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import toast from "react-hot-toast";

export default function AddPost() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    await api.post("/forum", data);

    toast.success("Post Published");

    reset();

    navigate("/forum");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Create Forum Post
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <input
          className="input input-bordered w-full"
          placeholder="Title"
          {...register("title", { required: true })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          rows={8}
          placeholder="Write something..."
          {...register("content", { required: true })}
        />

        <button className="btn btn-primary">
          Publish
        </button>
      </form>
    </div>
  );
}