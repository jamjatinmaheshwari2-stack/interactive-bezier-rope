// ======================
// Canvas Setup
// ======================
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// ======================
// Vector Utility (Manual Math)
// ======================
class Vec2 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  add(v) { return new Vec2(this.x + v.x, this.y + v.y); }
  sub(v) { return new Vec2(this.x - v.x, this.y - v.y); }
  mul(s) { return new Vec2(this.x * s, this.y * s); }

  length() {
    return Math.hypot(this.x, this.y);
  }

  normalize() {
    const len = this.length();
    if (len === 0) return new Vec2(0, 0);
    return this.mul(1 / len);
  }
}

// ======================
// Control Points
// ======================
const P0 = new Vec2(100, canvas.height / 2);
const P3 = new Vec2(canvas.width - 100, canvas.height / 2);

const P1 = new Vec2(canvas.width / 3, canvas.height / 2 - 150);
const P2 = new Vec2(2 * canvas.width / 3, canvas.height / 2 - 150);

let v1 = new Vec2(0, 0);
let v2 = new Vec2(0, 0);

// ======================
// Mouse Input
// ======================
let mouse = new Vec2(canvas.width / 2, canvas.height / 2);

canvas.addEventListener("mousemove", (e) => {
  mouse = new Vec2(e.clientX, e.clientY);
});

// ======================
// Spring Physics
// ======================
const k = 0.02;        // spring stiffness
const damping = 0.85; // damping factor

function updateSpring(pos, vel, target) {
  const force = pos.sub(target).mul(-k);
  vel.x = (vel.x + force.x) * damping;
  vel.y = (vel.y + force.y) * damping;
  pos.x += vel.x;
  pos.y += vel.y;
}

// ======================
// Bézier Math (Manual)
// ======================
function bezierPoint(t, P0, P1, P2, P3) {
  const u = 1 - t;
  return P0.mul(u*u*u)
    .add(P1.mul(3*u*u*t))
    .add(P2.mul(3*u*t*t))
    .add(P3.mul(t*t*t));
}

function bezierTangent(t, P0, P1, P2, P3) {
  const u = 1 - t;
  return P1.sub(P0).mul(3*u*u)
    .add(P2.sub(P1).mul(6*u*t))
    .add(P3.sub(P2).mul(3*t*t));
}

// ======================
// Drawing Helpers
// ======================
function drawPoint(p, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
  ctx.fill();
}

// ======================
// Render Loop
// ======================
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Physics update
  updateSpring(P1, v1, mouse);
  updateSpring(P2, v2, mouse);

  // Draw Bézier Curve
  ctx.strokeStyle = "#00ffcc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let t = 0; t <= 1; t += 0.01) {
    const p = bezierPoint(t, P0, P1, P2, P3);
    if (t === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();

  // Draw Tangents
  ctx.strokeStyle = "#ffaa00";
  for (let t = 0; t <= 1; t += 0.1) {
    const p = bezierPoint(t, P0, P1, P2, P3);
    const tan = bezierTangent(t, P0, P1, P2, P3)
      .normalize()
      .mul(30);

    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + tan.x, p.y + tan.y);
    ctx.stroke();
  }

  // Draw Control Points
  drawPoint(P0, "red");
  drawPoint(P3, "red");
  drawPoint(P1, "lime");
  drawPoint(P2, "lime");

  requestAnimationFrame(animate);
}

animate();
