// Input. One job: turn mouse clicks and key presses into game callbacks.
// The controller (main.js) supplies the handlers; this module only listens.
import { toCanvasCoords } from './render.js';

export function attachInput(canvas, handlers) {
  canvas.addEventListener('click', (e) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    handlers.onClick(x, y);
  });
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    handlers.onKey(e.key);
  });
  canvas.addEventListener('mousemove', (e) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    if (handlers.onHover) handlers.onHover(x, y);
  });
}
