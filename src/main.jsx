import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { ThemeProvider } from "./Component/Contexts/ThemeContext.jsx"; // ✅ Import ThemeProvider

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* ✅ Wrap App inside ThemeProvider */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
