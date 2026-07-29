import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import api from "../../api";

export default function AddClass() {

    const {
        register,
        handleSubmit,
        reset
    } = useForm();

    const submit = async (data) => {

        try {

            await api.post("/classes", data);

            toast.success("Class Added");

            reset();

        }

        catch {

            toast.error("Unable to add class");

        }

    };

    return (

        <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

                <h2 className="text-4xl font-black mb-6">

                    Add New Class

                </h2>

                <form
                    onSubmit={handleSubmit(submit)}
                    className="grid md:grid-cols-2 gap-5">

                    <input
                        {...register("title")}
                        placeholder="Title"
                        className="input input-bordered"
                    />

                    <input
                        {...register("trainer")}
                        placeholder="Trainer"
                        className="input input-bordered"
                    />

                    <input
                        {...register("category")}
                        placeholder="Category"
                        className="input input-bordered"
                    />

                    <input
                        type="number"
                        {...register("price")}
                        placeholder="Price"
                        className="input input-bordered"
                    />

                    <input
                        {...register("duration")}
                        placeholder="Duration"
                        className="input input-bordered"
                    />

                    <input
                        type="number"
                        {...register("availableSeats")}
                        placeholder="Seats"
                        className="input input-bordered"
                    />

                    <input
                        {...register("image")}
                        placeholder="Image URL"
                        className="input input-bordered md:col-span-2"
                    />

                    <textarea
                        {...register("description")}
                        className="textarea textarea-bordered md:col-span-2"
                        rows="5"
                    />

                    <button className="btn btn-primary md:col-span-2">

                        Add Class

                    </button>

                </form>

            </div>

        </div>

    );

}