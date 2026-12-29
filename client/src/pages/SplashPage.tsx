import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function SplashPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("effect", loading);
    if (!loading) return;
    const timer = setTimeout(() => navigate("/login"), 1500);
    return () => clearTimeout(timer); // cleanup
  }, [loading, navigate]);

  return (
    <main className="screen" onClick={() => setLoading(true)}>
      {loading ? (
        <div>
          <h1>Kannada</h1>
          <p>Loading…</p>
        </div>
      ) : (
        <button>Click anywhere to start</button>
      )}
    </main>
  );
}