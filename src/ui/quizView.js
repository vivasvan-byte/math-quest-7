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

export function renderQuizView(container, {
  lesson,
  lang,
  onQuizCompleted
}) {
  let session = new QuizSession(lesson.quiz);
  let lastResult = null;

  function renderResults() {
    const summary = session.getScoreSummary(lang);
    onQuizCompleted(lesson.id, summary.score, summary.total);

    container.innerHTML = `
      <div class="worksheet-wrap">
        <div class="quiz-summary-box">
          <h2>${t(lang, 'quizScoreTitle')}: ${loc(lesson.title, lang)}</h2>
          <div class="score-banner">
            ${stickmanBadgeSvg(summary.score >= 3)}
            <div class="score-big">${summary.score} / ${summary.total}</div>
            <div class="score-percent">${summary.percent}%</div>
          </div>
          <p class="score-msg">
            ${summary.score === summary.total
              ? t(lang, 'quizMsgPerfect')
              : summary.score >= 3
                ? t(lang, 'quizMsgGood')
                : t(lang, 'quizMsgKeepGoing')}
          </p>
          <button type="button" class="paint-btn primary-btn" id="btn-retake-quiz">${t(lang, 'btnRetakeQuiz')}</button>
        </div>

        <div class="review-list">
          ${summary.details.map((d) => {
            const qObj = lesson.quiz[d.index];
            const ansDisplay = d.userAnswer === null || d.userAnswer === ''
              ? t(lang, 'noneLabel')
              : qObj.type === 'mcq'
                ? loc(qObj.options[d.userAnswer], lang)
                : d.userAnswer;
            return `
              <div class="review-item ${d.correct ? 'correct-box' : 'wrong-box'}">
                <div class="review-q"><strong>Q${d.index + 1}.</strong> ${d.prompt}</div>
                <div class="review-ans">
                  ${t(lang, 'yourAnswerLabel')} <strong>${ansDisplay}</strong>
                  | ${t(lang, 'correctAnswerLabel')} <strong>${d.correctAnswerDisplay}</strong>
                </div>
                <div class="explanation-text"><strong>${t(lang, 'explanationPrefix')}</strong> ${d.explanation}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#btn-retake-quiz').addEventListener('click', () => {
      session = new QuizSession(lesson.quiz);
      lastResult = null;
      render();
    });
  }

  function render() {
    if (session.finished) {
      renderResults();
      return;
    }

    const q = session.currentQuestion;
    const idx = session.currentIndex;
    const total = session.questions.length;
    const currentAns = session.answers[idx];
    const isChecked = session.checked[idx];
    const hintVisible = session.hintsShown[idx];

    container.innerHTML = `
      <div class="worksheet-wrap">
        <div class="worksheet-header">
          <div>
            <h2>${t(lang, 'quizTitle')}: ${loc(lesson.title, lang)}</h2>
            <p class="muted">${t(lang, 'quizSubtitle')}</p>
          </div>
          <div class="q-dots">
            ${session.questions.map((_, i) => `
              <span class="q-dot ${i === idx ? 'current' : ''} ${session.checked[i] ? 'solved' : ''}">
                Q${i + 1}
              </span>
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
                      <input type="radio" name="quiz-opt" value="${oi}" ${Number(currentAns) === oi ? 'checked' : ''} ${isChecked ? 'disabled' : ''} />
                      <span>${loc(opt, lang)}</span>
                    </label>
                  `).join('')}
                </div>`
              : `<div class="numeric-input-row">
                  <input
                    type="number"
                    step="any"
                    id="quiz-num-input"
                    class="paint-input"
                    placeholder="${t(lang, 'typeAnswerPlaceholder')}"
                    value="${currentAns !== null && currentAns !== undefined ? currentAns : ''}"
                    ${isChecked ? 'disabled' : ''}
                  />
                  ${q.unit ? `<span class="unit-label">${q.unit}</span>` : ''}
                </div>`
            }
          </div>

          <div class="action-row">
            ${!isChecked ? `
              <button type="button" class="paint-btn primary-btn" id="btn-check-quiz">${t(lang, 'btnCheckAnswer')}</button>
              <button type="button" class="paint-btn" id="btn-hint-quiz">${t(lang, 'btnShowHint')}</button>
            ` : ''}
            <div class="spacer"></div>
            <button type="button" class="paint-btn" id="btn-prev-quiz" ${idx === 0 ? 'disabled' : ''}>${t(lang, 'btnPrevQuestion')}</button>
            <button type="button" class="paint-btn primary-btn" id="btn-next-quiz" ${!isChecked ? 'disabled' : ''}>
              ${idx === total - 1 ? t(lang, 'btnFinishQuiz') : t(lang, 'btnNextQuestion')}
            </button>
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

    container.querySelectorAll('input[name="quiz-opt"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        session.selectAnswer(Number(radio.value));
        lastResult = null;
        render();
      });
    });

    const numInput = container.querySelector('#quiz-num-input');
    if (numInput) {
      numInput.addEventListener('input', () => {
        session.selectAnswer(numInput.value);
      });
      numInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isChecked) checkCurrent();
      });
    }

    const checkCurrent = () => {
      lastResult = session.submitCurrent(lang);
      render();
    };

    const checkBtn = container.querySelector('#btn-check-quiz');
    if (checkBtn) checkBtn.addEventListener('click', checkCurrent);

    const hintBtn = container.querySelector('#btn-hint-quiz');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        session.revealHint();
        render();
      });
    }

    container.querySelector('#btn-prev-quiz').addEventListener('click', () => {
      session.prev();
      const summary = session.getScoreSummary(lang);
      lastResult = session.checked[session.currentIndex]
        ? {
            valid: true,
            correct: summary.details[session.currentIndex].correct,
            correctAnswerDisplay: summary.details[session.currentIndex].correctAnswerDisplay,
            explanation: loc(session.currentQuestion.explanation, lang)
          }
        : null;
      render();
    });

    container.querySelector('#btn-next-quiz').addEventListener('click', () => {
      session.next();
      lastResult = null;
      render();
    });
  }

  render();
}
