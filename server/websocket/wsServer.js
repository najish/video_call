require('dotenv').config()
import { WebSocketServer } from "ws";
import http from "http";
import websocketHandler from "./websocketHandler.js";

// Create HTTP server (can integrate with Express later)
const server = http.createServer();

// Attach WebSocket server to HTTP server
const wss = new WebSocketServer({ server });

// On client connection
wss.on("connection", (ws, req) => {
  console.log("New client connected");

  // Delegate handling to our handler
  websocketHandler(ws, wss, req);
});

// Start server
const PORT = 8080;
server.listen(PORT, () => {
  console.log(`WebSocket server running on http://localhost:${PORT}`);
});
