/**
 * Reusable Mathematical Canvas Drawing Helpers (Phase 2)
 * Crisp MS Paint-inspired geometric tools: grids, garden units, rulers,
 * balance scales (with positive & negative weights), protractors, clocks/doors, and gradual formula boards.
 */

export function drawPaperGrid(ctx, width, height, step = 24) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#f1f3f5';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= width; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = 0; y <= height; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawRuler(ctx, x1, y1, x2, y2, maxUnits, opts = {}) {
  const { unitLabel = 'm', vertical = false, highlightProgress = 1 } = opts;
  ctx.save();

  const len = vertical ? Math.abs(y2 - y1) : Math.abs(x2 - x1);
  const thick = 20;

  ctx.fillStyle = '#fff3b0';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;

  if (!vertical) {
    const startX = Math.min(x1, x2);
    ctx.fillRect(startX, y1, len, thick);
    ctx.strokeRect(startX, y1, len, thick);

    const stepPx = len / maxUnits;
    ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= maxUnits; i++) {
      const tx = startX + i * stepPx;
      ctx.beginPath();
      ctx.moveTo(tx, y1);
      ctx.lineTo(tx, y1 + 8);
      ctx.stroke();
      ctx.fillText(String(i), tx, y1 + 8);
    }
    if (highlightProgress > 0 && highlightProgress <= 1) {
      ctx.strokeStyle = '#d93025';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(startX, y1 - 4);
      ctx.lineTo(startX + len * highlightProgress, y1 - 4);
      ctx.stroke();
    }
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#1a73e8';
    ctx.fillText(`${maxUnits} ${unitLabel}`, startX + len / 2, y1 + thick + 5);
  } else {
    const startY = Math.min(y1, y2);
    ctx.fillRect(x1, startY, thick, len);
    ctx.strokeRect(x1, startY, thick, len);

    const stepPx = len / maxUnits;
    ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= maxUnits; i++) {
      const ty = startY + i * stepPx;
      ctx.beginPath();
      ctx.moveTo(x1, ty);
      ctx.lineTo(x1 + 8, ty);
      ctx.stroke();
      ctx.fillText(String(i), x1 + 9, ty);
    }
    if (highlightProgress > 0 && highlightProgress <= 1) {
      ctx.strokeStyle = '#d93025';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1 - 4, startY);
      ctx.lineTo(x1 - 4, startY + len * highlightProgress);
      ctx.stroke();
    }
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#1a73e8';
    ctx.textAlign = 'right';
    ctx.fillText(`${maxUnits} ${unitLabel}`, x1 - 8, startY + len / 2);
  }

  ctx.restore();
}

