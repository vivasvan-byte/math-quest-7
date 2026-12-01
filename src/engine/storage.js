/**
 * Offline Local Progress Storage
 * Uses localStorage in browser/Electron and safe in-memory fallback for Node tests.
 */

const STORAGE_KEY = 'math_quest_7_progress_v1';

const DEFAULT_STATE = {
  language: 'en',
  lastChapterId: 10,
  lastLessonId: 'perimeter-area',
  completedLessons: {}, // { [lessonId]: { learnDone: bool, practiceSolved: number, bestQuizScore: number, bestQuizTotal: number } }
  updatedAt: null
};

export function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    }
  };
}

export class ProgressStore {
  constructor(backend = null) {
    if (backend) {
      this.backend = backend;
    } else if (typeof window !== 'undefined' && window.localStorage) {
      this.backend = window.localStorage;
    } else {
      this.backend = createMemoryStorage();
    }
    this.state = this.load();
  }

  load() {
    try {
      const raw = this.backend.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        completedLessons: {
          ...parsed.completedLessons
        }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  save() {
    this.state.updatedAt = new Date().toISOString();
    try {
      this.backend.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  getLanguage() {
    return this.state.language || 'en';
  }

  setLanguage(lang) {
    this.state.language = lang === 'ne' ? 'ne' : 'en';
    this.save();
  }

  setLastVisited(chapterId, lessonId) {
    this.state.lastChapterId = chapterId;
    this.state.lastLessonId = lessonId;
    this.save();
  }

  ensureLessonRecord(lessonId) {
    if (!this.state.completedLessons[lessonId]) {
      this.state.completedLessons[lessonId] = {
        learnDone: false,
        practiceSolvedIds: [],
        bestQuizScore: null,
        bestQuizTotal: 5
      };
    }
    return this.state.completedLessons[lessonId];
  }

  markLearnCompleted(lessonId) {
    const rec = this.ensureLessonRecord(lessonId);
    rec.learnDone = true;
    this.save();
  }

  markPracticeSolved(lessonId, questionId) {
    const rec = this.ensureLessonRecord(lessonId);
    if (!rec.practiceSolvedIds.includes(questionId)) {
      rec.practiceSolvedIds.push(questionId);
      this.save();
    }
  }

  recordQuizScore(lessonId, score, total) {
    const rec = this.ensureLessonRecord(lessonId);
    if (rec.bestQuizScore === null || score > rec.bestQuizScore) {
      rec.bestQuizScore = score;
      rec.bestQuizTotal = total;
    }
    this.save();
  }

  getLessonProgress(lessonId) {
    return this.state.completedLessons[lessonId] || {
      learnDone: false,
      practiceSolvedIds: [],
      bestQuizScore: null,
      bestQuizTotal: 5
    };
  }

  resetAll() {
    this.state = structuredClone(DEFAULT_STATE);
    this.save();
  }
}
