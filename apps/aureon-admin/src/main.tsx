import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setAuthTokenGetter, setBaseUrl } from "@workspace/api-client-react";

// Configure API client
setAuthTokenGetter(() => localStorage.getItem("aureon_token"));
// The requirement says: setBaseUrl(import.meta.env.BASE_URL.replace(/\/$/, "") + "/api")
// But it also mentions the real API is at https://aureon-restaurant-api.vercel.app
// Usually, for a proxy setup in Vite, "/api" is correct if vite.config.ts is configured.
setBaseUrl(import.meta.env.BASE_URL.replace(/\/$/, "") + "/api");

createRoot(document.getElementById("root")!).render(<App />);
