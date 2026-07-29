import { Routes, Route, NavLink } from "react-router-dom";
import {
  FaHeart,
  FaCalendarCheck,
  FaUser,
  FaChartLine,
} from "react-icons/fa";

import Favorites from "./Favorites";
import useBookings from "../hooks/useBookings";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "../api";

import Profile from "../pages/Profile";

function DashboardHome() {
  return (
    <div className="space-y-8">

      <div className="hero bg-base-200 rounded-3xl">
        <div className="hero-content text-center py-16">
          <div>
            <h1 className="text-5xl font-black">
              Welcome 👋
            </h1>

            <p className="mt-4 opacity-70">
              Manage your fitness journey from one place.
            </p>
          </div>
        </div>
      </div>

      <div className="stats shadow w-full stats-vertical lg:stats-horizontal">

        <div className="stat">
          <div className="stat-figure text-primary">
            <FaHeart size={28} />
          </div>

          <div className="stat-title">
            Favorite Classes
          </div>

          <div className="stat-value text-primary">
            --
          </div>
        </div>

        <div className="stat">
          <div className="stat-figure text-success">
            <FaCalendarCheck size={28} />
          </div>

          <div className="stat-title">
            My Bookings
          </div>

          <div className="stat-value text-success">
            --
          </div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary">
            <FaChartLine size={28} />
          </div>

          <div className="stat-title">
            Completed Classes
          </div>

          <div className="stat-value text-secondary">
            --
          </div>
        </div>

      </div>

    </div>
  );
}

function Bookings() {

    const queryClient = useQueryClient();

    const {
        data = [],
        isLoading,
    } = useBookings();

    const cancelMutation = useMutation({

        mutationFn: async (id) => {

            await api.delete(`/bookings/${id}`);

        },

        onSuccess: () => {

            toast.success("Booking cancelled.");

            queryClient.invalidateQueries({
                queryKey: ["bookings"],
            });

        }

    });

    if (isLoading) {

        return (

            <div className="flex justify-center py-20">

                <span className="loading loading-spinner loading-lg"></span>

            </div>

        );

    }

    return (

        <div>

            <h2 className="text-4xl font-black mb-8">

                My Bookings

            </h2>

            {

                data.length === 0 && (

                    <div className="alert">

                        No bookings found.

                    </div>

                )

            }

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    data.map((booking) => (

                        <div
                            key={booking._id}
                            className="card bg-base-200 shadow-xl"
                        >

                            <figure>

                                <img
                                    src={booking.class.image}
                                    className="h-56 w-full object-cover"
                                />

                            </figure>

                            <div className="card-body">

                                <h2 className="card-title">

                                    {booking.class.title}

                                </h2>

                                <p>

                                    {booking.class.description}

                                </p>

                                <div className="badge badge-success">

                                    {booking.status}

                                </div>

                                <div className="card-actions justify-end mt-4">

                                    <button
                                        className="btn btn-error"
                                        onClick={() =>
                                            cancelMutation.mutate(booking._id)
                                        }
                                    >

                                        Cancel Booking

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



export default function UserPages() {

  return (

    <div className="grid lg:grid-cols-12 gap-8">

      {/* Sidebar */}

      <div className="lg:col-span-3">

        <div className="card bg-base-200 shadow-xl sticky top-5">

          <div className="card-body">

            <h2 className="text-2xl font-bold">
              User Menu
            </h2>

            <ul className="menu mt-4 rounded-box">

              <li>

                <NavLink to="/dashboard/user">

                  <FaChartLine />

                  Dashboard

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/user/favorites">

                  <FaHeart />

                  Favorites

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/user/bookings">

                  <FaCalendarCheck />

                  My Bookings

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/user/profile">

                  <FaUser />

                  Profile

                </NavLink>

              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* Content */}

      <div className="lg:col-span-9">

        <Routes>

          <Route
            index
            element={<DashboardHome />}
          />

          <Route
            path="favorites"
            element={<Favorites />}
          />

          <Route
            path="bookings"
            element={<Bookings />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />

        </Routes>
      </div>

    </div>

  );

}
