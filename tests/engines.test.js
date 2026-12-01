import test from 'node:test';
import assert from 'node:assert/strict';
import { TimelineController } from '../src/engine/animationEngine.js';
import { QuizSession, isAnswerCorrect } from '../src/engine/quizEngine.js';
import { ProgressStore, createMemoryStorage } from '../src/engine/storage.js';
import { getLessonById } from '../src/data/lessons/registry.js';

test('TimelineController supports play, pause, replay, prev, next, and speed changes', () => {
  const scenes = [
    { title: 'Scene A', duration: 2 },
    { title: 'Scene B', duration: 4 }
  ];
  const tl = new TimelineController(scenes);
  tl.setScenes(scenes);

  assert.equal(tl.isPlaying, true);
  assert.equal(tl.currentSceneIndex, 0);

  tl.setSpeed(2);
  tl.step(0.5); // 0.5 * 2 = 1.0s
  assert.equal(tl.sceneElapsed, 1.0);
  assert.equal(tl.progress, 0.5);

  tl.step(0.6); // advances to Scene B
  assert.equal(tl.currentSceneIndex, 1);
  assert.equal(tl.sceneElapsed, 0);

  tl.pause();
  assert.equal(tl.isPlaying, false);
  tl.step(1.0);
  assert.equal(tl.sceneElapsed, 0);

  tl.prevScene();
  assert.equal(tl.currentSceneIndex, 0);
  assert.equal(tl.isPlaying, true);

  tl.nextScene();
  assert.equal(tl.currentSceneIndex, 1);

  tl.replay();
  assert.equal(tl.sceneElapsed, 0);
  assert.equal(tl.isPlaying, true);

  tl.setMode('interactive');
  assert.equal(tl.mode, 'interactive');
  assert.equal(tl.isPlaying, false);
});

test('QuizSession validates answers, tracks hints, and computes score for 5 questions', () => {
  const lesson = getLessonById('linear-equations');
  const session = new QuizSession(lesson.quiz);

  assert.equal(session.submitCurrent().valid, false);

  // Q1: x + 3 = 7 -> 4 (number)
  session.revealHint();
  assert.equal(session.hintsShown[0], true);
  session.selectAnswer('4');
  let res = session.submitCurrent();
  assert.equal(res.valid, true);
  assert.equal(res.correct, true);
  session.next();

  // Q2: x + 8 = 15 -> 7 (number)
  session.selectAnswer(7);
  assert.equal(session.submitCurrent().correct, true);
  session.next();

  // Q3: wrong MCQ
  session.selectAnswer(0);
  assert.equal(session.submitCurrent().correct, false);
  session.next();

  // Q4: m - 6 = 5 -> 11
  session.selectAnswer(11);
  assert.equal(session.submitCurrent().correct, true);
  session.next();

  // Q5: 3x + 1 = 10 -> x = 3 (index 1)
  session.selectAnswer(1);
  assert.equal(session.submitCurrent().correct, true);
  session.next();

  assert.equal(session.finished, true);
  const summary = session.getScoreSummary();
  assert.equal(summary.score, 4);
  assert.equal(summary.total, 5);
  assert.equal(summary.percent, 80);
});

test('isAnswerCorrect handles numeric tolerance and MCQ indices', () => {
  assert.equal(isAnswerCorrect({ type: 'number', answer: 24 }, '24'), true);
  assert.equal(isAnswerCorrect({ type: 'number', answer: 24 }, '25'), false);
  assert.equal(isAnswerCorrect({ type: 'mcq', correctIndex: 2 }, 2), true);
  assert.equal(isAnswerCorrect({ type: 'mcq', correctIndex: 2 }, 1), false);
});

test('ProgressStore persists language, practice solved, and best quiz score offline', () => {
  const mem = createMemoryStorage();
  const store1 = new ProgressStore(mem);
  store1.setLanguage('ne');
  store1.markLearnCompleted('perimeter-area');
  store1.markPracticeSolved('perimeter-area', 'pa-p1');
  store1.recordQuizScore('perimeter-area', 4, 5);
  store1.recordQuizScore('perimeter-area', 3, 5); // should keep higher best score 4

  const store2 = new ProgressStore(mem);
  assert.equal(store2.getLanguage(), 'ne');
  const prog = store2.getLessonProgress('perimeter-area');
  assert.equal(prog.learnDone, true);
  assert.deepEqual(prog.practiceSolvedIds, ['pa-p1']);
  assert.equal(prog.bestQuizScore, 4);
  assert.equal(prog.bestQuizTotal, 5);
});
