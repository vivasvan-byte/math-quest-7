import { t } from '../i18n/translations.js';

export function renderSidebar(container, {
  chapters,
  lessonsById,
  activeChapterId,
  activeLessonId,
  lang,
  progressStore,
  onSelectChapter,
  onSelectLesson,
  onResetProgress
}) {
  const chapterItemsHtml = chapters.map((ch) => {
    const isActiveCh = ch.id === activeChapterId;
    const hasLessons = ch.lessons && ch.lessons.length > 0;
    const chTitle = ch.title[lang] || ch.title.en;

    const lessonButtonsHtml = hasLessons
      ? ch.lessons.map((lid) => {
          const lesson = lessonsById[lid];
          if (!lesson) return '';
          const prog = progressStore.getLessonProgress(lid);
          const isSelected = lid === activeLessonId && isActiveCh;
          const badgeText = prog.bestQuizScore !== null
            ? `${prog.bestQuizScore}/${prog.bestQuizTotal}`
            : prog.learnDone
              ? '✓'
              : t(lang, 'phase1Badge');

          return `
            <button
              type="button"
              class="sidebar-lesson-btn ${isSelected ? 'active' : ''}"
              data-lesson-id="${lid}"
              data-chapter-id="${ch.id}"
            >
              <span class="lesson-name">${lesson.title[lang] || lesson.title.en}</span>
              <span class="lesson-badge ${prog.bestQuizScore !== null ? 'done' : 'ready'}">${badgeText}</span>
            </button>
          `;
        }).join('')
      : '';

    return `
      <div class="chapter-group ${hasLessons ? 'has-lessons' : 'planned'} ${isActiveCh ? 'active-chapter' : ''}">
        <button
          type="button"
          class="chapter-btn ${isActiveCh ? 'active' : ''}"
          data-chapter-id="${ch.id}"
        >
          <span class="chapter-num">Ch ${ch.number}</span>
          <span class="chapter-title">${chTitle}</span>
          ${!hasLessons ? `<span class="planned-tag">${t(lang, 'comingSoon')}</span>` : ''}
        </button>
        ${lessonButtonsHtml ? `<div class="chapter-lessons">${lessonButtonsHtml}</div>` : ''}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="sidebar-header">
      <h2>${t(lang, 'chaptersTitle')}</h2>
    </div>
    <div class="sidebar-list">
      ${chapterItemsHtml}
    </div>
    <div class="sidebar-footer">
      <button type="button" class="paint-btn small-btn" id="btn-reset-progress">
        ${t(lang, 'resetProgress')}
      </button>
    </div>
  `;

  container.querySelectorAll('.chapter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chId = Number(btn.dataset.chapterId);
      onSelectChapter(chId);
    });
  });

  container.querySelectorAll('.sidebar-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chId = Number(btn.dataset.chapterId);
      const lid = btn.dataset.lessonId;
      onSelectLesson(chId, lid);
    });
  });

  const resetBtn = container.querySelector('#btn-reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => onResetProgress());
  }
}
