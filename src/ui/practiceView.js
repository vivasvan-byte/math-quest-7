import { QuizSession } from '../engine/quizEngine.js';
import { t, loc } from '../i18n/translations.js';

function stickmanBadgeSvg(happy) {
  if (happy) {
    return `<svg viewBox="0 0 46 52" width="38" height="44" class="mini-stickman" aria-hidden="true">
      <circle cx="23" cy="11" r="7" fill="#fff" stroke="#111" stroke-width="2.2"/>
      <circle cx="20.5" cy="9.5" r="1" fill="#111"/><circle cx="25.5" cy="9.5" r="1" fill="#111"/>
      <path d="M20 13 Q23 16 26 13" fill="none" stroke="#111" stroke-width="1.6"/>
      <line x1="23" y1="18" x2="23" y2="35" stroke="#111" stroke-width="2.2"/>
      <line x1="23" y1="23" x2="10" y2="11" stroke="#111" stroke-width="2.2"/>
      <line x1="23" y1="23" x2="36" y2="11" stroke="#111" stroke-width="2.2"/>
      <line x1="23" y1="35" x2="15" y2="49" stroke="#111" stroke-width="2.2"/>
      <line x1="23" y1="35" x2="31" y2="49" stroke="#111" stroke-width="2.2"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 46 52" width="38" height="44" class="mini-stickman" aria-hidden="true">
    <circle cx="23" cy="11" r="7" fill="#fff" stroke="#111" stroke-width="2.2"/>
    <circle cx="20.5" cy="9.5" r="1" fill="#111"/><circle cx="25.5" cy="9.5" r="1" fill="#111"/>
    <line x1="20" y1="14" x2="26" y2="13.5" stroke="#111" stroke-width="1.6"/>
    <line x1="23" y1="18" x2="23" y2="35" stroke="#111" stroke-width="2.2"/>
    <line x1="23" y1="23" x2="13" y2="30" stroke="#111" stroke-width="2.2"/>
    <line x1="23" y1="23" x2="32" y2="16" stroke="#111" stroke-width="2.2"/>
    <line x1="23" y1="35" x2="17" y2="49" stroke="#111" stroke-width="2.2"/>
    <line x1="23" y1="35" x2="29" y2="49" stroke="#111" stroke-width="2.2"/>
  </svg>`;
}

export function renderPracticeView(container, {
  lesson,
  lang,
  progressStore,
  onSolved
}) {
  const session = new QuizSession(lesson.practice);
  let lastResult = null;

  function render() {
    const q = session.currentQuestion;
    if (!q) return;
    const idx = session.currentIndex;
    const total = session.questions.length;
    const currentAns = session.answers[idx];
    const hintVisible = session.hintsShown[idx];
    const prog = progressStore.getLessonProgress(lesson.id);
    const solvedSet = new Set(prog.practiceSolvedIds || []);

    container.innerHTML = `
      <div class="worksheet-wrap">
        <div class="worksheet-header">
          <div>
            <h2>${t(lang, 'practiceTitle')}: ${loc(lesson.title, lang)}</h2>
            <p class="muted">${t(lang, 'practiceSubtitle')}</p>
          </div>
          <div class="q-dots">
            ${session.questions.map((item, i) => `
              <button type="button" class="q-dot ${i === idx ? 'current' : ''} ${solvedSet.has(item.id) ? 'solved' : ''}" data-jump="${i}">
                P${i + 1}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="question-box">
          <div class="question-meta">${t(lang, 'questionLabel')} ${idx + 1} ${t(lang, 'ofLabel')} ${total}</div>
          ${q.svgDiagram ? `<div class="diagram-box">${q.svgDiagram}</div>` : ''}
          <div class="question-prompt">${loc(q.prompt, lang)}</div>

          <div class="answer-area">
            ${q.type === 'mcq'
              ? `<div class="options-grid">
                  ${q.options.map((opt, oi) => `
                    <label class="option-row ${Number(currentAns) === oi ? 'selected' : ''}">
                      <input type="radio" name="practice-opt" value="${oi}" ${Number(currentAns) === oi ? 'checked' : ''} />
                      <span>${loc(opt, lang)}</span>
                    </label>
                  `).join('')}
                </div>`
              : `<div class="numeric-input-row">
                  <input
                    type="number"
                    step="any"
                    id="practice-num-input"
                    class="paint-input"
                    placeholder="${t(lang, 'typeAnswerPlaceholder')}"
                    value="${currentAns !== null && currentAns !== undefined ? currentAns : ''}"
                  />
                  ${q.unit ? `<span class="unit-label">${q.unit}</span>` : ''}
                </div>`
            }
          </div>

          <div class="action-row">
            <button type="button" class="paint-btn primary-btn" id="btn-check-practice">${t(lang, 'btnCheckAnswer')}</button>
            <button type="button" class="paint-btn" id="btn-hint-practice">${t(lang, 'btnShowHint')}</button>
            <div class="spacer"></div>
            <button type="button" class="paint-btn" id="btn-prev-practice" ${idx === 0 ? 'disabled' : ''}>${t(lang, 'btnPrevQuestion')}</button>
            <button type="button" class="paint-btn" id="btn-next-practice" ${idx >= total - 1 ? 'disabled' : ''}>${t(lang, 'btnNextQuestion')}</button>
          </div>

          ${hintVisible ? `
            <div class="feedback-box hint-box">
              <strong>${t(lang, 'hintPrefix')}</strong> ${loc(q.hint, lang)}
            </div>
          ` : ''}

          ${lastResult ? `
            <div class="feedback-box feedback-flex ${lastResult.valid ? (lastResult.correct ? 'correct-box' : 'wrong-box') : 'hint-box'}">
              ${lastResult.valid ? stickmanBadgeSvg(lastResult.correct) : ''}
              <div>
                ${!lastResult.valid
                  ? `<strong>${t(lang, 'selectAnswerMsg')}</strong>`
                  : `
                    <div><strong>${lastResult.correct ? t(lang, 'correctLabel') : t(lang, 'incorrectLabel')}</strong>
                    ${!lastResult.correct ? ` ${t(lang, 'correctAnswerLabel')} <strong>${lastResult.correctAnswerDisplay}</strong>.` : ''}</div>
                    <div class="explanation-text"><strong>${t(lang, 'explanationPrefix')}</strong> ${lastResult.explanation}</div>
                  `
                }
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    container.querySelectorAll('input[name="practice-opt"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        session.selectAnswer(Number(radio.value));
        lastResult = null;
        render();
      });
    });

    const numInput = container.querySelector('#practice-num-input');
    if (numInput) {
      numInput.addEventListener('input', () => {
        session.selectAnswer(numInput.value);
      });
      numInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkCurrent();
      });
    }

    container.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.currentIndex = Number(btn.dataset.jump);
        lastResult = null;
        render();
      });
    });

    const checkCurrent = () => {
      lastResult = session.submitCurrent(lang);
      if (lastResult.valid && lastResult.correct) {
        onSolved(lesson.id, q.id);
      }
      render();
    };

    container.querySelector('#btn-check-practice').addEventListener('click', checkCurrent);
    container.querySelector('#btn-hint-practice').addEventListener('click', () => {
      session.revealHint();
      render();
    });
    container.querySelector('#btn-prev-practice').addEventListener('click', () => {
      session.prev();
      lastResult = null;
      render();
    });
    container.querySelector('#btn-next-practice').addEventListener('click', () => {
      session.next();
      lastResult = null;
      render();
    });
  }

  render();
}
