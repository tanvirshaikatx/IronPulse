import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaUserTie,
  FaUsersCog,
  FaSignOutAlt,
} from "react-icons/fa";

import ProtectedRoute from "../routes/ProtectedRoute";
import UserPages from "./UserPages";
import TrainerPages from "./TrainerPages";
import AdminPages from "./AdminPages";
import useUser from "../hooks/useUser";
import useAuth from "../hooks/useAuth";
import Profile from "../pages/Profile";
import EditClass from "../pages/trainer/EditClass";
import AdminRoute from "../routes/AdminRoute";
import TrainerRoute from "../routes/TrainerRoute";
export default function Dashboard() {
  const { userInfo, isLoading } = useUser();
  const { logout } = useAuth();

  if (isLoading) return <div className="min-h-screen grid place-items-center"><span className="loading loading-spinner loading-lg" /></div>;
  const rolePath = userInfo?.role === "admin" ? "admin" : userInfo?.role === "trainer" ? "trainer" : "user";
  return (
    <ProtectedRoute>
      <div className="drawer lg:drawer-open min-h-screen">

        <input
          id="dashboard-drawer"
          type="checkbox"
          className="drawer-toggle"
        />

        {/* Main Content */}
        <div className="drawer-content bg-base-100">

          <div className="navbar bg-base-100 shadow-lg lg:hidden">

            <div className="flex-none">
              <label
                htmlFor="dashboard-drawer"
                className="btn btn-square btn-ghost"
              >
                ☰
              </label>
            </div>

            <div className="flex-1">
              <h1 className="text-xl font-bold">
                Dashboard
              </h1>
            </div>

          </div>

          <main className="p-6">

            <Routes>

              <Route index element={<Navigate to={rolePath} replace />} />

              <Route
                path="user/*"
                element={<UserPages />}
              />

              <Route
                path="trainer/*"
                element={<TrainerRoute><TrainerPages /></TrainerRoute>}
              />

              <Route
                path="admin/*"
                element={<AdminRoute><AdminPages /></AdminRoute>}
              />
              <Route path="edit/:id" element={<EditClass />} />
              <Route path="profile" element={<Profile />} />
            </Routes>

          </main>

        </div>

        {/* Sidebar */}
        <div className="drawer-side">

          <label
            htmlFor="dashboard-drawer"
            className="drawer-overlay"
          ></label>

          <aside className="w-72 min-h-full bg-base-200">

            <div className="p-6">

              <h2 className="text-3xl font-black text-primary">
                IronPulse
              </h2>

              <p className="opacity-60 mb-8">
                Dashboard
              </p>

              <ul className="menu w-full gap-2">

                <li>
                  <NavLink to="/dashboard">
                    <FaHome />
                    Overview
                  </NavLink>
                </li>

                {userInfo?.role === "member" && (
                  <li>
                    <NavLink to="/dashboard/user">
                      <FaUser />
                      User Panel
                    </NavLink>
                  </li>
                )}

                {userInfo?.role === "trainer" && (
                  <li>
                    <NavLink to="/dashboard/trainer">
                      <FaUserTie />
                      Trainer Panel
                    </NavLink>
                  </li>
                )}

                {userInfo?.role === "admin" && (
                  <li>
                    <NavLink to="/dashboard/admin">
                      <FaUsersCog />
                      Admin Panel
                    </NavLink>
                  </li>
                )}

                <div className="divider"></div>

                <li>
                  <button onClick={logout}>
                    <FaSignOutAlt />
                    Logout
                  </button>
                </li>

                <li>
                  <NavLink to="profile">Profile</NavLink>
                </li>

              </ul>

            </div>

          </aside>

        </div>

      </div>
    </ProtectedRoute>
  );
}
