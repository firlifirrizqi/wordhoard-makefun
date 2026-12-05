// Canvas setup. One job: own the canvas element and its 2D context.
import { W, H } from './config.js';

let canvas = null;
let ctx = null;

export function setupCanvas() {
  canvas = document.getElementById('game');
  canvas.width = W;
  canvas.height = H;
  ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

export function getCtx() {
  return ctx;
}

export function getCanvas() {
  return canvas;
}

export function clearCanvas() {
  ctx.clearRect(0, 0, W, H);
}

// Convert a client (mouse) position to canvas coordinates.
export function toCanvasCoords(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * W,
    y: ((clientY - rect.top) / rect.height) * H,
  };
}
