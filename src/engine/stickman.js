/**
 * Advanced Joint-Based 2D Stickman Animation System (Phase 2)
 * Supports smooth joint-angle pose transitions, Teacher & Student roles,
 * multi-character scenes, tools in hand, and synchronized speech bubbles.
 */

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function easeInOut(t) {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Computes joint angles (in radians, relative to character facing = +1)
 * and hip offsets for every supported action.
 */
export function computeJointPose(action = 'idle', phase = 0, opts = {}) {
  const { facing = 1, target = null, x = 0, y = 0, scale = 1 } = opts;

  // Angles: 0 = straight down (+Y), +angle = forward in facing direction, -angle = backward
  const pose = {
    hipOffsetY: 0,
    torsoLean: 0, // radians, + leans forward
    headTilt: 0,
    lShoulder: -0.25,
    lElbow: 0.2,
    rShoulder: 0.25,
    rElbow: 0.25,
    lHip: -0.2,
    lKnee: 0.08,
    rHip: 0.2,
    rKnee: 0.08
  };

  if (action === 'idle') {
    const breathe = Math.sin(phase * 2) * 0.8;
    pose.hipOffsetY = breathe;
    pose.lShoulder = -0.22 + Math.sin(phase * 1.5) * 0.03;
    pose.rShoulder = 0.22 - Math.sin(phase * 1.5) * 0.03;
  } else if (action === 'walk') {
    const swing = Math.sin(phase * 2);
    const lift = Math.abs(Math.sin(phase * 2));
    pose.hipOffsetY = -lift * 3.5;
    pose.torsoLean = 0.08;
    pose.lHip = swing * 0.52;
    pose.rHip = -swing * 0.52;
    pose.lKnee = Math.max(0.05, -Math.cos(phase * 2) * 0.55);
    pose.rKnee = Math.max(0.05, Math.cos(phase * 2) * 0.55);
    pose.lShoulder = -swing * 0.48;
    pose.rShoulder = swing * 0.48;
    pose.lElbow = 0.35;
    pose.rElbow = 0.35;
  } else if (action === 'run') {
    const swing = Math.sin(phase * 3.6);
    const bounce = Math.abs(Math.sin(phase * 3.6));
    pose.hipOffsetY = -bounce * 8 - 3;
    pose.torsoLean = 0.26;
    pose.lHip = swing * 0.85;
    pose.rHip = -swing * 0.85;
    pose.lKnee = Math.max(0.15, -Math.cos(phase * 3.6) * 0.95);
    pose.rKnee = Math.max(0.15, Math.cos(phase * 3.6) * 0.95);
    pose.lShoulder = -swing * 0.8;
    pose.rShoulder = swing * 0.8;
    pose.lElbow = 1.15;
    pose.rElbow = 1.15;
  } else if (action === 'jump') {
    const arc = Math.max(0, Math.sin(clamp(phase, 0, 1) * Math.PI));
    pose.hipOffsetY = -arc * 34;
    pose.torsoLean = 0.06;
    pose.lHip = -0.35 * arc - 0.15;
    pose.rHip = 0.35 * arc + 0.15;
    pose.lKnee = 0.85 * arc;
    pose.rKnee = 0.85 * arc;
    pose.lShoulder = -2.2 * arc - 0.3;
    pose.rShoulder = 2.2 * arc + 0.3;
    pose.lElbow = 0.3;
    pose.rElbow = 0.3;
  } else if (action === 'sit') {
    pose.hipOffsetY = 22;
    pose.torsoLean = -0.04;
    pose.lHip = 1.48;
    pose.lKnee = -1.45;
    pose.rHip = 1.38;
    pose.rKnee = -1.35;
    pose.lShoulder = 0.35;
    pose.lElbow = 0.5;
    pose.rShoulder = 0.55;
    pose.rElbow = 0.45;
  } else if (action === 'point') {
    let aimAngle = 1.28;
    if (target) {
      const shoulderWorldX = x;
      const shoulderWorldY = y - 82 * scale;
      const dx = (target.x - shoulderWorldX) * facing;
      const dy = target.y - shoulderWorldY;
      aimAngle = clamp(Math.atan2(dx, dy), 0.3, 2.45);
    }
    pose.torsoLean = 0.06;
    pose.rShoulder = aimAngle;
    pose.rElbow = 0.06;
    pose.lShoulder = -0.25;
    pose.lElbow = 0.25;
  } else if (action === 'draw' || action === 'write') {
    const scribble = Math.sin(phase * 8) * 0.12;
    let aimAngle = 1.32 + scribble;
    if (target) {
      const shoulderWorldX = x;
      const shoulderWorldY = y - 82 * scale;
      const dx = (target.x - shoulderWorldX) * facing;
      const dy = target.y - shoulderWorldY;
      aimAngle = clamp(Math.atan2(dx, dy), 0.35, 2.4) + scribble;
    }
    pose.torsoLean = 0.14;
    pose.rShoulder = aimAngle;
    pose.rElbow = action === 'write' ? 0.32 + Math.cos(phase * 7) * 0.1 : 0.14;
    pose.lShoulder = -0.28;
    pose.lElbow = 0.35;
  } else if (action === 'pickup') {
    const bend = 0.55 + Math.sin(clamp(phase, 0, 1) * Math.PI) * 0.45;
    pose.hipOffsetY = 8;
    pose.torsoLean = bend * 0.7;
    pose.lHip = 0.35;
    pose.rHip = -0.15;
    pose.lKnee = 0.45;
    pose.rKnee = 0.35;
    pose.rShoulder = 0.65;
    pose.rElbow = 0.15;
    pose.lShoulder = 0.55;
    pose.lElbow = 0.15;
  } else if (action === 'carry') {
    const step = Math.sin(phase * 2);
    pose.hipOffsetY = -Math.abs(step) * 3;
    pose.torsoLean = -0.04;
    pose.lHip = step * 0.38;
    pose.rHip = -step * 0.38;
    pose.lKnee = 0.12;
    pose.rKnee = 0.12;
    pose.rShoulder = 0.72;
    pose.rElbow = 0.85;
    pose.lShoulder = 0.52;
    pose.lElbow = 0.92;
  } else if (action === 'place') {
    pose.torsoLean = 0.25;
    pose.rShoulder = 1.02;
    pose.rElbow = 0.22;
    pose.lShoulder = 0.85;
    pose.lElbow = 0.3;
  } else if (action === 'measure') {
    pose.torsoLean = 0.12;
    pose.rShoulder = 1.15;
    pose.rElbow = 0.35;
    pose.lShoulder = 0.88;
    pose.lElbow = 0.45;
  } else if (action === 'think') {
    pose.torsoLean = -0.03;
    pose.headTilt = -0.12;
    pose.rShoulder = 0.88;
    pose.rElbow = 1.65;
    pose.lShoulder = -0.22;
    pose.lElbow = 0.4;
  } else if (action === 'confused') {
    const scratch = Math.sin(phase * 6) * 0.08;
    pose.headTilt = 0.16;
    pose.rShoulder = 1.35 + scratch;
    pose.rElbow = 1.55;
    pose.lShoulder = -0.65;
    pose.lElbow = 0.55;
  } else if (action === 'celebrate') {
    const hop = Math.abs(Math.sin(phase * 4));
    const wave = Math.sin(phase * 6) * 0.22;
    pose.hipOffsetY = -hop * 10;
    pose.lHip = -0.26;
    pose.rHip = 0.26;
    pose.lShoulder = -2.45 + wave;
    pose.rShoulder = 2.45 - wave;
    pose.lElbow = -0.25;
    pose.rElbow = 0.25;
  }

  return pose;
}

export function blendJointPoses(poseA, poseB, t) {
  const alpha = easeInOut(t);
  const out = {};
  for (const key of Object.keys(poseB)) {
    out[key] = lerp(poseA[key] ?? poseB[key], poseB[key], alpha);
  }
  return out;
}

/**
 * Stateful actor helper for smooth transitions across sequential actions.
 */
export class StickmanActor {
  constructor(initial = {}) {
    this.state = {
      role: 'teacher',
      x: 160,
      y: 320,
      scale: 1,
      facing: 1,
      action: 'idle',
      expression: 'happy',
      ...initial
    };
    this.prevPose = computeJointPose(this.state.action, 0, this.state);
    this.transitionProgress = 1;
  }

  transitionTo(nextAction, durationBlend = 0.35) {
    if (this.state.action !== nextAction) {
      this.prevPose = computeJointPose(this.state.action, 0, this.state);
      this.state.action = nextAction;
      this.transitionProgress = 0;
      this.blendSpeed = durationBlend > 0 ? 1 / durationBlend : 10;
    }
  }

  step(dt) {
    if (this.transitionProgress < 1) {
      this.transitionProgress = clamp(this.transitionProgress + dt * (this.blendSpeed || 3), 0, 1);
    }
  }
}

/**
 * Draws a carryable prop or mathematical tool in the stickman's hand(s).
 */
function drawToolProp(ctx, prop, x, y, facing) {
  if (!prop) return;
  ctx.save();
  ctx.translate(x, y);

  if (prop.type === 'ruler') {
    const w = prop.width || 68;
    const h = 14;
    ctx.fillStyle = '#fff5b8';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.beginPath();
    for (let tx = -w / 2 + 8; tx < w / 2 - 4; tx += 10) {
      ctx.moveTo(tx, -h / 2);
      ctx.lineTo(tx, -h / 2 + 6);
    }
    ctx.stroke();
  } else if (prop.type === 'measuringTape') {
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(10 * facing, -3, 28 * facing, 6);
    ctx.strokeRect(10 * facing, -3, 28 * facing, 6);
  } else if (prop.type === 'unitSquare') {
    const size = prop.size || 26;
    ctx.fillStyle = '#dbeafe';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(prop.label || '1', 0, 1);
  } else if (prop.type === 'weight' || prop.type === 'negWeight') {
    const size = prop.size || 24;
    const isNeg = prop.type === 'negWeight';
    ctx.fillStyle = isNeg ? '#fecaca' : '#fde68a';
    ctx.strokeStyle = isNeg ? '#b91c1c' : '#111111';
    ctx.lineWidth = 2;
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.fillStyle = isNeg ? '#991b1b' : '#111111';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(prop.label || (isNeg ? '-1' : '+1'), 0, 1);
  } else if (prop.type === 'protractor') {
    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 6, 22, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (prop.type === 'compass') {
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(-10, 12);
    ctx.moveTo(0, -16);
    ctx.lineTo(10, 12);
    ctx.stroke();
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(8, 7, 4, 7);
  } else if (prop.type === 'pencil' || prop.type === 'marker') {
    ctx.rotate(facing * -0.45);
    ctx.fillStyle = prop.type === 'pencil' ? '#facc15' : '#111111';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-2.5, -14, 5, 18);
    ctx.strokeRect(-2.5, -14, 5, 18);
  }

  ctx.restore();
}

/**
 * Draws a crisp MS Paint-style speech bubble with optional speaker tag and collision avoidance.
 */
export function drawSpeechBubble(ctx, text, anchorX, anchorY, canvasWidth, opts = {}) {
  if (!text) return;
  const {
    speakerTag = '',
    bubbleSide = 'auto', // 'auto' | 'left' | 'right' | 'center'
    maxWidth = 260
  } = opts;

  ctx.save();
  ctx.font = '600 13.5px "Segoe UI", Arial, sans-serif';
  const maxBoxWidth = Math.min(maxWidth, canvasWidth - 28);
  const paddingX = 11;
  const paddingY = 8;
  const lineHeight = 18;
  const lines = wrapText(ctx, text, maxBoxWidth - paddingX * 2);

  let textWidth = speakerTag ? ctx.measureText(speakerTag).width + 12 : 0;
  for (const line of lines) {
    textWidth = Math.max(textWidth, ctx.measureText(line).width);
  }

  const tagHeight = speakerTag ? 16 : 0;
  const boxW = Math.max(105, textWidth + paddingX * 2);
  const boxH = lines.length * lineHeight + paddingY * 2 + tagHeight;

  let boxX = anchorX - boxW / 2;
  if (bubbleSide === 'left') boxX = anchorX - boxW + 24;
  else if (bubbleSide === 'right') boxX = anchorX - 24;
  boxX = clamp(boxX, 10, canvasWidth - boxW - 10);

  let boxY = anchorY - boxH - 18;
  const tailAbove = boxY < 8;
  if (tailAbove) {
    boxY = anchorY + 115;
  }

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(boxX, boxY, boxW, boxH);
  ctx.fill();
  ctx.stroke();

  const tipX = clamp(anchorX, boxX + 16, boxX + boxW - 16);
  ctx.beginPath();
  if (!tailAbove) {
    ctx.moveTo(tipX - 7, boxY + boxH);
    ctx.lineTo(tipX, boxY + boxH + 11);
    ctx.lineTo(tipX + 7, boxY + boxH);
  } else {
    ctx.moveTo(tipX - 7, boxY);
    ctx.lineTo(tipX, boxY - 11);
    ctx.lineTo(tipX + 7, boxY);
  }
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();

  // Cover seam
  ctx.beginPath();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  if (!tailAbove) {
    ctx.moveTo(tipX - 5, boxY + boxH);
    ctx.lineTo(tipX + 5, boxY + boxH);
  } else {
    ctx.moveTo(tipX - 5, boxY);
    ctx.lineTo(tipX + 5, boxY);
  }
  ctx.stroke();

  let textStartY = boxY + paddingY;
  if (speakerTag) {
    ctx.fillStyle = '#1d4ed8';
    ctx.font = '800 11px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(speakerTag.toUpperCase(), boxX + paddingX, textStartY);
    textStartY += tagHeight;
  }

  ctx.fillStyle = '#111111';
  ctx.font = '600 13.5px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  lines.forEach((line, idx) => {
    ctx.fillText(line, boxX + paddingX, textStartY + idx * lineHeight);
  });

  ctx.restore();
}

