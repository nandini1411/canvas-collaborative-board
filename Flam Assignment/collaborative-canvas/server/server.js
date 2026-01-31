const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const { getRoom } = require("./rooms");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve client files
app.use(express.static(path.join(__dirname, "../client")));

io.on("connection", (socket) => {
  const roomId = "default";
  const room = getRoom(roomId);

  socket.join(roomId);
  socket.emit("sync-state", room.operations);

  socket.on("draw-op", (op) => {
    room.add(op);
    io.to(roomId).emit("draw-op", op);
  });

  socket.on("undo", () => {
    room.undo();
    io.to(roomId).emit("sync-state", room.operations);
  });

  socket.on("redo", () => {
    room.redo();
    io.to(roomId).emit("sync-state", room.operations);
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
