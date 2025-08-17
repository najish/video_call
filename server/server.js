require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const mongoConnect = require("./utils/mongoose");
const { connectMysql } = require("./utils/mysql");

// Express setup
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/users", require("./routes/userRoutes"));
app.use("/messages", require("./routes/messageRoutes"));
app.get("/", (req, res) => res.send("Express + WebSocket running"));

// DB connect
connectMysql();

// HTTP + WS server
const server = http.createServer(app);

// ✅ Import WS setup
require("./websocket")(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running (HTTP + WS) at http://localhost:${PORT}`)
);