/**
 * Draw a joint-based 2D stickman standing at (x, y) baseline.
 */
export function drawStickman(ctx, state = {}) {
  const {
    role = 'teacher', // 'teacher' | 'student'
    x = 160,
    y = 320,
    scale = role === 'student' ? 0.88 : 1,
    facing = 1,
    action = 'idle',
    phase = 0,
    target = null,
    carryObject = null,
    speech = '',
    speakerTag = '',
    bubbleSide = 'auto',
    bubbleMaxWidth = 260,
    expression = 'happy',
    prevAction = null,
    transition = 1,
    canvasWidth = 860
  } = state;

  const targetPose = computeJointPose(action, phase, { facing, target, x, y, scale });
  const pose = prevAction && transition < 1
    ? blendJointPoses(computeJointPose(prevAction, phase, { facing, target, x, y, scale }), targetPose, transition)
    : targetPose;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#111111';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 3.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const torsoLen = 38;
  const thighLen = 22;
  const shinLen = 22;
  const upperArmLen = 19;
  const forearmLen = 19;
  const headRadius = 15;

  const hipX = 0;
  const hipY = -44 + pose.hipOffsetY;

  const leanAngle = pose.torsoLean * facing;
  const shoulderX = hipX + Math.sin(leanAngle) * torsoLen;
  const shoulderY = hipY - Math.cos(leanAngle) * torsoLen;

  const headAngle = leanAngle + pose.headTilt * facing;
  const headCenterX = shoulderX + Math.sin(headAngle) * (headRadius + 5);
  const headCenterY = shoulderY - Math.cos(headAngle) * (headRadius + 5);

  const limbPoint = (ox, oy, ang1, len1, ang2, len2) => {
    const a1 = ang1 * facing;
    const jx = ox + Math.sin(a1) * len1;
    const jy = oy + Math.cos(a1) * len1;
    const a2 = (ang1 + ang2) * facing;
    const ex = jx + Math.sin(a2) * len2;
    const ey = jy + Math.cos(a2) * len2;
    return { jx, jy, ex, ey };
  };

  // Optional stool if sitting
  if (action === 'sit') {
    ctx.save();
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, hipY + 4);
    ctx.lineTo(16, hipY + 4);
    ctx.moveTo(-10, hipY + 4);
    ctx.lineTo(-10, 0);
    ctx.moveTo(10, hipY + 4);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Legs
  const leftLeg = limbPoint(hipX, hipY, pose.lHip, thighLen, -pose.lKnee, shinLen);
  const rightLeg = limbPoint(hipX, hipY, pose.rHip, thighLen, -pose.rKnee, shinLen);

  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(leftLeg.jx, leftLeg.jy);
  ctx.lineTo(leftLeg.ex, leftLeg.ey);
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(rightLeg.jx, rightLeg.jy);
  ctx.lineTo(rightLeg.ex, rightLeg.ey);
  ctx.stroke();

  // Torso
  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(shoulderX, shoulderY);
  ctx.stroke();

  // Arms
  const leftArm = limbPoint(shoulderX, shoulderY, pose.lShoulder, upperArmLen, pose.lElbow, forearmLen);
  const rightArm = limbPoint(shoulderX, shoulderY, pose.rShoulder, upperArmLen, pose.rElbow, forearmLen);

  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY);
  ctx.lineTo(leftArm.jx, leftArm.jy);
  ctx.lineTo(leftArm.ex, leftArm.ey);
  ctx.moveTo(shoulderX, shoulderY);
  ctx.lineTo(rightArm.jx, rightArm.jy);
  ctx.lineTo(rightArm.ex, rightArm.ey);
  ctx.stroke();

  // Tool / Carry Object
  if (carryObject) {
    drawToolProp(ctx, carryObject, rightArm.ex + 3 * facing, rightArm.ey - 2, facing);
  } else if (action === 'write') {
    drawToolProp(ctx, { type: 'marker' }, rightArm.ex, rightArm.ey, facing);
  } else if (action === 'draw') {
    drawToolProp(ctx, { type: 'pencil' }, rightArm.ex, rightArm.ey, facing);
  }

  // Head
  ctx.beginPath();
  ctx.arc(headCenterX, headCenterY, headRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  // Role accessories (MS Paint clean vector details)
  const eyeOffsetX = facing * 4;
  if (role === 'teacher') {
    // Teacher round glasses
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(headCenterX + eyeOffsetX - 3.5, headCenterY - 2, 4.2, 0, Math.PI * 2);
    ctx.moveTo(headCenterX + eyeOffsetX + 0.7, headCenterY - 2);
    ctx.lineTo(headCenterX + eyeOffsetX + 1.3, headCenterY - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(headCenterX + eyeOffsetX + 5, headCenterY - 2, 4.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (role === 'student') {
    // Student baseball cap
    ctx.save();
    ctx.fillStyle = '#dbeafe';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(headCenterX, headCenterY - 3, headRadius - 1, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cap brim
    ctx.beginPath();
    ctx.moveTo(headCenterX + facing * 4, headCenterY - 4);
    ctx.lineTo(headCenterX + facing * 20, headCenterY - 3);
    ctx.stroke();
    ctx.restore();
  }

  // Eyes & blink
  const isBlinking = Math.sin(phase * 0.9) > 0.98;
  ctx.fillStyle = '#111111';
  if (isBlinking) {
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(headCenterX + eyeOffsetX - 5, headCenterY - 2);
    ctx.lineTo(headCenterX + eyeOffsetX - 2, headCenterY - 2);
    ctx.moveTo(headCenterX + eyeOffsetX + 3, headCenterY - 2);
    ctx.lineTo(headCenterX + eyeOffsetX + 6, headCenterY - 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(headCenterX + eyeOffsetX - 3.5, headCenterY - 2, 1.6, 0, Math.PI * 2);
    ctx.arc(headCenterX + eyeOffsetX + 4.8, headCenterY - 2, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth expression
  const activeExpr = action === 'confused' ? 'confused' : action === 'think' ? 'think' : expression;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  if (activeExpr === 'excited' || action === 'celebrate') {
    ctx.arc(headCenterX + eyeOffsetX + 0.5, headCenterY + 3, 4.6, 0.1 * Math.PI, 0.9 * Math.PI);
  } else if (activeExpr === 'confused') {
    // Wavy uncertain mouth + floating '?'
    ctx.moveTo(headCenterX + eyeOffsetX - 3, headCenterY + 5);
    ctx.quadraticCurveTo(headCenterX + eyeOffsetX, headCenterY + 2, headCenterX + eyeOffsetX + 4, headCenterY + 5);
  } else if (activeExpr === 'curious' || activeExpr === 'think') {
    ctx.moveTo(headCenterX + eyeOffsetX - 2, headCenterY + 5);
    ctx.lineTo(headCenterX + eyeOffsetX + 4, headCenterY + 4);
  } else {
    ctx.arc(headCenterX + eyeOffsetX + 0.5, headCenterY + 2.5, 3.8, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();

  if (activeExpr === 'confused') {
    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', headCenterX + facing * 18, headCenterY - 14);
  }

  ctx.restore();

  // Speech bubble
  if (speech) {
    const worldHeadX = x + headCenterX * scale;
    const worldHeadY = y + (headCenterY - headRadius) * scale;
    drawSpeechBubble(ctx, speech, worldHeadX, worldHeadY, canvasWidth, {
      speakerTag,
      bubbleSide,
      maxWidth: bubbleMaxWidth
    });
  }
}
