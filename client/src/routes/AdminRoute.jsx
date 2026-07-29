import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Loading } from "../components/Common";
import useUser from "../hooks/useUser";

export default function AdminRoute({ children }) {

    const { loading } = useAuth();

    const { userInfo, isLoading } = useUser();

    if (loading || isLoading) return <Loading />;

    if (userInfo?.role !== "admin")
        return <Navigate to="/" replace />;

    return children;
}