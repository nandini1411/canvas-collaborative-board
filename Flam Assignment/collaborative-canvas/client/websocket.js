const socket = io("http://localhost:3000");

function sendDrawOperation(op) {
  socket.emit("draw-op", op);
}

function sendUndo() {
  socket.emit("undo");
}

function sendRedo() {
  socket.emit("redo");
}

socket.on("draw-op", (op) => {
  drawFromOperation(op);
});

socket.on("sync-state", (ops) => {
  redrawCanvas(ops);
});