export function drawRectangularGarden(ctx, x, y, cols, rows, unitSize, opts = {}) {
  const {
    filledSquares = 0,
    perimeterProgress = 0,
    showGrid = true,
    showDimensions = true,
    highlightBorder = false,
    unitLabel = 'm',
    selectedCells = null,
    flyingTile = null
  } = opts;

  const w = cols * unitSize;
  const h = rows * unitSize;

  ctx.save();

  ctx.fillStyle = '#edf7ed';
  ctx.fillRect(x, y, w, h);

  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const cellKey = `${r},${c}`;
      const isFilled = selectedCells ? selectedCells.has(cellKey) : idx < filledSquares;
      if (isFilled) {
        count++;
        ctx.fillStyle = '#bfdbfe';
        ctx.fillRect(x + c * unitSize + 1, y + r * unitSize + 1, unitSize - 2, unitSize - 2);
        ctx.fillStyle = '#1e3a8a';
        ctx.font = `bold ${Math.max(11, Math.min(15, unitSize * 0.34))}px "Segoe UI", Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const displayNum = selectedCells ? '1' : String(idx + 1);
        ctx.fillText(displayNum, x + (c + 0.5) * unitSize, y + (r + 0.5) * unitSize);
      }
    }
  }

  // Optional animated flying tile being placed by stickman
  if (flyingTile) {
    ctx.fillStyle = '#93c5fd';
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 2;
    ctx.fillRect(flyingTile.x, flyingTile.y, unitSize - 2, unitSize - 2);
    ctx.strokeRect(flyingTile.x, flyingTile.y, unitSize - 2, unitSize - 2);
  }

  if (showGrid) {
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let c = 1; c < cols; c++) {
      ctx.moveTo(x + c * unitSize, y);
      ctx.lineTo(x + c * unitSize, y + h);
    }
    for (let r = 1; r < rows; r++) {
      ctx.moveTo(x, y + r * unitSize);
      ctx.lineTo(x + w, y + r * unitSize);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = highlightBorder ? '#16a34a' : '#111111';
  ctx.lineWidth = highlightBorder ? 3.5 : 2.5;
  ctx.strokeRect(x, y, w, h);

  if (perimeterProgress > 0) {
    const totalPerim = 2 * (w + h);
    let rem = Math.min(1, perimeterProgress) * totalPerim;
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, y);

    const seg1 = Math.min(rem, w);
    ctx.lineTo(x + seg1, y);
    rem -= seg1;
    if (rem > 0) {
      const seg2 = Math.min(rem, h);
      ctx.lineTo(x + w, y + seg2);
      rem -= seg2;
    }
    if (rem > 0) {
      const seg3 = Math.min(rem, w);
      ctx.lineTo(x + w - seg3, y + h);
      rem -= seg3;
    }
    if (rem > 0) {
      const seg4 = Math.min(rem, h);
      ctx.lineTo(x, y + h - seg4);
    }
    ctx.stroke();
  }

  if (showDimensions) {
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`l = ${cols} ${unitLabel}`, x + w / 2, y - 8);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`w = ${rows} ${unitLabel}`, x + w + 12, y + h / 2);
  }

  ctx.restore();
  return count;
}

/**
 * Pure helper computing exact algebraic side weight and balance tilt.
 */
export function computeScalePhysics(opts = {}) {
  const {
    leftXCount = 1,
    leftUnits = 0, // integer, can be positive or negative!
    rightXCount = 0,
    rightUnits = 0,
    xValue = 4,
    crossedLeftUnits = 0,
    crossedRightUnits = 0
  } = opts;

  const effLeftUnits = leftUnits >= 0
    ? Math.max(0, leftUnits - crossedLeftUnits)
    : Math.min(0, leftUnits + crossedLeftUnits);
  const effRightUnits = rightUnits >= 0
    ? Math.max(0, rightUnits - crossedRightUnits)
    : Math.min(0, rightUnits + crossedRightUnits);

  const leftWeight = leftXCount * xValue + effLeftUnits;
  const rightWeight = rightXCount * xValue + effRightUnits;
  const diff = rightWeight - leftWeight; // > 0 means right pan is heavier (tilts down on right)
  const targetTilt = Math.max(-0.26, Math.min(0.26, diff * 0.055));

  return {
    effLeftUnits,
    effRightUnits,
    leftWeight,
    rightWeight,
    diff,
    isBalanced: Math.abs(diff) < 0.001,
    targetTilt
  };
}

/**
 * Draws an animated balance scale supporting mystery boxes (x), positive (+1) weights,
 * and negative (-1) weights with clear mathematical representation.
 */
export function drawBalanceScale(ctx, cx, baseY, opts = {}) {
  const {
    leftXCount = 1,
    leftUnits = 3,
    rightXCount = 0,
    rightUnits = 7,
    xValue = 4,
    tiltAngle = 0,
    showEqualBadge = true,
    crossedLeftUnits = 0,
    crossedRightUnits = 0
  } = opts;

  const physics = computeScalePhysics({
    leftXCount,
    leftUnits,
    rightXCount,
    rightUnits,
    xValue,
    crossedLeftUnits,
    crossedRightUnits
  });

  ctx.save();

  ctx.fillStyle = '#e5e7eb';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.5;
  ctx.fillRect(cx - 75, baseY - 14, 150, 14);
  ctx.strokeRect(cx - 75, baseY - 14, 150, 14);

  const pivotY = baseY - 135;
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 14);
  ctx.lineTo(cx, pivotY);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx - 16, baseY - 14);
  ctx.lineTo(cx, baseY - 38);
  ctx.lineTo(cx + 16, baseY - 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const halfBeam = 135;
  const lx = cx - Math.cos(tiltAngle) * halfBeam;
  const ly = pivotY - Math.sin(tiltAngle) * halfBeam;
  const rx = cx + Math.cos(tiltAngle) * halfBeam;
  const ry = pivotY + Math.sin(tiltAngle) * halfBeam;

  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.lineTo(rx, ry);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, pivotY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const drawPan = (px, py, xBoxes, rawUnits, crossedUnits, sideLabel) => {
    const panDrop = 62;
    const panWidth = 116;
    const panY = py + panDrop;

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - panWidth * 0.42, panY);
    ctx.moveTo(px, py);
    ctx.lineTo(px + panWidth * 0.42, panY);
    ctx.stroke();

    ctx.fillStyle = '#f3f4f6';
    ctx.lineWidth = 2.5;
    ctx.fillRect(px - panWidth / 2, panY, panWidth, 10);
    ctx.strokeRect(px - panWidth / 2, panY, panWidth, 10);

    const items = [];
    for (let i = 0; i < xBoxes; i++) items.push({ kind: 'x' });
    const absUnits = Math.abs(rawUnits);
    const isNeg = rawUnits < 0;
    for (let i = 0; i < absUnits; i++) {
      items.push({
        kind: isNeg ? 'neg' : 'pos',
        crossed: i >= absUnits - crossedUnits
      });
    }

    const cols = 4;
    const boxSize = 22;
    const gap = 4;
    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const rowItems = Math.min(cols, items.length - row * cols);
      const rowWidth = rowItems * boxSize + (rowItems - 1) * gap;
      const bx = px - rowWidth / 2 + col * (boxSize + gap);
      const by = panY - (row + 1) * (boxSize + 2);

      if (item.kind === 'x') {
        ctx.fillStyle = '#dbeafe';
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2;
        ctx.fillRect(bx, by, boxSize, boxSize);
        ctx.strokeRect(bx, by, boxSize, boxSize);
        ctx.fillStyle = '#1e3a8a';
        ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('x', bx + boxSize / 2, by + boxSize / 2 + 1);
      } else if (item.kind === 'neg') {
        ctx.fillStyle = item.crossed ? '#f3f4f6' : '#fecaca';
        ctx.strokeStyle = item.crossed ? '#6b7280' : '#b91c1c';
        ctx.lineWidth = 2;
        ctx.fillRect(bx, by, boxSize, boxSize);
        ctx.strokeRect(bx, by, boxSize, boxSize);
        ctx.fillStyle = '#991b1b';
        ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('-1', bx + boxSize / 2, by + boxSize / 2 + 1);
        if (item.crossed) {
          ctx.beginPath();
          ctx.moveTo(bx + 2, by + 2);
          ctx.lineTo(bx + boxSize - 2, by + boxSize - 2);
          ctx.moveTo(bx + boxSize - 2, by + 2);
          ctx.lineTo(bx + 2, by + boxSize - 2);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = item.crossed ? '#fee2e2' : '#fde68a';
        ctx.strokeStyle = item.crossed ? '#dc2626' : '#111111';
        ctx.lineWidth = 2;
        ctx.fillRect(bx, by, boxSize, boxSize);
        ctx.strokeRect(bx, by, boxSize, boxSize);
        ctx.fillStyle = item.crossed ? '#dc2626' : '#111111';
        ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+1', bx + boxSize / 2, by + boxSize / 2 + 1);

        if (item.crossed) {
          ctx.beginPath();
          ctx.moveTo(bx + 2, by + 2);
          ctx.lineTo(bx + boxSize - 2, by + boxSize - 2);
          ctx.moveTo(bx + boxSize - 2, by + 2);
          ctx.lineTo(bx + 2, by + boxSize - 2);
          ctx.stroke();
        }
      }
    });

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(sideLabel, px, panY + 16);
  };

  const fmtSide = (xC, uC) => {
    const parts = [];
    if (xC === 1) parts.push('x');
    else if (xC > 1) parts.push(`${xC}x`);
    if (uC > 0) parts.push(parts.length ? `+ ${uC}` : `${uC}`);
    else if (uC < 0) parts.push(parts.length ? `- ${Math.abs(uC)}` : `${uC}`);
    else if (parts.length === 0) parts.push('0');
    return parts.join(' ');
  };

  drawPan(lx, ly, leftXCount, leftUnits, crossedLeftUnits, fmtSide(leftXCount, physics.effLeftUnits));
  drawPan(rx, ry, rightXCount, rightUnits, crossedRightUnits, fmtSide(rightXCount, physics.effRightUnits));

  if (showEqualBadge) {
    const symbol = physics.isBalanced ? '=' : physics.leftWeight > physics.rightWeight ? '>' : '<';
    ctx.fillStyle = physics.isBalanced ? '#dcfce7' : '#fef3c7';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(cx - 22, pivotY - 56, 44, 34);
    ctx.strokeRect(cx - 22, pivotY - 56, 44, 34);
    ctx.fillStyle = physics.isBalanced ? '#15803d' : '#b45309';
    ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, cx, pivotY - 39);
  }

  ctx.restore();
  return physics;
}

export function classifyAngle(deg) {
  const d = Math.round(deg);
  if (d === 0) return 'Zero Angle';
  if (d < 90) return 'Acute Angle (< 90°)';
  if (d === 90) return 'Right Angle (= 90°)';
  if (d < 180) return 'Obtuse Angle (90° < θ < 180°)';
  if (d === 180) return 'Straight Angle (= 180°)';
  return 'Reflex Angle (> 180°)';
}

/**
 * Draws an opening classroom door or analog clock demonstrating real-life angles.
 */
export function drawRealLifeAngleObject(ctx, kind, x, y, angleDeg) {
  ctx.save();
  if (kind === 'door') {
    // Top-down door frame & swinging door leaf
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 18, y);
    ctx.lineTo(x + 95, y);
    ctx.stroke();

    const rad = (angleDeg * Math.PI) / 180;
    const len = 78;
    const dx = x + Math.cos(-rad) * len;
    const dy = y + Math.sin(-rad) * len;

    // Swing path dashed arc
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(x, y, len, 0, -rad, true);
    ctx.stroke();
    ctx.setLineDash([]);

    // Door panel
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(dx, dy);
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Door: ${Math.round(angleDeg)}°`, x + 10, y + 18);
  } else if (kind === 'clock') {
    const r = 52;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    for (let h = 0; h < 12; h++) {
      const a = (h * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8));
      ctx.lineTo(x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2));
      ctx.stroke();
    }

    // Fixed 12 o'clock minute hand & rotating hour hand
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - (r - 12));
    ctx.stroke();

    const rad = ((angleDeg - 90) * Math.PI) / 180;
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(rad) * (r - 20), y + Math.sin(rad) * (r - 20));
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Clock: ${Math.round(angleDeg)}°`, x, y + r + 16);
  }
  ctx.restore();
}

export function drawProtractorAndAngle(ctx, cx, cy, radius, angleDeg, opts = {}) {
  const {
    showProtractor = true,
    showHandle = false,
    rayLength = radius + 34,
    label = '',
    protractorOffset = { x: 0, y: 0 },
    rayProgress = 1
  } = opts;

  ctx.save();

  const px = cx + protractorOffset.x;
  const py = cy + protractorOffset.y;

  if (showProtractor) {
    ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, radius, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px, py, radius * 0.45, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let deg = 0; deg <= 180; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      const isMed = deg % 10 === 0;
      const innerR = isMajor ? radius - 16 : isMed ? radius - 11 : radius - 6;

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(px + Math.cos(-rad) * innerR, py + Math.sin(-rad) * innerR);
      ctx.lineTo(px + Math.cos(-rad) * radius, py + Math.sin(-rad) * radius);
      ctx.stroke();

      if (isMajor) {
        const textR = radius - 28;
        ctx.fillText(
          `${deg}°`,
          px + Math.cos(-rad) * textR,
          py + Math.sin(-rad) * textR
        );
      }
    }
  }

  const rad = (angleDeg * Math.PI) / 180;
  ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, radius * 0.42, 0, -rad, true);
  ctx.closePath();
  ctx.fill();

  if (Math.round(angleDeg) === 90) {
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(cx, cy - 22, 22, 22);
  } else if (angleDeg > 0) {
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, -rad, true);
    ctx.stroke();
  }

  const drawRay = (endX, endY, color) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    const angle = Math.atan2(endY - cy, endX - cx);
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - 12 * Math.cos(angle - 0.35), endY - 12 * Math.sin(angle - 0.35));
    ctx.lineTo(endX - 12 * Math.cos(angle + 0.35), endY - 12 * Math.sin(angle + 0.35));
    ctx.closePath();
    ctx.fill();
  };

  const activeLen = rayLength * Math.max(0.15, Math.min(1, rayProgress));
  drawRay(cx + activeLen, cy, '#111111');
  const rayX = cx + Math.cos(-rad) * activeLen;
  const rayY = cy + Math.sin(-rad) * activeLen;
  drawRay(rayX, rayY, '#1d4ed8');

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('O', cx - 10, cy + 16);
  ctx.fillText('A', cx + activeLen + 12, cy + 4);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('B', rayX + Math.cos(-rad) * 16, rayY + Math.sin(-rad) * 16);

  if (showHandle) {
    const hx = cx + Math.cos(-rad) * (rayLength - 22);
    const hy = cy + Math.sin(-rad) * (rayLength - 22);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(hx, hy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  const badgeText = label || `${Math.round(angleDeg)}° — ${classifyAngle(angleDeg)}`;
  ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
  const tw = ctx.measureText(badgeText).width + 24;
  ctx.fillRect(cx - tw / 2, cy + 28, tw, 30);
  ctx.strokeRect(cx - tw / 2, cy + 28, tw, 30);
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badgeText, cx, cy + 43);

  ctx.restore();
  return {
    handleX: cx + Math.cos(-rad) * (rayLength - 22),
    handleY: cy + Math.sin(-rad) * (rayLength - 22)
  };
}

/**
 * Draws an MS Paint formula board with optional gradual character-by-character typing on the latest line.
 */
export function drawFormulaBoard(ctx, x, y, width, title, lines = [], visibleCount = lines.length, lastLineProgress = 1) {
  ctx.save();
  const lineH = 26;
  const padTop = 36;
  const height = padTop + Math.max(1, lines.length) * lineH + 12;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, width, height);
  ctx.strokeRect(x, y, width, height);

  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(x, y, width, 28);
  ctx.beginPath();
  ctx.moveTo(x, y + 28);
  ctx.lineTo(x + width, y + 28);
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + 10, y + 14);

  const count = Math.min(lines.length, Math.max(0, visibleCount));
  for (let i = 0; i < count; i++) {
    const isLatest = i === count - 1;
    const ly = y + padTop + i * lineH;
    if (isLatest) {
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(x + 6, ly - 2, width - 12, lineH - 4);
    }
    const raw = lines[i];
    const shown = isLatest && lastLineProgress < 1
      ? raw.slice(0, Math.max(1, Math.ceil(raw.length * lastLineProgress)))
      : raw;

    ctx.fillStyle = isLatest ? '#111111' : '#374151';
    ctx.font = `${isLatest ? 'bold' : '600'} 15px "Cambria Math", "Segoe UI", serif`;
    ctx.textBaseline = 'top';
    ctx.fillText(shown, x + 12, ly + 2);
  }

  ctx.restore();
}
