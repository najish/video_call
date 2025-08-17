const { saveMessage } = require('../../controllers/messageController');

module.exports = async (ws, wss, clients, data) => {   // ✅ make it async
  console.log("Message received:", data);

  try {
    // `data` is already parsed in websocketHandler.js
    const { to, from, message } = data;

    // make sure "to" is a string key if you stored it as string in clients map
    const targetClient = clients.get(parseInt(to));

    if (targetClient && targetClient.readyState === ws.OPEN) {
      targetClient.send(JSON.stringify({
        type: "message",
        from,
        message
      }));

      // ✅ Save message to DB
      await saveMessage({ from, to, message });
    } else {
      ws.send(JSON.stringify({
        type: "error",
        message: `User ${to} not connected`
      }));
    }
  } catch (err) {
    console.error("Invalid message:", err);
    ws.send(JSON.stringify({ type: "error", message: "Invalid JSON" }));
  }
};
