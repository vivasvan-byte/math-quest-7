/**
 * Reusable Data-Driven Lesson Template Engine
 * Generates complete 6-scene stickman-animated lessons, interactive experiments,
 * formula derivations, practice questions, and 5-question quizzes from compact specs.
 */

import { drawStickman, lerp, easeInOut } from '../engine/stickman.js';
import {
  drawFormulaBoard,
  drawBalanceScale,
  drawProtractorAndAngle,
  drawRectangularGarden
} from '../engine/mathObjects.js';
import {
  drawNumberLine,
  drawCoordinateGrid,
  drawFractionBlock,
  drawCompassCircle
} from '../engine/mathTools.js';
import { t, loc } from '../i18n/translations.js';

function drawVennDiagram(ctx, cx, cy, p, state = {}) {
  const mode = state.mode ?? 'union'; // 'union' | 'inter' | 'diff' | 'intro'
  const r = 68;
  const off = 42;
  ctx.save();

  // Universal rectangle
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - 145, cy - 92, 290, 178);
  ctx.strokeRect(cx - 145, cy - 92, 290, 178);
  ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#111111';
  ctx.fillText('U', cx - 134, cy - 76);

  // Highlight shading
  ctx.fillStyle = 'rgba(191, 219, 254, 0.72)';
  if (mode === 'union' || mode === 'intro') {
    ctx.beginPath();
    ctx.arc(cx - off, cy, r, 0, Math.PI * 2);
    ctx.arc(cx + off, cy, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (mode === 'inter') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - off, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.beginPath();
    ctx.arc(cx + off, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (mode === 'diff') {
    ctx.beginPath();
    ctx.arc(cx - off, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx + off, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Circle outlines
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx - off, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(cx + off, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Labels & elements
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('A', cx - off - 36, cy - 52);
  ctx.fillText('B', cx + off + 36, cy - 52);
  ctx.font = 'bold 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText('1, 2', cx - off - 22, cy + 4);
  ctx.fillText('3', cx, cy + 4);
  ctx.fillText('4, 5', cx + off + 22, cy + 4);

  const labelMap = {
    intro: 'A = {1, 2, 3},  B = {3, 4, 5}',
    union: 'A ∪ B = {1, 2, 3, 4, 5}',
    inter: 'A ∩ B = {3}',
    diff: 'A - B = {1, 2}'
  };
  ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
  ctx.fillText(labelMap[mode] || labelMap.union, cx, cy + 105);
  ctx.restore();
}

function drawRatioBarVisual(ctx, cx, cy, p, state = {}) {
  const a = state.a ?? 3;
  const b = state.b ?? 2;
  const unitVal = state.unitVal ?? 10;
  const unitPx = 30;

  ctx.save();
  const startX = cx - 130;

  // Row A
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.labelA || `Part A (${a})`, startX, cy - 42);
  for (let i = 0; i < a; i++) {
    ctx.fillStyle = '#bfdbfe';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(startX + i * unitPx, cy - 32, unitPx - 2, 28);
    ctx.strokeRect(startX + i * unitPx, cy - 32, unitPx - 2, 28);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.fillText(String(unitVal), startX + i * unitPx + unitPx / 2 - 1, cy - 13);
  }

  // Row B
  ctx.textAlign = 'left';
  ctx.fillText(state.labelB || `Part B (${b})`, startX, cy + 18);
  for (let i = 0; i < b; i++) {
    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(startX + i * unitPx, cy + 28, unitPx - 2, 28);
    ctx.strokeRect(startX + i * unitPx, cy + 28, unitPx - 2, 28);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.fillText(String(unitVal), startX + i * unitPx + unitPx / 2 - 1, cy + 47);
  }

  ctx.textAlign = 'left';
  ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
  ctx.fillText(`A = ${a * unitVal},  B = ${b * unitVal},  Total = ${(a + b) * unitVal}`, startX, cy + 82);
  ctx.restore();
}

function drawAlgebraTilesVisual(ctx, cx, cy, p, state = {}) {
  const xCoef = state.xCoef ?? 2;
  const constVal = state.constVal ?? 3;
  const xVal = state.xVal ?? 4;

  ctx.save();
  const startX = cx - 135;
  ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#111111';
  ctx.fillText('Algebraic Tiles Model:', startX, cy - 55);

  for (let i = 0; i < xCoef; i++) {
    const bx = startX + i * 54;
    ctx.fillStyle = '#dbeafe';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(bx, cy - 35, 48, 36);
    ctx.strokeRect(bx, cy - 35, 48, 36);
    ctx.fillStyle = '#1e3a8a';
    ctx.textAlign = 'center';
    ctx.fillText('x', bx + 24, cy - 12);
  }

  const absC = Math.abs(constVal);
  for (let i = 0; i < absC; i++) {
    const bx = startX + i * 32;
    ctx.fillStyle = constVal >= 0 ? '#fde68a' : '#fecaca';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(bx, cy + 15, 28, 28);
    ctx.strokeRect(bx, cy + 15, 28, 28);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.fillText(constVal >= 0 ? '+1' : '-1', bx + 14, cy + 33);
  }

  const sign = constVal >= 0 ? '+' : '-';
  const total = xCoef * xVal + constVal;
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px "Cambria Math", Georgia, serif';
  ctx.fillText(`${xCoef}x ${sign} ${absC}   (when x = ${xVal} ⇒ ${total})`, startX, cy + 72);
  ctx.restore();
}

function drawPolygonVisual(ctx, cx, cy, p, state = {}) {
  const mode = state.mode || 'triangle'; // 'triangle' | 'symmetry' | 'transform' | 'congruent'
  ctx.save();

  if (mode === 'symmetry' || mode === 'transform') {
    const shift = state.shift ?? 50;
    // Mirror/axis line
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 85);
    ctx.lineTo(cx, cy + 85);
    ctx.stroke();
    ctx.setLineDash([]);

    // Original shape on left
    ctx.fillStyle = 'rgba(191, 219, 254, 0.7)';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - shift - 55, cy + 40);
    ctx.lineTo(cx - shift, cy - 45);
    ctx.lineTo(cx - shift, cy + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Reflected / transformed shape on right
    const rx = mode === 'transform' ? cx + shift : cx + shift;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
    ctx.beginPath();
    ctx.moveTo(rx + 55, cy + 40);
    ctx.lineTo(rx, cy - 45);
    ctx.lineTo(rx, cy + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(mode === 'symmetry' ? 'Line of Symmetry (Mirror)' : `Transformed Image (d = ${shift})`, cx, cy + 102);
  } else if (mode === 'congruent') {
    const scaleF = state.scale ?? 1;
    const drawTri = (ox, oy, s, col, lbl) => {
      ctx.fillStyle = col;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ox - 45 * s, oy + 35 * s);
      ctx.lineTo(ox + 45 * s, oy + 35 * s);
      ctx.lineTo(ox - 10 * s, oy - 40 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, ox, oy + 54 * s);
    };
    drawTri(cx - 78, cy, 1, 'rgba(191,219,254,0.7)', 'ΔABC (base 9, h 7.5)');
    drawTri(cx + 72, cy, scaleF, 'rgba(187,247,208,0.7)', scaleF === 1 ? 'ΔPQR (Congruent ≅)' : `ΔPQR (Similar ×${scaleF})`);
  } else if (state.sides) {
    // Regular n-gon visualization
    const n = state.sides;
    const r = 68;
    ctx.fillStyle = 'rgba(219, 234, 254, 0.55)';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const px = cx + Math.cos(a) * r;
      const py = cy - 6 + Math.sin(a) * r;
      pts.push([px, py]);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Triangulation diagonals from vertex 0
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    for (let i = 2; i < n - 1; i++) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`n = ${n} sides  |  (${n}-2)×180° = ${(n - 2) * 180}°`, cx, cy + r + 18);
  } else if (state.tileAngle) {
    // Tessellation vertex fit visualization
    const ang = state.tileAngle;
    const count = Math.floor(360 / ang);
    const r = 68;
    for (let i = 0; i < count; i++) {
      const a0 = (i * ang * Math.PI) / 180;
      const a1 = ((i + 1) * ang * Math.PI) / 180;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(191,219,254,0.8)' : 'rgba(254,240,138,0.8)';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 6);
      ctx.lineTo(cx + Math.cos(a0) * r, cy - 6 + Math.sin(a0) * r);
      ctx.lineTo(cx + Math.cos(a1) * r, cy - 6 + Math.sin(a1) * r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
    ctx.textAlign = 'center';
    const rem = 360 % ang;
    ctx.fillText(rem === 0 ? `${count} × ${ang}° = 360° (No Gap!)` : `Gap left: ${rem}° (Cannot Tile)`, cx, cy + r + 18);
  } else if (state.base && state.height) {
    // Base & Height triangle visualization
    const b = state.base;
    const h = state.height;
    const bw = Math.min(210, b * 14);
    const hh = Math.min(120, h * 10);
    const x0 = cx - bw / 2;
    const y0 = cy + hh / 2 + 6;
    ctx.fillStyle = 'rgba(219, 234, 254, 0.55)';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + bw, y0);
    ctx.lineTo(cx, y0 - hh);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, y0 - hh);
    ctx.lineTo(cx, y0);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`b = ${b}`, cx, y0 + 16);
    ctx.fillText(`h = ${h}`, cx + 24, y0 - hh / 2);
    ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
    ctx.fillText(`Area = ½ × ${b} × ${h} = ${0.5 * b * h}`, cx, y0 + 36);
  } else {
    // Triangle angle sum
    const a1 = state.a1 ?? 60;
    const a2 = state.a2 ?? 70;
    const a3 = Math.max(10, 180 - a1 - a2);

    ctx.fillStyle = 'rgba(219, 234, 254, 0.55)';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 95, cy + 48);
    ctx.lineTo(cx + 95, cy + 48);
    ctx.lineTo(cx - 10 + (a2 - a1) * 0.5, cy - 64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${a1}°`, cx - 64, cy + 38);
    ctx.fillText(`${a2}°`, cx + 62, cy + 38);
    ctx.fillText(`${a3}°`, cx - 8 + (a2 - a1) * 0.5, cy - 42);
    ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
    ctx.fillText(`${a1}° + ${a2}° + ${a3}° = 180°`, cx, cy + 78);
  }

  ctx.restore();
}

function drawSolid3DVisual(ctx, cx, cy, p, state = {}) {
  const l = state.l ?? 4;
  const w = state.w ?? 3;
  const h = state.h ?? 2;
  const unit = 22;

  const fw = l * unit;
  const fh = h * unit;
  const dx = w * 10;
  const dy = -w * 8;
  const fx = cx - fw / 2 - dx / 2;
  const fy = cy - fh / 2 + 20;

  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#111111';

  // Top face
  ctx.fillStyle = '#dbeafe';
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx + dx, fy + dy);
  ctx.lineTo(fx + fw + dx, fy + dy);
  ctx.lineTo(fx + fw, fy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right face
  ctx.fillStyle = '#bfdbfe';
  ctx.beginPath();
  ctx.moveTo(fx + fw, fy);
  ctx.lineTo(fx + fw + dx, fy + dy);
  ctx.lineTo(fx + fw + dx, fy + fh + dy);
  ctx.lineTo(fx + fw, fy + fh);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Front face
  ctx.fillStyle = '#eff6ff';
  ctx.fillRect(fx, fy, fw, fh);
  ctx.strokeRect(fx, fy, fw, fh);

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`l = ${l}`, fx + fw / 2, fy + fh + 18);
  ctx.fillText(`h = ${h}`, fx - 24, fy + fh / 2);
  ctx.fillText(`w = ${w}`, fx + fw + dx / 2 + 24, fy + fh + dy / 2 + 10);

  const vol = l * w * h;
  const tsa = 2 * (l * w + w * h + l * h);
  ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
  ctx.fillText(`Volume = ${vol} cm³   |   TSA = ${tsa} cm²`, cx, fy + fh + 44);
  ctx.restore();
}

function drawDataChartVisual(ctx, cx, cy, p, state = {}) {
  const bars = state.bars || [4, 7, 5, 8];
  const labels = state.labels || ['Mon', 'Tue', 'Wed', 'Thu'];
  const isProb = state.mode === 'prob';

  ctx.save();
  if (isProb) {
    // Spinner / Outcome Wheel + Sample Space
    const favorable = state.favorable ?? 2;
    const total = state.total ?? 6;
    const r = 68;
    const slice = (Math.PI * 2) / total;
    for (let i = 0; i < total; i++) {
      ctx.fillStyle = i < favorable ? '#bfdbfe' : '#f3f4f6';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.arc(cx, cy - 10, r, i * slice, (i + 1) * slice);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 14px "Cambria Math", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`P(Event) = ${favorable} / ${total} = ${(favorable / total).toFixed(2)}`, cx, cy + r + 18);
  } else {
    const startX = cx - 105;
    const baseY = cy + 62;
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, baseY - 125);
    ctx.lineTo(startX, baseY);
    ctx.lineTo(startX + 225, baseY);
    ctx.stroke();

    bars.forEach((val, idx) => {
      const bx = startX + 18 + idx * 50;
      const bh = Math.min(115, val * 11);
      ctx.fillStyle = '#bfdbfe';
      ctx.fillRect(bx, baseY - bh, 32, bh);
      ctx.strokeRect(bx, baseY - bh, 32, bh);
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(val), bx + 16, baseY - bh - 8);
      ctx.fillText(labels[idx] || String(idx + 1), bx + 16, baseY + 14);
    });

    const sum = bars.reduce((a, b) => a + b, 0);
    const mean = (sum / bars.length).toFixed(1);
    ctx.font = 'bold 13px "Cambria Math", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Sum = ${sum}   |   Mean = ${mean}`, cx + 8, baseY + 38);
  }
  ctx.restore();
}

