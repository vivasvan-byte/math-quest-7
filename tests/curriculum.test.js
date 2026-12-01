import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../src/data/chapters.js';
import { getAllLessons, getLessonById } from '../src/data/lessons/registry.js';
import { TRANSLATIONS } from '../src/i18n/translations.js';

test('Curriculum defines all 21 Grade 7 chapters with complete subtopics', () => {
  assert.equal(CHAPTERS.length, 21);
  CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.number, idx + 1);
    assert.ok(ch.title.en && ch.title.ne, `Chapter ${ch.number} must support en and ne titles`);
    assert.ok(ch.lessons.length >= 2, `Chapter ${ch.number} must have at least 2 subtopics`);
    for (const lid of ch.lessons) {
      const lesson = getLessonById(lid);
      assert.ok(lesson, `Lesson ${lid} missing from registry`);
      assert.equal(lesson.chapterId, ch.id, `Lesson ${lid} chapterId mismatch`);
    }
  });
});

test('Registry includes all 42 interactive Grade 7 lessons', () => {
  const lessons = getAllLessons();
  assert.equal(lessons.length, 42);
  assert.ok(getLessonById('perimeter-area'));
  assert.ok(getLessonById('linear-equations'));
  assert.ok(getLessonById('lines-angles'));
});

test('Every subtopic lesson has 6 scenes, formulaSteps, interactive experiment, practice, and 5 quiz questions', () => {
  for (const lesson of getAllLessons()) {
    assert.equal(lesson.scenes.length, 6, `${lesson.id} should have 6 sequential scenes`);
    assert.ok(lesson.formulaSteps.length >= 3, `${lesson.id} should have step-by-step formula derivation`);
    assert.equal(typeof lesson.interactive.createInitialState, 'function');
    assert.equal(typeof lesson.interactive.render, 'function');
    assert.equal(typeof lesson.interactive.onPointer, 'function');
    assert.ok(lesson.practice.length >= 3, `${lesson.id} should have at least 3 practice questions`);
    assert.equal(lesson.quiz.length, 5, `${lesson.id} must have exactly 5 quiz questions`);

    for (const q of [...lesson.practice, ...lesson.quiz]) {
      assert.ok(q.prompt, `Question ${q.id} missing prompt`);
      assert.ok(q.hint, `Question ${q.id} missing hint`);
      assert.ok(q.explanation, `Question ${q.id} missing explanation`);
    }
  }
});

test('Nepali and English translation dictionaries have matching keys', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const neKeys = Object.keys(TRANSLATIONS.ne).sort();
  assert.deepEqual(neKeys, enKeys);
});
