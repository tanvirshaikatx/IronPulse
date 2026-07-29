import { Link } from "react-router-dom";
import useFavorites from "../hooks/useFavorites";
export default function Favorites() {
  const { data = [], isLoading } = useFavorites();

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div>

      <h1 className="text-4xl font-black mb-8">
        My Favorites
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        {data.map((item) => (

          <div
            key={item._id}
            className="card bg-base-200 shadow-xl"
          >

            <figure>
              <img
                src={item.image}
                alt={item.title}
                className="h-56 w-full object-cover"
              />
            </figure>

            <div className="card-body">

              <h2 className="card-title">
                {item.title}
              </h2>

              <p className="line-clamp-2">
                {item.description}
              </p>

              <div className="card-actions justify-end">

                <Link
                  to={`/details/${item._id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>

              </div>

            </div>

          </div>

        ))}

        {data.length === 0 && (
          <div className="col-span-full text-center opacity-70">
            You haven't added any favorite classes yet.
          </div>
        )}

      </div>

    </div>
  );
}