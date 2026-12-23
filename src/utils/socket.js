import { io } from "socket.io-client";
import { BASE_URL } from "./constants";

// Connect directly to the backend. Socket.IO uses /socket.io by default;
// do not use /api/socket.io unless the backend is explicitly configured for it.
export const createSocketConnection = () =>
  io(BASE_URL, {
    withCredentials: true,
    transports: ["websocket", "polling"],
  });
