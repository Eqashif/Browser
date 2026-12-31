const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const player = { x: 180, y: 540, width: 40, height: 30, speed: 300 }; // speed in pixels per second
const keys = {};

// Remember which keys are held down
window.addEventListener("keydown", (e) => (keys[e.code] = true));
window.addEventListener("keyup", (e) => (keys[e.code] = false));
window.addEventListener("blur", () => {
  for (const code in keys) keys[code] = false;
});

// Move the player; dt is the seconds since the last frame
function update(dt) {
  if (keys.ArrowLeft || keys.KeyA) player.x -= player.speed * dt;
  if (keys.ArrowRight || keys.KeyD) player.x += player.speed * dt;
  // Keep the ship inside the canvas
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
}

// Clear the screen and draw the ship
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00e5ff";
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

let lastTime = 0;
function loop(time) {
  // Cap dt so the ship doesn't jump after switching tabs
  const dt = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
