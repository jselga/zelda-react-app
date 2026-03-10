import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
// import "./index.css";
import App from "./App.tsx";
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

document.documentElement.setAttribute(
  "data-bs-theme",
  prefersDark ? "dark" : "light"
);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
