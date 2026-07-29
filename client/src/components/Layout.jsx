import { Outlet, NavLink, Link } from "react-router-dom";
import { FaBars, FaDumbbell, FaUserCircle } from "react-icons/fa";
import useAuth from "../hooks/useAuth";

export default function Layout() {
  const { user, logout } = useAuth();

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>

      <li>
        <NavLink to="/classes">Classes</NavLink>
      </li>

      <li>
        <NavLink to="/forum">Community</NavLink>
      </li>

      {user && (
        <li>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </li>
        
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-base-100">

      {/* Navbar */}

      <div className="navbar bg-base-100 shadow-lg sticky top-0 z-50">

        <div className="navbar-start">

          <div className="dropdown">

            <label tabIndex={0} className="btn btn-ghost lg:hidden">

              <FaBars />

            </label>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[100] p-2 shadow bg-base-100 rounded-box w-60"
            >
              {links}
            </ul>

          </div>

          <Link
            to="/"
            className="text-3xl font-black flex items-center gap-2 text-primary"
          >
            <FaDumbbell />

            IronPulse

          </Link>

        </div>

        <div className="navbar-center hidden lg:flex">

          <ul className="menu menu-horizontal px-1 text-base font-semibold">

            {links}

          </ul>

        </div>

        <div className="navbar-end gap-2">

          {!user ? (
            <>

              <Link
                to="/login"
                className="btn btn-ghost"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-primary"
              >
                Register
              </Link>

            </>
          ) : (
            <div className="dropdown dropdown-end">

              <label tabIndex={0} className="btn btn-circle btn-ghost avatar">

                {user.photoURL ? (
                  <div className="w-10 rounded-full">

                    <img src={user.photoURL} />

                  </div>
                ) : (
                  <FaUserCircle className="text-3xl" />
                )}

              </label>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[100] p-2 shadow bg-base-100 rounded-box w-56"
              >
                <li>
                  <Link to="/dashboard">
                    Dashboard
                  </Link>
                </li>

                <li>
                  <button onClick={logout}>
                    Logout
                  </button>
                </li>

              </ul>

            </div>
          )}

        </div>

      </div>

      <Outlet />

      {/* Footer */}

      <footer className="footer footer-center bg-neutral text-neutral-content p-12 mt-20">

        <aside>

          <FaDumbbell className="text-5xl text-primary" />

          <p className="font-bold text-xl">

            IronPulse

          </p>

          <p>

            AI Powered Fitness Platform

          </p>

          <p>

            © 2026 IronPulse. All Rights Reserved.

          </p>

        </aside>

      </footer>

    </div>
  );
}