export function renderArchetypeVisual(ctx, visualType, cx, cy, p, state = {}) {
  switch (visualType) {
    case 'venn':
      drawVennDiagram(ctx, cx, cy, p, state);
      break;
    case 'numberline':
      drawNumberLine(ctx, cx - 155, cy + 10, 310, {
        min: -8,
        max: 8,
        jumpFrom: state.start ?? -2,
        jumpTo: (state.start ?? -2) + (state.jump ?? 5),
        highlightValue: (state.start ?? -2) + (state.jump ?? 5),
        label: `${state.start ?? -2} + (${state.jump ?? 5}) = ${(state.start ?? -2) + (state.jump ?? 5)}`
      });
      break;
    case 'fractions': {
      const num = state.num ?? 3;
      const den = state.den ?? 4;
      drawFractionBlock(ctx, cx - 120, cy - 28, 210, 32, num, den, `${num}/${den} = ${(num / den).toFixed(2)}`);
      drawFractionBlock(ctx, cx - 120, cy + 20, 210, 28, num * 2, den * 2, `${num * 2}/${den * 2}`);
      break;
    }
    case 'ratioBar':
      drawRatioBarVisual(ctx, cx, cy, p, state);
      break;
    case 'algebraTiles':
      drawAlgebraTilesVisual(ctx, cx, cy, p, state);
      break;
    case 'balance':
      drawBalanceScale(ctx, cx, cy + 75, {
        leftXCount: state.leftXCount ?? 2,
        leftUnits: state.leftUnits ?? 1,
        rightUnits: state.rightUnits ?? 7,
        xValue: state.xValue ?? 3,
        tiltAngle: 0
      });
      break;
    case 'angles':
      drawProtractorAndAngle(ctx, cx, cy + 45, 118, state.angleDeg ?? 55, {
        showProtractor: true,
        showHandle: Boolean(state.interactive)
      });
      break;
    case 'polygon':
      drawPolygonVisual(ctx, cx, cy, p, state);
      break;
    case 'circle': {
      const r = state.r ?? 3;
      drawCompassCircle(ctx, cx, cy - 8, r * 22, 22);
      ctx.save();
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 13px "Cambria Math", Georgia, serif';
      ctx.textAlign = 'center';
      const c = (2 * Math.PI * r).toFixed(1);
      const a = (Math.PI * r * r).toFixed(1);
      ctx.fillText(`r = ${r}, d = ${2 * r} | C ≈ ${c}, A ≈ ${a}`, cx, cy + r * 22 + 22);
      ctx.restore();
      break;
    }
    case 'solid3d':
      drawSolid3DVisual(ctx, cx, cy, p, state);
      break;
    case 'coordGrid': {
      const px = state.px ?? 3;
      const py = state.py ?? 2;
      drawCoordinateGrid(ctx, cx, cy, 150, 105, 24, [{ x: px, y: py }]);
      break;
    }
    case 'dataChart':
      drawDataChartVisual(ctx, cx, cy, p, state);
      break;
    default:
      drawRectangularGarden(ctx, cx - 100, cy - 50, 5, 3, 36, { filledSquares: 15 });
  }
}

