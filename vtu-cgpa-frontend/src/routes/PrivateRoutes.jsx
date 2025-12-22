import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { token, loading } = useAuth();

  // ⏳ Wait until auth is restored from localStorage
  if (loading) {
    return null; // or a loader
  }

  // 🔐 Real auth check
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
