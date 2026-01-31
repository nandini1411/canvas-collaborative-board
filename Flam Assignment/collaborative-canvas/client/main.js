const colorInput = document.getElementById("color");
const widthInput = document.getElementById("width");
const undoBtn = document.getElementById("undo");
const redoBtn = document.getElementById("redo");

canvas.addEventListener("mousedown", (e) => {
  startDraw(e.clientX, e.clientY);
  ctx.strokeStyle = colorInput.value;
  ctx.lineWidth = widthInput.value;
});

canvas.addEventListener("mousemove", (e) => {
  draw(e.clientX, e.clientY);
});

canvas.addEventListener("mouseup", () => {
  endDraw(colorInput.value, widthInput.value);
});

undoBtn.onclick = sendUndo;
redoBtn.onclick = sendRedo;
