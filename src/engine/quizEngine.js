import { loc } from '../i18n/translations.js';

/**
 * Modular Quiz & Practice Engine
 * Handles answer validation, hints, explanations, and scoring offline.
 */

export function normalizeAnswer(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function isAnswerCorrect(question, userAnswer) {
  if (userAnswer === null || userAnswer === undefined || String(userAnswer).trim() === '') {
    return false;
  }

  if (question.type === 'mcq') {
    return Number(userAnswer) === Number(question.correctIndex);
  }

  if (question.type === 'number') {
    const parsed = Number(String(userAnswer).trim());
    if (Number.isNaN(parsed)) return false;
    const tol = question.tolerance ?? 0.01;
    return Math.abs(parsed - Number(question.answer)) <= tol;
  }

  // Fallback text comparison
  const accepted = Array.isArray(question.acceptedAnswers)
    ? question.acceptedAnswers.map(normalizeAnswer)
    : [normalizeAnswer(question.answer)];
  return accepted.includes(normalizeAnswer(userAnswer));
}

export class QuizSession {
  constructor(questions = []) {
    this.questions = questions;
    this.currentIndex = 0;
    this.answers = new Array(questions.length).fill(null);
    this.checked = new Array(questions.length).fill(false);
    this.hintsShown = new Array(questions.length).fill(false);
    this.finished = false;
  }

  get currentQuestion() {
    return this.questions[this.currentIndex] || null;
  }

  selectAnswer(answer) {
    if (this.finished) return;
    this.answers[this.currentIndex] = answer;
  }

  revealHint() {
    this.hintsShown[this.currentIndex] = true;
  }

  submitCurrent(lang = 'en') {
    const q = this.currentQuestion;
    if (!q) return { valid: false };
    const ans = this.answers[this.currentIndex];
    if (ans === null || ans === undefined || String(ans).trim() === '') {
      return { valid: false, reason: 'empty' };
    }
    this.checked[this.currentIndex] = true;
    const correct = isAnswerCorrect(q, ans);
    return {
      valid: true,
      correct,
      explanation: loc(q.explanation, lang),
      correctAnswerDisplay: q.type === 'mcq' ? loc(q.options[q.correctIndex], lang) : String(q.answer)
    };
  }

  next() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex += 1;
      return true;
    }
    this.finished = true;
    return false;
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      return true;
    }
    return false;
  }

  getScoreSummary(lang = 'en') {
    let score = 0;
    const details = this.questions.map((q, idx) => {
      const userAnswer = this.answers[idx];
      const correct = isAnswerCorrect(q, userAnswer);
      if (correct) score += 1;
      return {
        index: idx,
        prompt: loc(q.prompt, lang),
        userAnswer,
        correct,
        correctAnswerDisplay: q.type === 'mcq' ? loc(q.options[q.correctIndex], lang) : String(q.answer),
        explanation: loc(q.explanation, lang),
        hintUsed: this.hintsShown[idx]
      };
    });

    const total = this.questions.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    return { score, total, percent, details };
  }
}
