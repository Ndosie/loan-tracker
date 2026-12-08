import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TopLoading from "./TopLoading";

export default function PublicRoute() {
  const { user, loading } = useAuth();

  if (loading) return <TopLoading />;

  if (user) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
