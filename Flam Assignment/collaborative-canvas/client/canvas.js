const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 60;

let drawing = false;
let points = [];
let operations = [];

function startDraw(x, y) {
  drawing = true;
  points = [{ x, y }];
}

function draw(x, y) {
  if (!drawing) return;
  points.push({ x, y });

  ctx.beginPath();
  ctx.moveTo(points[points.length - 2].x, points[points.length - 2].y);
  ctx.lineTo(x, y);
  ctx.stroke();
}

function endDraw(color, width) {
  if (!drawing) return;
  drawing = false;

  const op = {
    tool: "brush",
    color,
    width,
    points
  };

  sendDrawOperation(op);
  points = [];
}

function drawFromOperation(op) {
  ctx.strokeStyle = op.color;
  ctx.lineWidth = op.width;
  ctx.lineCap = "round";

  ctx.beginPath();
  op.points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  operations.push(op);
}

function redrawCanvas(ops) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  operations = [];
  ops.forEach(drawFromOperation);
}
