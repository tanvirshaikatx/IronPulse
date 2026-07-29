import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  FaClock,
  FaDollarSign,
  FaUserTie,
  FaUsers
} from "react-icons/fa";

import api from "../api";
import { toast } from "react-hot-toast";

import useAuth from "../hooks/useAuth";
export default function Details() {

  const { id } = useParams();
  const { user } = useAuth();

  const queryClient = useQueryClient();

  const bookingMutation = useMutation({
    mutationFn: async () => {
      return await api.post("/bookings", {
        classId: id,
      });
    },

    onSuccess: () => {
      toast.success("Class booked successfully.");

      queryClient.invalidateQueries({
        queryKey: ["details", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },

    onError: (err) => {
      toast.error(
        err?.response?.data?.message ||
        "Booking failed."
      );
    },
  });
  const {
    data,
    isLoading,
  } = useQuery({

    queryKey: ["details", id],

    queryFn: async () => {

      const res = await api.get(`/classes/${id}`);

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

    <div className="container mx-auto py-20">

      <div className="hero bg-base-200 rounded-3xl shadow-xl">

        <div className="hero-content flex-col lg:flex-row">

          <img
            src={data.image}
            className="lg:w-1/2 rounded-2xl shadow-2xl"
          />

          <div>

            <div className="badge badge-primary mb-5">

              {data.category || "Fitness"}

            </div>

            <h1 className="text-5xl font-black">

              {data.title}

            </h1>

            <p className="py-6">

              {data.description}

            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">

              <div className="stat bg-base-100 rounded-xl">

                <div className="stat-figure">

                  <FaUserTie />

                </div>

                <div className="stat-title">

                  Trainer

                </div>

                <div className="stat-value text-lg">

                  {data.trainerName || data.trainer}

                </div>

              </div>

              <div className="stat bg-base-100 rounded-xl">

                <div className="stat-figure">

                  <FaClock />

                </div>

                <div className="stat-title">

                  Duration

                </div>

                <div className="stat-value text-lg">

                  {data.duration}

                </div>

              </div>

              <div className="stat bg-base-100 rounded-xl">

                <div className="stat-figure">

                  <FaUsers />

                </div>

                <div className="stat-title">

                  Seats

                </div>

                <div className="stat-value text-lg">

                  {data.availableSeats || 12}

                </div>

              </div>

              <div className="stat bg-base-100 rounded-xl">

                <div className="stat-figure">

                  <FaDollarSign />

                </div>

                <div className="stat-title">

                  Price

                </div>

                <div className="stat-value text-primary">

                  ${data.price}

                </div>

              </div>

            </div>

            <div className="flex gap-4">

              <button
                className="btn btn-primary btn-lg"
                disabled={!user || bookingMutation.isPending}
                onClick={() => bookingMutation.mutate()}
              >

                {bookingMutation.isPending
                  ? "Booking..."
                  : "Book Now"}

              </button>

              <button className="btn btn-outline btn-lg">

                Add Favorite

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}