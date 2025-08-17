// src/services/wsService.js
class WebSocketService {
  constructor() {
    this.ws = null;
    this.listeners = {};
  }

  connect(token, userId) {
    return new Promise((resolve, reject) => {
      const url = `ws://localhost:5000?token=${token}`;

      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        console.log("WebSocket connected");
        this.send({ type: "register", id: userId });
        resolve();
      };

      this.ws.onerror = (err) => {
        console.error("WebSocket error:", err);
        reject(err);
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (this.listeners[data.type]) {
            this.listeners[data.type].forEach((cb) => cb(data));
          }
        } catch (err) {
          console.error("Invalid WebSocket message:", err);
        }
      };

      this.ws.onclose = () => {
        console.log("WebSocket disconnected");
      };
    });
  }

  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.warn("Cannot send message, socket not open");
    }
  }

  on(type, callback) {
    if (!this.listeners[type]) this.listeners[type] = [];
    this.listeners[type].push(callback);
  }

  off(type, callback) {
    if (this.listeners[type]) {
      this.listeners[type] = this.listeners[type].filter((cb) => cb !== callback);
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

export default new WebSocketService();
