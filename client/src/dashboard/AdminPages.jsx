import { Routes, Route, NavLink } from "react-router-dom";
import {
  FaUsers,
  FaDumbbell,
  FaChartBar,
} from "react-icons/fa";

import ManageUsers from "../pages/admin/ManageUsers";
import ManageClasses from "../pages/admin/ManageClasses";

function DashboardHome() {
  return (
    <div className="space-y-8">

      <div className="hero bg-base-200 rounded-3xl">

        <div className="hero-content text-center py-16">

          <div>

            <h1 className="text-5xl font-black">

              Admin Dashboard

            </h1>

            <p className="mt-4 opacity-70">

              Manage users, trainers and fitness classes.

            </p>

          </div>

        </div>

      </div>

      <div className="stats shadow w-full stats-vertical lg:stats-horizontal">

        <div className="stat">

          <div className="stat-title">

            Total Users

          </div>

          <div className="stat-value text-primary">

            --

          </div>

        </div>

        <div className="stat">

          <div className="stat-title">

            Total Classes

          </div>

          <div className="stat-value text-secondary">

            --

          </div>

        </div>

        <div className="stat">

          <div className="stat-title">

            Total Trainers

          </div>

          <div className="stat-value text-success">

            --

          </div>

        </div>

      </div>

    </div>
  );
}

export default function AdminPages() {

  return (

    <div className="grid lg:grid-cols-12 gap-8">

      <div className="lg:col-span-3">

        <div className="card bg-base-200 shadow-xl">

          <div className="card-body">

            <h2 className="text-2xl font-bold">

              Admin Menu

            </h2>

            <ul className="menu mt-4">

              <li>

                <NavLink to="/dashboard/admin">

                  <FaChartBar />

                  Dashboard

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/admin/users">

                  <FaUsers />

                  Manage Users

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/admin/classes">

                  <FaDumbbell />

                  Manage Classes

                </NavLink>

              </li>

            </ul>

          </div>

        </div>

      </div>

      <div className="lg:col-span-9">

        <Routes>

          <Route
            index
            element={<DashboardHome />}
          />

          <Route
            path="users"
            element={<ManageUsers />}
          />

          <Route
            path="classes"
            element={<ManageClasses />}
          />

        </Routes>

      </div>

    </div>

  );

}