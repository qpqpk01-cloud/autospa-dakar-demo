import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/unbounded/cyrillic-300.css";
import "@fontsource/unbounded/cyrillic-400.css";
import "@fontsource/golos-text/cyrillic-400.css";
import "@fontsource/golos-text/cyrillic-500.css";
import "@fontsource/jetbrains-mono/cyrillic-400.css";
import "./index.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
