const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const BASE_URL = (
  configuredApiUrl ||
  (import.meta.env.DEV
    ? "http://localhost:3001"
    : "https://devgram-v8gp.onrender.com")
).replace(/\/$/, "");
