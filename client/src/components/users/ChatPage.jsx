import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import wsService from "../../services/wsService";
import "../../styles/components/users/ChatPage.css";
import axios from "axios";

// ✅ Helper for localStorage
const getLocalStorageItem = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (err) {
    return localStorage.getItem(key);
  }
};

// ✅ Format timestamp
const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

function ChatPage() {
  const { userId } = useParams();
  const [user] = useState(() => getLocalStorageItem("user"));
  const [token] = useState(() => getLocalStorageItem("token"));
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!token || !user?.id) return;

    const init = async () => {
      await wsService.connect(token, user.id);
      console.log("WebSocket ready");

      // Load chat history
      try {
        const response = await axios.get(
          `http://localhost:5000/messages/loadHistory`,
          {
            params: {
              from: user.id,
              to: userId,
            },
          }
        );

        if (response?.data) {
          setMessages(
            response.data.map((msg) => ({
              sender: msg.senderId === user.id ? "me" : "other",
              text: msg.message,
              timestamp: msg.createdAt, // use createdAt as timestamp
              ...msg,
            }))
          );
        }
      } catch (err) {
        console.error("Failed to load history", err);
      }

      // Listen for new messages
      wsService.on("message", (data) => {
        setMessages((prev) => [
          ...prev,
          {
            sender: data.from === user.id ? "me" : "other",
            text: data.message,
            timestamp: Date.now(),
            ...data,
          },
        ]);
      });
    };

    init();

    return () => wsService.disconnect();
  }, [userId, token, user?.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const msg = {
      from: user.id,
      to: userId,
      message: input,
    };

    setMessages((prev) => [
      ...prev,
      { sender: "me", text: input, timestamp: Date.now(), ...msg },
    ]);

    wsService.send({ type: "message", ...msg });

    setInput("");
  };

  return (
    <div className="chat-user">
      <div className="chat-history">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.sender === "me" ? "me" : "other"}`}
          >
            <div className="message-text">{msg.text}</div>
            <div className="message-time">{formatTime(msg.timestamp)}</div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <form className="chat-form" onSubmit={submitHandler}>
        <input
          type="text"
          className="message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatPage;
