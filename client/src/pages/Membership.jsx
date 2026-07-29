import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import api from "../api";

export default function Membership() {
  const { data: plans = [], isLoading } = useQuery({
    queryKey: ["membershipPlans"],
    queryFn: async () => {
      const res = await api.get("/membership-plans");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16 px-4">

      <h2 className="text-4xl font-bold text-center mb-10">
        Membership Plans
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {plans.map((plan) => (

          <div
            key={plan._id}
            className="card bg-base-100 shadow-xl border"
          >
            <div className="card-body">

              <h2 className="card-title text-3xl">
                {plan.name}
              </h2>

              <h1 className="text-5xl font-bold text-primary">
                ${plan.price}
              </h1>

              <p>
                {plan.description}
              </p>

              <ul className="space-y-2 mt-4">

                {plan.features.map((feature, index) => (

                  <li key={index}>
                    ✔ {feature}
                  </li>

                ))}

              </ul>

              <div className="card-actions mt-6">

                <Link
                  to={`/payment/${plan._id}`}
                  className="btn btn-primary w-full"
                >
                  Buy Membership
                </Link>

              </div>

            </div>
          </div>

        ))}

      </div>

    </div>
  );
}