import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "react-oidc-context";
import { authConfig } from "./authConfig";
import App from "./App";
import "./Styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider {...authConfig}>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);