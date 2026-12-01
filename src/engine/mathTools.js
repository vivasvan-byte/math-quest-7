/**
 * Reusable Mathematical Drawing & Measurement Tools (Phase 2)
 * Implements accurate math tools for current and future Grade 7 chapters:
 * Pencil, Eraser, Straight Ruler, Compass, Protractor, Number Line,
 * Coordinate Grid, Measuring Tape, Geometric Shapes, Fraction Blocks, Balance Scale.
 */

import { drawBalanceScale, drawProtractorAndAngle, drawRuler } from './mathObjects.js';

export const TOOL_IDS = [
  'interact',
  'pencil',
  'eraser',
  'ruler',
  'tape',
  'compass',
  'protractor',
  'numberline',
  'grid',
  'shapes',
  'fractions'
];

export const PIXELS_PER_UNIT = 32;

export function pixelsToUnits(px, ppu = PIXELS_PER_UNIT) {
  return Math.round((px / ppu) * 10) / 10;
}

export function computeDistanceUnits(x1, y1, x2, y2, ppu = PIXELS_PER_UNIT) {
  return pixelsToUnits(Math.hypot(x2 - x1, y2 - y1), ppu);
}

/**
 * Draws an accurate positive/negative integer Number Line.
 */
export function drawNumberLine(ctx, x, y, width, opts = {}) {
  const {
    min = -6,
    max = 8,
    highlightValue = null,
    jumpFrom = null,
    jumpTo = null,
    label = ''
  } = opts;

  ctx.save();
  const count = max - min;
  const stepPx = width / count;

  // Main axis
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x + width + 16, y);
  ctx.stroke();

  // Arrows at both ends
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.moveTo(x - 20, y);
  ctx.lineTo(x - 10, y - 5);
  ctx.lineTo(x - 10, y + 5);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + width + 20, y);
  ctx.lineTo(x + width + 10, y - 5);
  ctx.lineTo(x + width + 10, y + 5);
  ctx.closePath();
  ctx.fill();

  ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  for (let v = min; v <= max; v++) {
    const tx = x + (v - min) * stepPx;
    const isZero = v === 0;
    ctx.strokeStyle = isZero ? '#1d4ed8' : '#111111';
    ctx.lineWidth = isZero ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(tx, y - (isZero ? 9 : 6));
    ctx.lineTo(tx, y + (isZero ? 9 : 6));
    ctx.stroke();

    ctx.fillStyle = v < 0 ? '#b91c1c' : isZero ? '#1d4ed8' : '#111111';
    ctx.fillText(String(v), tx, y + 10);
  }

  // Optional jump arc
  if (jumpFrom !== null && jumpTo !== null) {
    const x1 = x + (jumpFrom - min) * stepPx;
    const x2 = x + (jumpTo - min) * stepPx;
    const midX = (x1 + x2) / 2;
    const arcH = Math.min(40, Math.abs(x2 - x1) * 0.45 + 14);
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y - 6);
    ctx.quadraticCurveTo(midX, y - 6 - arcH, x2, y - 6);
    ctx.stroke();
  }

  if (highlightValue !== null && highlightValue >= min && highlightValue <= max) {
    const hx = x + (highlightValue - min) * stepPx;
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(hx, y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  if (label) {
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, x, y - 26);
  }

  ctx.restore();
}

/**
 * Draws an accurate Cartesian Coordinate Grid with axes and integer ticks.
 */
