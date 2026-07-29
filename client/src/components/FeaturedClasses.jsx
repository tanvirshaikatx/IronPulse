import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
    FaClock,
    FaDollarSign,
    FaDumbbell,
    FaUsers,
    FaArrowRight
} from "react-icons/fa";
import api from "../api";
import FavoriteButton from "./FavoriteButton";
export default function FeaturedClasses() {
    const {
        data = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["featured"],
        queryFn: async () => {
            const res = await api.get("/classes/featured");
            return res.data;
        },
    });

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
                <span>Failed to load featured classes.</span>
            </div>
        );
    }

    return (
        <section>

            <div className="flex justify-between items-center mb-10">

                <div>

                    <div className="badge badge-primary badge-lg">
                        Featured
                    </div>

                    <h2 className="text-5xl font-black mt-3">
                        Popular Classes
                    </h2>

                </div>

                <Link
                    to="/classes"
                    className="btn btn-outline"
                >
                    View All
                </Link>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                {data.map((item) => (

                    <div
                        key={item._id}
                        className="card bg-base-200 shadow-xl hover:shadow-2xl hover:-translate-y-2 duration-300"
                    >

                        <figure className="relative">

                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-64 w-full object-cover"
                            />

                            <div className="badge badge-primary absolute top-4 left-4">

                                {item.category || "Fitness"}

                            </div>

                        </figure>

                        <div className="card-body">

                            <h2 className="card-title text-2xl">

                                {item.title}

                            </h2>

                            <p className="opacity-70 line-clamp-2">

                                {item.description}

                            </p>

                            <div className="divider my-1"></div>

                            <div className="space-y-3">

                                <div className="flex justify-between">

                                    <span className="flex items-center gap-2">

                                        <FaDumbbell />

                                        {item.trainerName || item.trainer}

                                    </span>

                                    <span className="badge badge-secondary">

                                        ⭐ 4.9

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="flex items-center gap-2">

                                        <FaClock />

                                        {item.duration}

                                    </span>

                                    <span className="flex items-center gap-2">

                                        <FaUsers />

                                        {item.availableSeats} Seats

                                    </span>

                                </div>

                            </div>

                            <div className="divider my-1"></div>

                            <div className="flex justify-between items-center">

                                <div className="text-primary font-black text-2xl">
                                    ${item.price}
                                </div>

                                <div className="flex gap-2">

                                    <FavoriteButton classId={item._id} />

                                    <Link
                                        to={`/details/${item._id}`}
                                        className="btn btn-primary"
                                    >
                                        Details
                                    </Link>

                                </div>

                            </div>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}