import { useQuery } from "@tanstack/react-query";
import api from "../api";

export default function LatestPosts() {

    const { data = [] } = useQuery({

        queryKey: ["posts"],

        queryFn: async () => {

            const res = await api.get("/forum/latest");

            return res.data;

        }

    });

    return (

        <section>

            <h2 className="text-4xl font-bold mb-10">

                Latest Community Posts

            </h2>

            <div className="grid lg:grid-cols-3 gap-8">

                {data.map(post => (

                    <div
                        key={post._id}
                        className="card bg-base-200"
                    >

                        <div className="card-body">

                            <h2 className="font-bold text-xl">

                                {post.title}

                            </h2>

                            <p>

                                {post.description}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}