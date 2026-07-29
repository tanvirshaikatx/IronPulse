import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import {
    FaEdit,
    FaTrash,
    FaUsers,
    FaDollarSign,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import api from "../../api";

export default function MyClasses() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const {
        data = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["trainerClasses"],
        queryFn: async () => {
            const res = await api.get("/trainer/classes");
            return res.data;
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await api.delete(`/classes/${id}`);
        },

        onSuccess: () => {
            toast.success("Class deleted successfully.");

            queryClient.invalidateQueries({
                queryKey: ["trainerClasses"],
            });
        },

        onError: () => {
            toast.error("Unable to delete class.");
        },
    });

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this class?"
        );

        if (!confirmDelete) return;

        deleteMutation.mutate(id);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="alert alert-error">
                Failed to load your classes.
            </div>
        );
    }

    return (
        <div>

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h2 className="text-4xl font-black">
                        My Classes
                    </h2>

                    <p className="opacity-70 mt-2">
                        Manage all classes you have created.
                    </p>

                </div>

            </div>

            {data.length === 0 ? (

                <div className="hero bg-base-200 rounded-2xl py-20">

                    <div className="hero-content text-center">

                        <div>

                            <h2 className="text-3xl font-bold">
                                No Classes Found
                            </h2>

                            <p className="opacity-70 mt-3">
                                You haven't added any classes yet.
                            </p>

                        </div>

                    </div>

                </div>

            ) : (

                <div className="overflow-x-auto rounded-xl shadow">

                    <table className="table table-zebra">

                        <thead>

                            <tr>

                                <th>Image</th>

                                <th>Title</th>

                                <th>Seats</th>

                                <th>Price</th>

                                <th>Bookings</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {data.map((cls) => (

                                <tr key={cls._id}>

                                    <td>

                                        <img
                                            src={cls.image}
                                            alt={cls.title}
                                            className="w-24 h-16 object-cover rounded-lg"
                                        />

                                    </td>

                                    <td>

                                        <div className="font-bold">
                                            {cls.title}
                                        </div>

                                        <div className="text-sm opacity-70">
                                            {cls.category}
                                        </div>

                                    </td>

                                    <td>

                                        <span className="badge badge-info gap-2">

                                            <FaUsers />

                                            {cls.availableSeats}

                                        </span>

                                    </td>

                                    <td>

                                        <span className="badge badge-success gap-2">

                                            <FaDollarSign />

                                            {cls.price}

                                        </span>

                                    </td>

                                    <td>

                                        <span className="badge badge-primary">

                                            {cls.bookingCount || 0}

                                        </span>

                                    </td>

                                    <td>

                                        <div className="flex gap-2">

                                            <button
                                                className="btn btn-warning btn-sm"
                                                onClick={() =>
                                                    navigate(`/dashboard/trainer/edit/${cls._id}`)
                                                }
                                            >
                                                <FaEdit />
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-error btn-sm"
                                                disabled={deleteMutation.isPending}
                                                onClick={() => handleDelete(cls._id)}
                                            >
                                                <FaTrash />
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}