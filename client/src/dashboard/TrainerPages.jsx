import { Routes, Route, NavLink } from "react-router-dom";
import {
  FaPlus,
  FaDumbbell,
  FaUsers
} from "react-icons/fa";

import AddClass from "../pages/trainer/AddClass";
import MyClasses from "../pages/trainer/MyClasses";

function DashboardHome() {
  return (
    <div className="space-y-8">

      <div className="hero bg-base-200 rounded-3xl">
        <div className="hero-content text-center py-16">

          <div>

            <h1 className="text-5xl font-black">

              Trainer Dashboard

            </h1>

            <p className="opacity-70 mt-4">

              Manage your fitness classes and members.

            </p>

          </div>

        </div>
      </div>

      <div className="stats shadow w-full">

        <div className="stat">

          <div className="stat-title">

            My Classes

          </div>

          <div className="stat-value text-primary">

            --

          </div>

        </div>

        <div className="stat">

          <div className="stat-title">

            Students

          </div>

          <div className="stat-value text-secondary">

            --

          </div>

        </div>

      </div>

    </div>
  );
}

export default function TrainerPages() {

  return (

    <div className="grid lg:grid-cols-12 gap-8">

      <div className="lg:col-span-3">

        <div className="card bg-base-200 shadow-xl">

          <div className="card-body">

            <h2 className="text-2xl font-bold">

              Trainer Menu

            </h2>

            <ul className="menu mt-4">

              <li>

                <NavLink to="/dashboard/trainer">

                  <FaUsers />

                  Dashboard

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/trainer/add-class">

                  <FaPlus />

                  Add Class

                </NavLink>

              </li>

              <li>

                <NavLink to="/dashboard/trainer/my-classes">

                  <FaDumbbell />

                  My Classes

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
            path="add-class"
            element={<AddClass />}
          />

          <Route
            path="my-classes"
            element={<MyClasses />}
          />

        </Routes>

      </div>

    </div>

  );

}