/**
 * Factory converting a compact curriculum specification into a full Phase 2 Lesson object.
 */
export function buildTemplatedLesson(spec) {
  const {
    id,
    chapterId,
    title,
    summary,
    visualType,
    keyFormulas,
    formulaSteps,
    story,
    interactiveSpec,
    practice,
    quiz
  } = spec;

  const sceneTitles = [
    { en: '1. Real-Life Problem', ne: '१. वास्तविक जीवनको समस्या' },
    { en: '2. Common Mistake & Fix', ne: '२. सामान्य गल्ती र सुधार' },
    { en: '3. Visual Demonstration', ne: '३. दृश्यात्मक व्याख्या' },
    { en: '4. Step-by-Step Formula', ne: '४. चरणबद्ध सूत्र' },
    { en: '5. Practical Example', ne: '५. व्यावहारिक उदाहरण' },
    { en: '6. Try Interactive Mode!', ne: '६. आफैँ प्रयोग गर्नुहोस्!' }
  ];

  const scenes = [
    // Scene 1: Real-life intro
    {
      title: sceneTitles[0],
      duration: 4.8,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.50);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, p, story.baseState);

        drawStickman(ctx, {
          role: 'teacher',
          x: lerp(55, Math.round(width * 0.16), easeInOut(Math.min(1, p / 0.6))),
          y: Math.round(height * 0.78),
          facing: 1,
          action: p < 0.6 ? 'walk' : 'point',
          phase: time * 3,
          target: { x: cx, y: cy },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          bubbleMaxWidth: Math.min(235, Math.floor(width * 0.36)),
          speech: loc(story.introTeacher, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'student',
          x: Math.round(width * 0.84),
          y: Math.round(height * 0.78),
          facing: -1,
          action: 'think',
          phase: time * 2.5,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          bubbleMaxWidth: Math.min(235, Math.floor(width * 0.36)),
          speech: p > 0.35 ? loc(story.introStudent, lang) : '',
          canvasWidth: width
        });
      }
    },
    // Scene 2: Common mistake & correction
    {
      title: sceneTitles[1],
      duration: 5.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.50);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, p, story.baseState);

        drawStickman(ctx, {
          role: 'student',
          x: Math.round(width * 0.83),
          y: Math.round(height * 0.78),
          facing: -1,
          action: p < 0.5 ? 'confused' : 'idle',
          phase: time * 3,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          bubbleMaxWidth: Math.min(235, Math.floor(width * 0.36)),
          speech: loc(story.mistakeStudent, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: Math.round(width * 0.16),
          y: Math.round(height * 0.78),
          facing: 1,
          action: 'point',
          phase: time * 2.2,
          target: { x: cx, y: cy },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          bubbleMaxWidth: Math.min(235, Math.floor(width * 0.36)),
          speech: p > 0.35 ? loc(story.fixTeacher, lang) : '',
          canvasWidth: width
        });
      }
    },
    // Scene 3: Visual demonstration
    {
      title: sceneTitles[2],
      duration: 5.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.44);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, p, story.demoState || story.baseState);

        const boardX = Math.min(width - 260, Math.round(width * 0.67));
        drawFormulaBoard(
          ctx,
          boardX,
          52,
          242,
          loc(title, lang),
          formulaSteps.slice(0, 3).map((s) => s.math),
          Math.min(3, Math.floor(p * 3.5) + 1)
        );

        drawStickman(ctx, {
          role: 'teacher',
          x: Math.round(width * 0.14),
          y: Math.round(height * 0.78),
          facing: 1,
          action: 'measure',
          phase: time * 2.5,
          target: { x: cx, y: cy },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc(story.visualExplain, lang),
          canvasWidth: width
        });
      }
    },
    // Scene 4: Step-by-step formula derivation
    {
      title: sceneTitles[3],
      duration: 5.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.38);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, p, story.demoState || story.baseState);

        const boardX = Math.min(width - 280, Math.round(width * 0.62));
        const lines = formulaSteps.map((s) => s.math);
        const exact = p * lines.length;
        drawFormulaBoard(
          ctx,
          boardX,
          48,
          262,
          t(lang, 'formulaTitle'),
          lines,
          Math.min(lines.length, Math.floor(exact) + 1),
          exact - Math.floor(exact)
        );

        drawStickman(ctx, {
          role: 'teacher',
          x: boardX - 38,
          y: Math.round(height * 0.78),
          facing: 1,
          action: 'write',
          phase: time * 3,
          target: { x: boardX + 30, y: 120 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc(story.formulaExplain, lang),
          canvasWidth: width
        });
      }
    },
    // Scene 5: Practical example solved
    {
      title: sceneTitles[4],
      duration: 5.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.40);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, p, story.exampleState || story.baseState);

        const boardX = Math.min(width - 270, Math.round(width * 0.63));
        drawFormulaBoard(
          ctx,
          boardX,
          55,
          250,
          'Example Solved',
          story.exampleLines,
          Math.min(story.exampleLines.length, Math.floor(p * (story.exampleLines.length + 0.8)) + 1)
        );

        drawStickman(ctx, {
          role: 'student',
          x: Math.round(width * 0.14),
          y: Math.round(height * 0.78),
          facing: 1,
          action: p > 0.6 ? 'celebrate' : 'write',
          phase: time * 3,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'left',
          speech: loc(story.exampleStudent, lang),
          canvasWidth: width
        });
      }
    },
    // Scene 6: Interactive prompt
    {
      title: sceneTitles[5],
      duration: 3.8,
      render(ctx, { width, height, time, lang }) {
        const cx = Math.round(width * 0.52);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, 1, story.baseState);

        drawStickman(ctx, {
          role: 'teacher',
          x: Math.round(width * 0.16),
          y: Math.round(height * 0.78),
          facing: 1,
          action: 'celebrate',
          phase: time * 3,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Click "Interactive Experiment" above to explore values yourself!',
            ne: 'आफैँ मान बदलेर हेर्न माथि "अन्तरक्रियात्मक प्रयोग" थिच्नुहोस्!'
          }, lang),
          canvasWidth: width
        });
      }
    }
  ];

  return {
    id,
    chapterId,
    title,
    summary,
    keyFormulas,
    formulaSteps,
    scenes,
    interactive: {
      instructions: interactiveSpec.instructions,
      controls: interactiveSpec.controls || [],
      createInitialState() {
        return { ...interactiveSpec.initialState };
      },
      render(ctx, { width, height, time, state, lang }) {
        const cx = Math.round(width * 0.48);
        const cy = Math.round(height * 0.48);
        renderArchetypeVisual(ctx, visualType, cx, cy, 1, { ...state, interactive: true });

        const summaryLines = interactiveSpec.formatReadout(state);
        const boardX = Math.min(width - 265, Math.round(width * 0.67));
        drawFormulaBoard(ctx, boardX, 46, 245, loc(title, lang), summaryLines, summaryLines.length);

        drawStickman(ctx, {
          role: 'student',
          x: Math.round(width * 0.13),
          y: Math.round(height * 0.78),
          facing: 1,
          action: 'point',
          phase: time * 2,
          target: { x: cx, y: cy },
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'left',
          speech: summaryLines[0] || '',
          canvasWidth: width
        });
      },
      onPointer(type, pos, state, dims) {
        if (typeof interactiveSpec.onPointer === 'function') {
          interactiveSpec.onPointer(type, pos, state, dims);
        }
      }
    },
    practice,
    quiz
  };
}
