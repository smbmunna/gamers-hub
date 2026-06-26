import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "@/components/ui/provider";
import { system } from "./theme.ts";
//import './index.css'
import App from "./App.tsx";
import { Analytics } from "@vercel/analytics/react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider value={system}>
      <App />
      <Analytics />
    </Provider>
  </StrictMode>,
);
