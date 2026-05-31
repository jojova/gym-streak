import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import Landing from "@/pages/Landing";

export default function RootRedirect() {
  const { user, isLoading, isGuest } = useAuthStore();

  if (isLoading) return null;

  if (user && !isGuest) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Landing />;
}
