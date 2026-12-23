// API base URL for local development and production.
// Set VITE_API_BASE_URL in Vercel to your Render backend URL if you need
// to change the backend without modifying source code.
const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const BASE_URL = (
  configuredApiUrl ||
  (import.meta.env.DEV
    ? "http://localhost:3001"
    : "https://devgram-v8gp.onrender.com")
).replace(/\/$/, "");
