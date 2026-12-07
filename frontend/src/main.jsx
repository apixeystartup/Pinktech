import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import "./index.css";
import "./org-explorer.css";
import "./product-redesign.css";
import "./product-workspace.css";
import "./figma-skin.css";
import App from "./App";
// Wireframe alignment layer: must come after App so its shell rules win.
import "./wireframe.css";
// Pink design system: loaded last so its tokens and components win the cascade.
import "./styles/pink-ds.css";

document.documentElement.dataset.theme = "light";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#2b2a27",
            color: "#fbf8f1",
            borderRadius: "16px",
            padding: "12px 16px",
            fontFamily: "var(--pk-font)",
            fontSize: "14px",
          },
        }}
      />
    </QueryClientProvider>
  </StrictMode>,
);
