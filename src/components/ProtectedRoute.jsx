import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TopLoading from "./TopLoading";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <TopLoading />;

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
