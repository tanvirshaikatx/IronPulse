import { useQuery } from "@tanstack/react-query";
import api from "../../api";

export default function ManageUsers() {

    const {

        data = [],

        isLoading

    } = useQuery({

        queryKey: ["users"],

        queryFn: async () => {

            const res = await api.get("/users");

            return res.data;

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

                Manage Users

            </h2>

            <div className="overflow-x-auto">

                <table className="table table-zebra">

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Role</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            data.map(user => (

                                <tr key={user._id}>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>

                                        <span className="badge badge-primary">

                                            {user.role}

                                        </span>

                                    </td>

                                    <td>

                                        <select
                                            className="select select-bordered select-sm"
                                            defaultValue={user.role}
                                            onChange={async (e) => {
                                                try {
                                                    await api.patch(`/users/${user._id}/role`, {
                                                        role: e.target.value,
                                                    });

                                                    window.location.reload();
                                                } catch {
                                                    alert("Unable to change role.");
                                                }
                                            }}
                                        >
                                            <option value="member">Member</option>
                                            <option value="trainer">Trainer</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}