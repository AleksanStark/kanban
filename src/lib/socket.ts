import { io } from "socket.io-client";

export const socket = io(
  "https://kanban-backend-production-bf5d.up.railway.app",
  {
    autoConnect: true,
  }
);
