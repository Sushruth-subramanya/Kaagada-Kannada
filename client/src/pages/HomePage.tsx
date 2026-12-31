import { useAuth } from "react-oidc-context";
import { logoutUrl } from "../authConfig";

export default function HomePage() {
  const auth = useAuth();
  const logout = async () => {
    await auth.removeUser();
    window.location.assign(logoutUrl());
  };
  return (
    <main className="screen">
      <div>
        <h1>Namaskara, {auth.user?.profile.email}</h1>
        <button onClick={logout}>Log out</button>
      </div>
    </main>
  );
}