import { Routes, Route, Navigate } from "react-router";
import SplashPage from "./pages/SplashPage";
import LoginPage from "./pages/LoginPage";
import RequireAuth from "./RequireAuth";
import HomePage from "./pages/HomePage";
import CallbackPage from "./pages/CallbackPage";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/callback" element={<CallbackPage />} />
      <Route path="/home" element={<RequireAuth><HomePage /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}