export function drawCoordinateGrid(ctx, cx, cy, halfW, halfH, step = 28, points = []) {
  ctx.save();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let dx = -halfW; dx <= halfW; dx += step) {
    ctx.moveTo(cx + dx, cy - halfH);
    ctx.lineTo(cx + dx, cy + halfH);
  }
  for (let dy = -halfH; dy <= halfH; dy += step) {
    ctx.moveTo(cx - halfW, cy + dy);
    ctx.lineTo(cx + halfW, cy + dy);
  }
  ctx.stroke();

  // Axes
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, cy);
  ctx.lineTo(cx + halfW, cy);
  ctx.moveTo(cx, cy - halfH);
  ctx.lineTo(cx, cy + halfH);
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
  ctx.fillText('x', cx + halfW - 10, cy + 12);
  ctx.fillText('y', cx + 8, cy - halfH + 12);
  ctx.fillText('O', cx - 12, cy + 12);

  points.forEach((pt) => {
    const px = cx + pt.x * step;
    const py = cy - pt.y * step;
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.fillText(`(${pt.x}, ${pt.y})`, px + 8, py - 8);
  });

  ctx.restore();
}

/**
 * Draws an accurate Fraction Block Bar (e.g., numerator / denominator).
 */
export function drawFractionBlock(ctx, x, y, width, height, numerator, denominator, label = '') {
  ctx.save();
  const safeDen = Math.max(1, denominator);
  const safeNum = Math.max(0, Math.min(safeDen, numerator));
  const partW = width / safeDen;

  for (let i = 0; i < safeDen; i++) {
    ctx.fillStyle = i < safeNum ? '#bfdbfe' : '#ffffff';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(x + i * partW, y, partW, height);
    ctx.strokeRect(x + i * partW, y, partW, height);
  }

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label || `${safeNum}/${safeDen}`, x + width + 10, y + height / 2);
  ctx.restore();
}

/**
 * Draws a Measuring Tape between two points with exact unit readout.
 */
export function drawMeasuringTape(ctx, x1, y1, x2, y2, ppu = PIXELS_PER_UNIT) {
  ctx.save();
  const distPx = Math.hypot(x2 - x1, y2 - y1);
  const units = computeDistanceUnits(x1, y1, x2, y2, ppu);

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);

  [
    [x1, y1],
    [x2, y2]
  ].forEach(([px, py]) => {
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  if (distPx > 6) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - 14;
    const txt = `${units} units`;
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    const w = ctx.measureText(txt).width + 12;
    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.5;
    ctx.fillRect(mx - w / 2, my - 10, w, 20);
    ctx.strokeRect(mx - w / 2, my - 10, w, 20);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, mx, my);
  }
  ctx.restore();
}

/**
 * Draws an accurate Compass circle construction with center, radius arm, and radius measurement.
 */
export function drawCompassCircle(ctx, cx, cy, radiusPx, ppu = PIXELS_PER_UNIT) {
  if (radiusPx < 4) return;
  ctx.save();
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radiusPx, 0, Math.PI * 2);
  ctx.stroke();

  // Radius line
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + radiusPx, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center point
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();

  const rUnits = pixelsToUnits(radiusPx, ppu);
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`r = ${rUnits}`, cx + radiusPx * 0.45, cy - 8);
  ctx.restore();
}

/**
 * Draws basic geometric shapes (triangle, rectangle, circle, pentagon).
 */
