import { CHAPTERS } from './data/chapters.js';
import { LESSONS_BY_ID, getLessonById, getAllLessons } from './data/lessons/registry.js';
import { AnimationEngine } from './engine/animationEngine.js';
import { ProgressStore } from './engine/storage.js';
import { t } from './i18n/translations.js';
import { renderSidebar } from './ui/sidebar.js';
import { createLearnView } from './ui/learnView.js';
import { renderPracticeView } from './ui/practiceView.js';
import { renderQuizView } from './ui/quizView.js';

class MathQuestApp {
  constructor() {
    this.progressStore = new ProgressStore();
    this.lang = this.progressStore.getLanguage();
    this.activeChapterId = this.progressStore.state.lastChapterId || 15;
    this.activeLessonId = this.progressStore.state.lastLessonId || 'perimeter-area';
    this.learningMode = 'learn'; // 'learn' | 'practice' | 'quiz'

    // Validate restored IDs
    if (!getLessonById(this.activeLessonId)) {
      this.activeChapterId = 15;
      this.activeLessonId = 'perimeter-area';
    }

    this.sidebarEl = document.getElementById('sidebar');
    this.topbarEl = document.getElementById('topbar');
    this.stageEl = document.getElementById('main-stage');

    // Persistent canvas owned by AnimationEngine
    this.canvasEl = document.createElement('canvas');
    this.canvasEl.id = 'lesson-canvas';
    this.learnView = null;

    this.animationEngine = new AnimationEngine(this.canvasEl, (tlState) => {
      if (this.learningMode === 'learn' && this.learnView) {
        this.learnView.onTimelineStateChange(tlState);
      }
    });
    this.animationEngine.setLanguage(this.lang);

    this.learnView = createLearnView(this.stageEl, {
      animationEngine: this.animationEngine,
      onLearnCompleted: (lessonId) => {
        const prev = this.progressStore.getLessonProgress(lessonId).learnDone;
        if (!prev) {
          this.progressStore.markLearnCompleted(lessonId);
          this.renderSidebar();
          this.renderTopbar();
        }
      }
    });

    this.loadActiveLesson();
    this.renderAll();
  }

  get activeChapter() {
    return CHAPTERS.find((c) => c.id === this.activeChapterId) || CHAPTERS[0];
  }

  get activeLesson() {
    const ch = this.activeChapter;
    if (ch && ch.lessons && ch.lessons.length > 0) {
      return getLessonById(this.activeLessonId) || getLessonById(ch.lessons[0]);
    }
    return null;
  }

  loadActiveLesson() {
    const lesson = this.activeLesson;
    if (lesson) {
      this.animationEngine.loadLesson(lesson);
    } else {
      this.animationEngine.timeline.pause();
    }
  }

