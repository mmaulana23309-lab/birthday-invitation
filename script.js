const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
const music = document.getElementById("bgMusic");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function sprayConfetti(x, y) {
  for (let i = 0; i < 150; i++) {
    particles.push({
      x,
      y,
      vx: random(-6, 6),
      vy: random(-10, -3),
      size: random(3, 6),
      life: 100
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${random(0,360)}, 80%, 60%)`;
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.2;
    p.life--;

    if (p.life <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();

document.getElementById("celebrateBtn").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top;

  sprayConfetti(x, y);

  // Play music on click (allowed by browser)
  music.play();
});
