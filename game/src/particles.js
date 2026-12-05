// Hit particles. One job: little ink splashes when a word lands.
export function spawnHitParticles(ui, x, y, color, n = 14) {
  for (let i = 0; i < n; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 60 + Math.random() * 160;
    ui.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      life: 0.5 + Math.random() * 0.4,
      age: 0,
      size: 3 + Math.random() * 5,
      color,
    });
  }
}

export function updateParticles(ui, dt) {
  for (const p of ui.particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
  }
  ui.particles = ui.particles.filter((p) => p.age < p.life);
}

export function drawParticles(ctx, ui) {
  for (const p of ui.particles) {
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