  renderTopbar() {
    const lesson = this.activeLesson;
    const ch = this.activeChapter;
    const prog = lesson ? this.progressStore.getLessonProgress(lesson.id) : null;

    this.topbarEl.innerHTML = `
      <div class="brand-group">
        <svg class="brand-icon" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <circle cx="14" cy="9" r="3.5" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <line x1="14" y1="12.5" x2="14" y2="20" stroke="#111111" stroke-width="2"/>
          <line x1="8" y1="15" x2="20" y2="15" stroke="#111111" stroke-width="2"/>
          <line x1="14" y1="20" x2="10" y2="25" stroke="#111111" stroke-width="2"/>
          <line x1="14" y1="20" x2="18" y2="25" stroke="#111111" stroke-width="2"/>
        </svg>
        <div>
          <div class="brand-title">${t(this.lang, 'appName')}</div>
          <div class="brand-sub">${t(this.lang, 'subtitle')}</div>
        </div>
      </div>

      <div class="current-crumb">
        <strong>Ch ${ch.number}:</strong> ${ch.title[this.lang] || ch.title.en}
        ${prog ? `
          <span class="mini-stat" title="${t(this.lang, 'practiceSolvedLabel')}">
            ${t(this.lang, 'practiceSolvedLabel')}: ${(prog.practiceSolvedIds || []).length}/${lesson.practice.length}
          </span>
          ${prog.bestQuizScore !== null ? `
            <span class="mini-stat score-pill">${t(this.lang, 'bestScoreLabel')}: ${prog.bestQuizScore}/${prog.bestQuizTotal}</span>
          ` : ''}
        ` : ''}
      </div>

      <div class="mode-and-lang">
        <div class="mode-tabs" role="tablist">
          <button type="button" class="paint-btn mode-btn ${this.learningMode === 'learn' ? 'active' : ''}" data-mode="learn">
            ${t(this.lang, 'modeLearn')}
          </button>
          <button type="button" class="paint-btn mode-btn ${this.learningMode === 'practice' ? 'active' : ''}" data-mode="practice">
            ${t(this.lang, 'modePractice')}
          </button>
          <button type="button" class="paint-btn mode-btn ${this.learningMode === 'quiz' ? 'active' : ''}" data-mode="quiz">
            ${t(this.lang, 'modeQuiz')}
          </button>
        </div>

        <div class="lang-switch" title="${t(this.lang, 'langLabel')}">
          <button type="button" class="paint-btn small-btn ${this.lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
          <button type="button" class="paint-btn small-btn ${this.lang === 'ne' ? 'active' : ''}" data-lang="ne">ने</button>
        </div>
      </div>
    `;

    this.topbarEl.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.learningMode = btn.dataset.mode;
        if (this.learningMode !== 'learn') {
          this.animationEngine.timeline.pause();
        }
        this.renderTopbar();
        this.renderMainStage();
      });
    });

    this.topbarEl.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.lang = btn.dataset.lang;
        this.progressStore.setLanguage(this.lang);
        this.animationEngine.setLanguage(this.lang);
        this.renderAll();
      });
    });
  }

  renderSidebar() {
    renderSidebar(this.sidebarEl, {
      chapters: CHAPTERS,
      lessonsById: LESSONS_BY_ID,
      activeChapterId: this.activeChapterId,
      activeLessonId: this.activeLessonId,
      lang: this.lang,
      progressStore: this.progressStore,
      onSelectChapter: (chId) => {
        const ch = CHAPTERS.find((c) => c.id === chId);
        this.activeChapterId = chId;
        if (ch && ch.lessons && ch.lessons.length > 0) {
          this.activeLessonId = ch.lessons[0];
          this.progressStore.setLastVisited(chId, this.activeLessonId);
          this.learningMode = 'learn';
          this.loadActiveLesson();
        } else {
          this.animationEngine.timeline.pause();
        }
        this.renderAll();
      },
      onSelectLesson: (chId, lid) => {
        this.activeChapterId = chId;
        this.activeLessonId = lid;
        this.progressStore.setLastVisited(chId, lid);
        this.learningMode = 'learn';
        this.loadActiveLesson();
        this.renderAll();
      },
      onResetProgress: () => {
        if (window.confirm(t(this.lang, 'resetConfirm'))) {
          this.progressStore.resetAll();
          this.lang = this.progressStore.getLanguage();
          this.animationEngine.setLanguage(this.lang);
          this.renderAll();
        }
      }
    });
  }

  renderMainStage() {
    const lesson = this.activeLesson;
    if (!lesson) {
      const ch = this.activeChapter;
      const available = getAllLessons();
      this.stageEl.innerHTML = `
        <div class="upcoming-wrap">
          <div class="upcoming-box">
            <h2>Chapter ${ch.number}: ${ch.title[this.lang] || ch.title.en}</h2>
            <p class="upcoming-tag">${t(this.lang, 'upcomingNoticeTitle')}</p>
            <p>${t(this.lang, 'upcomingNoticeBody')}</p>
            <div class="quick-jump-list">
              ${available.map((l) => `
                <button type="button" class="paint-btn primary-btn" data-jump-ch="${l.chapterId}" data-jump-lesson="${l.id}">
                  Ch ${l.chapterId}: ${l.title[this.lang] || l.title.en}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      this.stageEl.querySelectorAll('[data-jump-lesson]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.activeChapterId = Number(btn.dataset.jumpCh);
          this.activeLessonId = btn.dataset.jumpLesson;
          this.progressStore.setLastVisited(this.activeChapterId, this.activeLessonId);
          this.learningMode = 'learn';
          this.loadActiveLesson();
          this.renderAll();
        });
      });
      return;
    }

    if (this.learningMode === 'learn') {
      this.learnView.mount(lesson, this.lang);
      this.animationEngine.resize();
    } else if (this.learningMode === 'practice') {
      renderPracticeView(this.stageEl, {
        lesson,
        lang: this.lang,
        progressStore: this.progressStore,
        onSolved: (lessonId, questionId) => {
          this.progressStore.markPracticeSolved(lessonId, questionId);
          this.renderTopbar();
          this.renderSidebar();
        }
      });
    } else if (this.learningMode === 'quiz') {
      renderQuizView(this.stageEl, {
        lesson,
        lang: this.lang,
        onQuizCompleted: (lessonId, score, total) => {
          this.progressStore.recordQuizScore(lessonId, score, total);
          this.renderTopbar();
          this.renderSidebar();
        }
      });
    }
  }

  renderAll() {
    this.renderTopbar();
    this.renderSidebar();
    this.renderMainStage();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MathQuestApp();
});
