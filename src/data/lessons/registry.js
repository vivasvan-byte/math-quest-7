import { perimeterAreaLesson } from './perimeterArea.js';
import { linearEquationsLesson } from './linearEquations.js';
import { linesAnglesLesson } from './linesAngles.js';
import { CH1_TO_4_LESSONS } from './ch1to4.js';
import { CH5_TO_9_LESSONS } from './ch5to9.js';
import { CH10_TO_15_LESSONS } from './ch10to15.js';
import { CH16_TO_21_LESSONS } from './ch16to21.js';

const ALL_LESSONS = [
  linearEquationsLesson,
  linesAnglesLesson,
  perimeterAreaLesson,
  ...CH1_TO_4_LESSONS,
  ...CH5_TO_9_LESSONS,
  ...CH10_TO_15_LESSONS,
  ...CH16_TO_21_LESSONS
];

export const LESSONS_BY_ID = Object.fromEntries(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson])
);

export function getLessonById(id) {
  return LESSONS_BY_ID[id] || null;
}

export function getAllLessons() {
  return ALL_LESSONS;
}
