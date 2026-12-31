import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "react-oidc-context";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const auth = useAuth();
  if (auth.isLoading) return <p>Loading…</p>;
  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}