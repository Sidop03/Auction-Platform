import { io } from "socket.io-client";

// Connect to backend (default to localhost:5000 if env var not set)
const URL = import.meta.env.VITE_API_URL || "http://localhost:3478";

export const socket = io(URL, {
    autoConnect: true
});