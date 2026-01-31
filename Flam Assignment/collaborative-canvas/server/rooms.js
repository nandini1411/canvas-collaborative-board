const DrawingState = require("./drawing-state");

const rooms = {};

function getRoom(roomId) {
  if (!rooms[roomId]) {
    rooms[roomId] = new DrawingState();
  }
  return rooms[roomId];
}

module.exports = { getRoom };
