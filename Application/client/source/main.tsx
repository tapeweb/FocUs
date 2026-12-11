import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/core/App";
import { AppProvider } from "@/core/providers/AppProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
        <AppProvider>
          <App />
        </AppProvider>
  </StrictMode>,
);
