// Floating damage numbers. One job: text that rises and fades after a hit.
export function addFloat(ui, x, y, text, color = '#a33327', size = 30) {
  ui.floats.push({ x, y, text, color, size, age: 0, life: 1.1 });
}

export function updateFloats(ui, dt) {
  for (const f of ui.floats) {
    f.age += dt;
    f.y -= 42 * dt;
  }
  ui.floats = ui.floats.filter((f) => f.age < f.life);
}

export function drawFloats(ctx, ui) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const f of ui.floats) {
    ctx.globalAlpha = Math.max(0, 1 - f.age / f.life);
    ctx.font = `bold ${f.size}px Georgia, serif`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fbf6e9';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.restore();
}
