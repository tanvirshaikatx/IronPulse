import { useQuery } from "@tanstack/react-query";
import api from "../../api";

export default function ManageMembership() {

  const { data = [], isLoading } = useQuery({
    queryKey: ["membershipPlans"],
    queryFn: async () => {
      const res = await api.get("/membership-plans");
      return res.data;
    },
  });

  if (isLoading) {
    return <span className="loading loading-spinner"></span>;
  }

  return (

    <div>

      <h2 className="text-3xl font-bold mb-6">
        Membership Plans
      </h2>

      <div className="overflow-x-auto">

        <table className="table">

          <thead>

            <tr>

              <th>Name</th>

              <th>Price</th>

              <th>Duration</th>

              <th></th>

            </tr>

          </thead>

          <tbody>

            {data.map((plan) => (

              <tr key={plan._id}>

                <td>{plan.name}</td>

                <td>${plan.price}</td>

                <td>{plan.duration} Days</td>

                <td>

                  <button className="btn btn-sm btn-warning">
                    Edit
                  </button>

                  <button className="btn btn-sm btn-error ml-2">
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}