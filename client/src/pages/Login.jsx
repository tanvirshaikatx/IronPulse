import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { AuthContext } from "../context/AuthProvider";
import api from "../api";

const demoAccounts = [
  { label: "Admin", email: "admin@gmail.com" },
  { label: "Trainer", email: "trainer@gmail.com" },
  { label: "Member", email: "user@gmail.com" },
];

export default function Login() {
  const { login, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const from = location.state?.from?.pathname;

  const finish = async (result) => {
    const token = await result.user.getIdToken();
    await api.post("/auth/login", { token });
    const { data } = await api.get("/me");
    navigate(from || `/dashboard/${data?.role || "member"}`, { replace: true });
  };
  const submit = async (event) => {
    event.preventDefault(); setLoading(true);
    try { await finish(await login(event.target.email.value.trim(), event.target.password.value)); toast.success("Welcome back."); }
    catch (error) { toast.error(error.code === "auth/invalid-credential" ? "Incorrect email or password." : error.message); }
    finally { setLoading(false); }
  };
  const demoLogin = async (email) => {
    setLoading(true);
    try { await finish(await login(email, "Demo123!")); toast.success("Demo account signed in."); }
    catch { toast.error("Run `npm run seed` in server first to create demo account credentials."); }
    finally { setLoading(false); }
  };
  const google = async () => { setLoading(true); try { await finish(await googleLogin()); } catch (e) { toast.error(e.message); } finally { setLoading(false); } };
  return <div className="min-h-screen grid place-items-center bg-base-200 p-4"><div className="card w-full max-w-md bg-base-100 shadow-xl"><div className="card-body">
    <h1 className="text-3xl font-bold">Welcome back</h1><p className="opacity-70">Sign in to continue your fitness journey.</p>
    <div className="flex gap-2 flex-wrap"><span className="text-xs self-center opacity-60">Quick demo:</span>{demoAccounts.map((account) => <button key={account.email} disabled={loading} type="button" className="btn btn-xs btn-outline" onClick={() => demoLogin(account.email)}>{account.label}</button>)}</div>
    <form onSubmit={submit} className="space-y-4 mt-3"><input name="email" type="email" placeholder="Email address" className="input input-bordered w-full" required /><input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required /><button disabled={loading} className="btn btn-primary w-full">{loading ? "Signing in..." : "Sign in"}</button></form>
    <div className="divider">OR</div><button disabled={loading} onClick={google} className="btn btn-outline w-full">Continue with Google</button>
    <p className="text-center mt-3">New here? <Link className="link link-primary" to="/register">Create an account</Link></p>
  </div></div></div>;
}
