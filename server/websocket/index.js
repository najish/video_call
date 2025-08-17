require('dotenv').config()
const { WebSocketServer } = require("ws");
const url = require("url");
const websocketHandler = require("./websocketHandler");
const jwt = require("jsonwebtoken");

module.exports = (server) => {
  const wss = new WebSocketServer({ server });
  const clients = new Map();

  wss.on("connection", (ws, req) => {
    // Parse query string
    const parameters = url.parse(req.url, true).query;
    const token = parameters.token;
    
    if (!token) {
      console.log("Connection rejected: No token provided");
      ws.close(4001, "Unauthorized");
      return;
    }

    let user;
    try {
      user = jwt.verify(token, 'supersecretkey');
    } catch (err) {
      console.log("Invalid token:", err.message);
      ws.close(4002, "Unauthorized");
      return;
    }

    console.log(`✅ Client connected: userId=${user.id}`);

    // Register client
    clients.set(user.id, ws);

    // Pass to handler
    websocketHandler(ws, wss, clients, req, user);

    // Cleanup on disconnect
    ws.on("close", () => {
      clients.delete(user.id);
      console.log(`❌ Client disconnected: userId=${user.id}`);
    });
  });

  return wss;
};
