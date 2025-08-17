const handleMessage = require("./events/messageHandler");
const handleRegister = require("./events/registerHandler");

module.exports = (ws, wss, clients) => {
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg.toString());

      switch (data.type) {
        case "register":
          handleRegister(ws, clients, data);
          break;
        case "message":
          handleMessage(ws, wss, clients, data);
          break;
        default:
          console.log("Unknown message type:", data.type);
      }
    } catch (err) {
      console.error("WS parse error:", err.message);
    }
  });

  ws.on("close", () => {
    for (const [id, client] of clients) {
      if (client === ws) clients.delete(id);
    }
    console.log("Client disconnected");
  });
};
