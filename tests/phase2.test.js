import test from 'node:test';
import assert from 'node:assert/strict';
import { computeJointPose, blendJointPoses, StickmanActor } from '../src/engine/stickman.js';
import { computeScalePhysics, classifyAngle } from '../src/engine/mathObjects.js';
import { MathToolboxState, computeDistanceUnits, pixelsToUnits, PIXELS_PER_UNIT } from '../src/engine/mathTools.js';
import { TimelineController } from '../src/engine/animationEngine.js';
import { getAllLessons } from '../src/data/lessons/registry.js';
import { loc } from '../src/i18n/translations.js';

test('Joint-based stickman supports all Phase 2 actions and smooth pose blending', () => {
  const actions = [
    'idle', 'walk', 'run', 'jump', 'sit', 'point', 'draw', 'write',
    'pickup', 'carry', 'place', 'measure', 'think', 'confused', 'celebrate'
  ];
  for (const act of actions) {
    const pose = computeJointPose(act, 0.5, { facing: 1, x: 100, y: 300 });
    assert.equal(typeof pose.hipOffsetY, 'number');
    assert.equal(typeof pose.rShoulder, 'number');
    assert.equal(typeof pose.lHip, 'number');
  }

  const pA = computeJointPose('idle', 0);
  const pB = computeJointPose('jump', 0.5);
  const mid = blendJointPoses(pA, pB, 0.5);
  assert.ok(mid.hipOffsetY < pA.hipOffsetY && mid.hipOffsetY > pB.hipOffsetY);

  const actor = new StickmanActor({ action: 'idle' });
  actor.transitionTo('run', 0.5);
  assert.equal(actor.state.action, 'run');
  assert.equal(actor.transitionProgress, 0);
  actor.step(0.25);
  assert.ok(actor.transitionProgress > 0 && actor.transitionProgress < 1);
});

test('Balance scale physics accurately handles positive and negative weights', () => {
  // x + 3 = 7 with x = 4 -> balanced
  const bal = computeScalePhysics({ leftXCount: 1, leftUnits: 3, rightUnits: 7, xValue: 4 });
  assert.equal(bal.isBalanced, true);
  assert.equal(bal.targetTilt, 0);

  // Student removes 3 from left only -> right side heavier -> positive tilt
  const tilted = computeScalePhysics({ leftXCount: 1, leftUnits: 0, rightUnits: 7, xValue: 4 });
  assert.equal(tilted.isBalanced, false);
  assert.equal(tilted.diff, 3);
  assert.ok(tilted.targetTilt > 0);

  // Negative equation: x - 2 = 3 with x = 5 -> balanced
  const negBal = computeScalePhysics({ leftXCount: 1, leftUnits: -2, rightUnits: 3, xValue: 5 });
  assert.equal(negBal.isBalanced, true);
  assert.equal(negBal.leftWeight, 3);
  assert.equal(negBal.rightWeight, 3);
});

test('MathToolboxState supports pencil, eraser, tape, compass, and shapes accurately', () => {
  assert.equal(pixelsToUnits(PIXELS_PER_UNIT * 3), 3);
  assert.equal(computeDistanceUnits(0, 0, PIXELS_PER_UNIT * 3, PIXELS_PER_UNIT * 4), 5);

  const tb = new MathToolboxState();
  tb.activeTool = 'pencil';
  tb.onPointer('down', { x: 10, y: 10 });
  tb.onPointer('move', { x: 20, y: 20 });
  tb.onPointer('up', { x: 20, y: 20 });
  assert.equal(tb.strokes.length, 1);

  tb.activeTool = 'tape';
  tb.onPointer('down', { x: 0, y: 0 });
  tb.onPointer('move', { x: 64, y: 0 });
  tb.onPointer('up', { x: 64, y: 0 });
  assert.equal(tb.tapes.length, 1);

  tb.activeTool = 'compass';
  tb.onPointer('down', { x: 100, y: 100 });
  tb.onPointer('move', { x: 140, y: 100 });
  tb.onPointer('up', { x: 140, y: 100 });
  assert.equal(tb.circles.length, 1);
  assert.equal(tb.circles[0].r, 40);

  tb.activeTool = 'eraser';
  tb.onPointer('down', { x: 15, y: 15 });
  tb.onPointer('up', { x: 15, y: 15 });
  assert.equal(tb.strokes.length, 0);

  assert.equal(classifyAngle(45), 'Acute Angle (< 90°)');
  assert.equal(classifyAngle(90), 'Right Angle (= 90°)');
  assert.equal(classifyAngle(130), 'Obtuse Angle (90° < θ < 180°)');
  assert.equal(classifyAngle(180), 'Straight Angle (= 180°)');
});

test('TimelineController supports manual step-by-step mode, restartLesson, and seekOverall', () => {
  const scenes = [
    { title: { en: 'S1', ne: 'S1' }, duration: 2 },
    { title: { en: 'S2', ne: 'S2' }, duration: 4 }
  ];
  const tl = new TimelineController(scenes);
  tl.setScenes(scenes);
  tl.setAutoAdvance(false);
  tl.step(2.5);
  // In manual step-by-step mode, pauses at end of S1 instead of auto-advancing
  assert.equal(tl.currentSceneIndex, 0);
  assert.equal(tl.isPlaying, false);
  assert.equal(tl.sceneElapsed, 2);

  tl.seekOverall(0.5); // 3s of 6s -> 1s into S2
  assert.equal(tl.currentSceneIndex, 1);
  assert.equal(tl.sceneElapsed, 1);

  tl.restartLesson();
  assert.equal(tl.currentSceneIndex, 0);
  assert.equal(tl.sceneElapsed, 0);
  assert.equal(tl.isPlaying, true);
});

test('All Phase 2 lessons have full English & Nepali bilingual content', () => {
  for (const lesson of getAllLessons()) {
    assert.ok(lesson.title.en && lesson.title.ne);
    assert.ok(lesson.summary.en && lesson.summary.ne);
    assert.ok(lesson.scenes.length === 6, `${lesson.id} should have 6 story scenes`);

    for (const sc of lesson.scenes) {
      assert.ok(loc(sc.title, 'en') && loc(sc.title, 'ne'));
    }
    for (const st of lesson.formulaSteps) {
      assert.ok(st.label.en && st.label.ne);
    }
    for (const q of [...lesson.practice, ...lesson.quiz]) {
      assert.ok(q.prompt.en && q.prompt.ne);
      assert.ok(q.hint.en && q.hint.ne);
      assert.ok(q.explanation.en && q.explanation.ne);
      if (q.type === 'mcq') {
        for (const opt of q.options) {
          assert.ok(opt.en && opt.ne);
        }
      }
    }
  }
});
