import { useQuery } from "@tanstack/react-query";
import api from "../../api";

export default function ManageClasses() {

    const {

        data = [],

        isLoading

    } = useQuery({

        queryKey: ["allClasses"],

        queryFn: async () => {

            const res = await api.get("/classes", { params: { all: true, limit: 100 } });

            return res.data.classes || res.data;

        }

    });

    if (isLoading)

        return (

            <div className="flex justify-center py-20">

                <span className="loading loading-spinner loading-lg"></span>

            </div>

        );

    return (

        <div>

            <h2 className="text-4xl font-black mb-8">

                Manage Classes

            </h2>

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    data.map(cls => (

                        <div
                            key={cls._id}
                            className="card bg-base-200 shadow-xl">

                            <figure>

                                <img
                                    src={cls.image}
                                    className="h-56 w-full object-cover"
                                />

                            </figure>

                            <div className="card-body">

                                <h2 className="card-title">

                                    {cls.title}

                                </h2>

                                <p>

                                    {cls.description}

                                </p>

                                <div className="flex justify-between">

                                    <span className="badge">

                                        {cls.category}

                                    </span>

                                    <span className="badge badge-success">

                                        ${cls.price}

                                    </span>

                                </div>

                                <div className="card-actions justify-end">

                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={async () => {
                                            await api.patch(`/classes/${cls._id}/approve`);
                                            window.location.reload();
                                        }}
                                    >
                                        Approve
                                    </button>

                                    <button
                                        className="btn btn-error btn-sm"
                                        onClick={async () => {
                                            await api.delete(`/admin/classes/${cls._id}`);
                                            window.location.reload();
                                        }}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}
