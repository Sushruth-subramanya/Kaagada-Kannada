import { Link, Navigate } from "react-router";
import { useAuth } from "react-oidc-context";

export default function CallbackPage() {
  const auth = useAuth();
  if (auth.error) {
    console.error("auth.callback_failed", auth.error.message);
    return <p>Sign-in failed. <Link to="/login">Try again</Link></p>;
  }
  if (auth.isLoading) return <p>Signing you in…</p>;
  return <Navigate to={auth.isAuthenticated ? "/home" : "/login"} replace />;
}