export function drawBasicShape(ctx, shape) {
  const { kind, x1, y1, x2, y2 } = shape;
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.fillStyle = 'rgba(219, 234, 254, 0.35)';
  ctx.lineWidth = 2;

  const minX = Math.min(x1, x2);
  const minY = Math.min(y1, y2);
  const w = Math.abs(x2 - x1);
  const h = Math.abs(y2 - y1);

  if (kind === 'rect') {
    ctx.fillRect(minX, minY, w, h);
    ctx.strokeRect(minX, minY, w, h);
  } else if (kind === 'triangle') {
    ctx.beginPath();
    ctx.moveTo(minX + w / 2, minY);
    ctx.lineTo(minX + w, minY + h);
    ctx.lineTo(minX, minY + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'circle') {
    const r = Math.hypot(x2 - x1, y2 - y1);
    ctx.beginPath();
    ctx.arc(x1, y1, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Interactive Math Toolbox Controller
 * Manages user-drawn strokes, shapes, circles, tapes, and draggable overlays
 * in Interactive Experiment mode without interfering with lesson interactions.
 */
export class MathToolboxState {
  constructor() {
    this.activeTool = 'interact';
    this.strokes = []; // { points: [{x,y}] }
    this.tapes = []; // { x1, y1, x2, y2 }
    this.circles = []; // { cx, cy, r }
    this.shapes = []; // { kind, x1, y1, x2, y2 }
    this.shapeKind = 'triangle';
    this.showRulerOverlay = false;
    this.rulerPos = { x: 180, y: 380, units: 8 };
    this.showProtractorOverlay = false;
    this.protractorPos = { x: 420, y: 310, angle: 60 };
    this.showNumberLine = false;
    this.showCoordinateGrid = false;
    this.showFractionDemo = false;
    this.fractionNum = 3;
    this.fractionDen = 4;
    this.draft = null;
  }

  clearDrawings() {
    this.strokes = [];
    this.tapes = [];
    this.circles = [];
    this.shapes = [];
    this.draft = null;
  }

  onPointer(type, pos) {
    const tool = this.activeTool;
    if (tool === 'interact') return false;

    if (tool === 'pencil') {
      if (type === 'down') {
        this.draft = { kind: 'stroke', points: [pos] };
        this.strokes.push(this.draft);
      } else if (type === 'move' && this.draft && this.draft.kind === 'stroke') {
        this.draft.points.push(pos);
      } else if (type === 'up') {
        this.draft = null;
      }
      return true;
    }

    if (tool === 'eraser') {
      if (type === 'down' || type === 'move') {
        const eraseAt = (p) => {
          const r = 16;
          this.strokes = this.strokes.filter(
            (s) => !s.points.some((pt) => Math.hypot(pt.x - p.x, pt.y - p.y) <= r)
          );
          this.tapes = this.tapes.filter(
            (t) => Math.hypot((t.x1 + t.x2) / 2 - p.x, (t.y1 + t.y2) / 2 - p.y) > r + 12
          );
          this.circles = this.circles.filter(
            (c) => Math.abs(Math.hypot(p.x - c.cx, p.y - c.cy) - c.r) > r && Math.hypot(p.x - c.cx, p.y - c.cy) > r
          );
          this.shapes = this.shapes.filter(
            (sh) => Math.hypot((sh.x1 + sh.x2) / 2 - p.x, (sh.y1 + sh.y2) / 2 - p.y) > r + 16
          );
        };
        if (type === 'down') this.draft = { kind: 'erase' };
        if (this.draft && this.draft.kind === 'erase') eraseAt(pos);
        if (type === 'up') this.draft = null;
      }
      return true;
    }

    if (tool === 'tape') {
      if (type === 'down') {
        this.draft = { kind: 'tape', x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y };
      } else if (type === 'move' && this.draft && this.draft.kind === 'tape') {
        this.draft.x2 = pos.x;
        this.draft.y2 = pos.y;
      } else if (type === 'up' && this.draft && this.draft.kind === 'tape') {
        if (Math.hypot(this.draft.x2 - this.draft.x1, this.draft.y2 - this.draft.y1) > 10) {
          this.tapes.push({ x1: this.draft.x1, y1: this.draft.y1, x2: this.draft.x2, y2: this.draft.y2 });
        }
        this.draft = null;
      }
      return true;
    }

    if (tool === 'compass') {
      if (type === 'down') {
        this.draft = { kind: 'compass', cx: pos.x, cy: pos.y, r: 0 };
      } else if (type === 'move' && this.draft && this.draft.kind === 'compass') {
        this.draft.r = Math.hypot(pos.x - this.draft.cx, pos.y - this.draft.cy);
      } else if (type === 'up' && this.draft && this.draft.kind === 'compass') {
        if (this.draft.r > 8) {
          this.circles.push({ cx: this.draft.cx, cy: this.draft.cy, r: this.draft.r });
        }
        this.draft = null;
      }
      return true;
    }

    if (tool === 'shapes') {
      if (type === 'down') {
        this.draft = { kind: 'shape', shapeKind: this.shapeKind, x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y };
      } else if (type === 'move' && this.draft && this.draft.kind === 'shape') {
        this.draft.x2 = pos.x;
        this.draft.y2 = pos.y;
      } else if (type === 'up' && this.draft && this.draft.kind === 'shape') {
        if (Math.hypot(this.draft.x2 - this.draft.x1, this.draft.y2 - this.draft.y1) > 10) {
          this.shapes.push({
            kind: this.draft.shapeKind,
            x1: this.draft.x1,
            y1: this.draft.y1,
            x2: this.draft.x2,
            y2: this.draft.y2
          });
        }
        this.draft = null;
      }
      return true;
    }

    if (tool === 'ruler') {
      if (type === 'down' || (type === 'move' && this.draft && this.draft.kind === 'ruler')) {
        this.showRulerOverlay = true;
        this.draft = { kind: 'ruler' };
        this.rulerPos.x = pos.x - (this.rulerPos.units * PIXELS_PER_UNIT) / 2;
        this.rulerPos.y = pos.y;
      }
      if (type === 'up') this.draft = null;
      return true;
    }

    if (tool === 'protractor') {
      if (type === 'down' || (type === 'move' && this.draft && this.draft.kind === 'protractor')) {
        this.showProtractorOverlay = true;
        this.draft = { kind: 'protractor' };
        this.protractorPos.x = pos.x;
        this.protractorPos.y = pos.y;
      }
      if (type === 'up') this.draft = null;
      return true;
    }

    return false;
  }

  renderOverlays(ctx, width, height) {
    if (this.showCoordinateGrid) {
      drawCoordinateGrid(ctx, Math.round(width * 0.5), Math.round(height * 0.5), 196, 140, 28);
    }

    if (this.showNumberLine) {
      drawNumberLine(ctx, Math.round(width * 0.14), height - 48, Math.round(width * 0.68), {
        min: -6,
        max: 8,
        label: 'Number Line (-6 to +8)'
      });
    }

    if (this.showFractionDemo) {
      drawFractionBlock(ctx, 24, 24, 180, 24, this.fractionNum, this.fractionDen);
    }

    // Saved shapes
    this.shapes.forEach((sh) => drawBasicShape(ctx, sh));
    if (this.draft && this.draft.kind === 'shape') {
      drawBasicShape(ctx, { ...this.draft, kind: this.draft.shapeKind });
    }

    // Saved compass circles
    this.circles.forEach((c) => drawCompassCircle(ctx, c.cx, c.cy, c.r));
    if (this.draft && this.draft.kind === 'compass') {
      drawCompassCircle(ctx, this.draft.cx, this.draft.cy, this.draft.r);
    }

    // Saved pencil strokes
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    this.strokes.forEach((s) => {
      if (s.points.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    });
    ctx.restore();

    // Saved measuring tapes
    this.tapes.forEach((t) => drawMeasuringTape(ctx, t.x1, t.y1, t.x2, t.y2));
    if (this.draft && this.draft.kind === 'tape') {
      drawMeasuringTape(ctx, this.draft.x1, this.draft.y1, this.draft.x2, this.draft.y2);
    }

    // Draggable ruler overlay
    if (this.showRulerOverlay) {
      drawRuler(
        ctx,
        this.rulerPos.x,
        this.rulerPos.y,
        this.rulerPos.x + this.rulerPos.units * PIXELS_PER_UNIT,
        this.rulerPos.y,
        this.rulerPos.units,
        { unitLabel: 'u', highlightProgress: 1 }
      );
    }

    // Draggable protractor overlay
    if (this.showProtractorOverlay) {
      drawProtractorAndAngle(ctx, this.protractorPos.x, this.protractorPos.y, 105, this.protractorPos.angle, {
        showProtractor: true,
        rayLength: 120
      });
    }
  }
}

export { drawBalanceScale };
