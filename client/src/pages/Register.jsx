import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthProvider";
import { toast } from "react-hot-toast";

export default function Register() {
  const { register, googleLogin } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const [loading, setLoading] = useState(false);

  const validatePassword = (password) => {
    if (password.length < 6) {
      return "Password must be at least 6 characters.";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }

    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }

    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value.trim();
    const photo = form.photo.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match.");
    }

    const passwordError = validatePassword(password);

    if (passwordError) {
      return toast.error(passwordError);
    }

    try {
      setLoading(true);

      const result = await register(
        name,
        photo,
        email,
        password
      );

      toast.success("Registration successful.");

      const { data } = await api.get("/me");
      navigate(from || `/dashboard/${data?.role || "member"}`, {
        replace: true,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setLoading(true);

      const result = await googleLogin();
      const token = await result.user.getIdToken();
      await api.post("/auth/login", { token });
      await api.post("/users", { name: result.user.displayName, email: result.user.email, image: result.user.photoURL });

      toast.success("Registration successful.");

      navigate(from || "/dashboard/user", {
        replace: true,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl">

        <div className="card-body">

          <h2 className="text-3xl font-bold text-center">
            Register
          </h2>

          <form
            onSubmit={handleRegister}
            className="space-y-4 mt-4"
          >

            <input
              name="name"
              type="text"
              placeholder="Full Name"
              className="input input-bordered w-full"
              
            />

            <input
              name="photo"
              type="url"
              placeholder="Photo URL"
              className="input input-bordered w-full"
              
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              required
            />

            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="input input-bordered w-full"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading
                ? "Creating Account..."
                : "Register"}
            </button>

          </form>

          <div className="divider">
            OR
          </div>

          <button
            onClick={handleGoogle}
            disabled={loading}
            className="btn btn-outline w-full"
          >
            Continue with Google
          </button>

          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold"
            >
              Login
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}
