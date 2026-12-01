import { t, loc } from '../i18n/translations.js';

const SVG_ICONS = {
  play: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><polygon points="3,2 13,8 3,14" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="2" width="4" height="12" fill="currentColor"/><rect x="9" y="2" width="4" height="12" fill="currentColor"/></svg>',
  replay: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2a6 6 0 1 0 5.6 8.1h-2.1A4 4 0 1 1 8 4c1.1 0 2.1.45 2.8 1.2L9 7h5V2l-1.8 1.8A6 6 0 0 0 8 2z" fill="currentColor"/></svg>',
  restart: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="2" y="2" width="2" height="12" fill="currentColor"/><polygon points="14,2 6,8 14,14" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><polygon points="11,2 4,8 11,14" fill="currentColor"/><rect x="2" y="2" width="2" height="12" fill="currentColor"/></svg>',
  next: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><polygon points="5,2 12,8 5,14" fill="currentColor"/><rect x="12" y="2" width="2" height="12" fill="currentColor"/></svg>'
};

export function createLearnView(container, {
  animationEngine,
  onLearnCompleted
}) {
  let currentLesson = null;
  let currentLang = 'en';
  let showFormulas = false;

  function renderMathToolboxStrip() {
    const tb = animationEngine.toolbox;
    const drawTools = [
      { id: 'interact', label: t(currentLang, 'toolInteract') },
      { id: 'pencil', label: t(currentLang, 'toolPencil') },
      { id: 'eraser', label: t(currentLang, 'toolEraser') },
      { id: 'ruler', label: t(currentLang, 'toolRuler') },
      { id: 'tape', label: t(currentLang, 'toolTape') },
      { id: 'compass', label: t(currentLang, 'toolCompass') },
      { id: 'protractor', label: t(currentLang, 'toolProtractor') },
      { id: 'shapes', label: t(currentLang, 'toolShapes') }
    ];

    return `
      <div class="toolbox-row">
        <span class="exp-label">${t(currentLang, 'toolboxLabel')}:</span>
        ${drawTools.map((tool) => `
          <button type="button" class="paint-btn small-btn ${tb.activeTool === tool.id ? 'active' : ''}" data-tool="${tool.id}">
            ${tool.label}
          </button>
        `).join('')}
        <button type="button" class="paint-btn small-btn ${tb.showCoordinateGrid ? 'active' : ''}" id="tb-toggle-grid">
          ${t(currentLang, 'toolGrid')}
        </button>
        <button type="button" class="paint-btn small-btn ${tb.showNumberLine ? 'active' : ''}" id="tb-toggle-nl">
          ${t(currentLang, 'toolNumberLine')}
        </button>
        <button type="button" class="paint-btn small-btn ${tb.showFractionDemo ? 'active' : ''}" id="tb-toggle-frac">
          ${t(currentLang, 'toolFractions')}
        </button>
        <button type="button" class="paint-btn small-btn" id="tb-clear-ink">
          ${t(currentLang, 'toolClear')}
        </button>
      </div>
    `;
  }

  function bindMathToolboxStrip() {
    const tb = animationEngine.toolbox;
    container.querySelectorAll('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tb.activeTool = btn.dataset.tool;
        if (tb.activeTool === 'ruler') tb.showRulerOverlay = true;
        if (tb.activeTool === 'protractor') tb.showProtractorOverlay = true;
        syncUI();
      });
    });

    const toggle = (id, prop) => {
      const el = container.querySelector(id);
      if (el) {
        el.addEventListener('click', () => {
          tb[prop] = !tb[prop];
          syncUI();
        });
      }
    };
    toggle('#tb-toggle-grid', 'showCoordinateGrid');
    toggle('#tb-toggle-nl', 'showNumberLine');
    toggle('#tb-toggle-frac', 'showFractionDemo');

    const clr = container.querySelector('#tb-clear-ink');
    if (clr) {
      clr.addEventListener('click', () => {
        tb.clearDrawings();
        tb.showRulerOverlay = false;
        tb.showProtractorOverlay = false;
        syncUI();
      });
    }
  }

  function renderInteractiveToolbar() {
    if (!currentLesson || !animationEngine.interactiveState) return '';
    const st = animationEngine.interactiveState;
    const hint = loc(currentLesson.interactive.instructions, currentLang);
    const toolboxHtml = renderMathToolboxStrip();

    if (currentLesson.id === 'perimeter-area') {
      return `
        <div class="exp-controls">
          ${toolboxHtml}
          <div class="exp-row">
            <label>Length (l): <strong>${st.length} m</strong>
              <input type="range" id="pa-len" min="2" max="10" value="${st.length}" />
            </label>
            <label>Width (w): <strong>${st.width} m</strong>
              <input type="range" id="pa-wid" min="2" max="6" value="${st.width}" />
            </label>
            <button type="button" class="paint-btn small-btn" id="pa-fill-all">Fill All</button>
            <button type="button" class="paint-btn small-btn" id="pa-clear">Clear Tiles</button>
            <button type="button" class="paint-btn small-btn ${st.showPerimeter ? 'active' : ''}" id="pa-toggle-perim">Perimeter</button>
            <span class="exp-hint">${hint}</span>
          </div>
        </div>
      `;
    }

    if (currentLesson.id === 'linear-equations') {
      const presets = currentLesson.interactive.presets || [];
      return `
        <div class="exp-controls">
          ${toolboxHtml}
          <div class="exp-row">
            ${presets.map((p) => `
              <button type="button" class="paint-btn small-btn ${st.presetId === p.id ? 'active' : ''}" data-eq-preset="${p.id}">${p.label}</button>
            `).join('')}
            <span class="exp-sep">|</span>
            <span>Left:</span>
            <button type="button" class="paint-btn small-btn" id="le-left-minus">-1</button>
            <button type="button" class="paint-btn small-btn" id="le-left-plus">+1</button>
            <span>Right:</span>
            <button type="button" class="paint-btn small-btn" id="le-right-minus">-1</button>
            <button type="button" class="paint-btn small-btn" id="le-right-plus">+1</button>
            <button type="button" class="paint-btn small-btn" id="le-reset">Reset</button>
          </div>
        </div>
      `;
    }

    if (currentLesson.id === 'lines-angles') {
      const presets = [30, 45, 60, 90, 120, 135, 180];
      return `
        <div class="exp-controls">
          ${toolboxHtml}
          <div class="exp-row">
            <label>Angle: <strong>${Math.round(st.angleDeg)}°</strong>
              <input type="range" id="la-angle" min="0" max="180" step="${st.snap5 ? 5 : 1}" value="${Math.round(st.angleDeg)}" />
            </label>
            ${presets.map((deg) => `
              <button type="button" class="paint-btn small-btn ${Math.round(st.angleDeg) === deg ? 'active' : ''}" data-angle-preset="${deg}">${deg}°</button>
            `).join('')}
            <label class="checkbox-label">
              <input type="checkbox" id="la-snap5" ${st.snap5 ? 'checked' : ''} /> Snap 5°
            </label>
          </div>
        </div>
      `;
    }

    const genericControls = currentLesson.interactive.controls || [];
    if (genericControls.length > 0) {
      return `
        <div class="exp-controls">
          ${toolboxHtml}
          <div class="exp-row">
            ${genericControls.map((ctrl, idx) => {
              if (ctrl.type === 'range') {
                return `
                  <label>${loc(ctrl.label, currentLang)}: <strong data-ctrl-val="${idx}">${st[ctrl.key]}</strong>
                    <input type="range" data-ctrl-range="${idx}" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${st[ctrl.key]}" />
                  </label>
                `;
              }
              if (ctrl.type === 'buttons') {
                return `
                  <span class="exp-label">${loc(ctrl.label, currentLang)}:</span>
                  ${ctrl.options.map((opt) => `
                    <button type="button" class="paint-btn small-btn ${String(st[ctrl.key]) === String(opt.value) ? 'active' : ''}" data-ctrl-btn="${idx}" data-ctrl-val-raw="${opt.value}">
                      ${opt.label}
                    </button>
                  `).join('')}
                `;
              }
              return '';
            }).join('')}
            <span class="exp-hint">${hint}</span>
          </div>
        </div>
      `;
    }

    return `<div class="exp-controls">${toolboxHtml}</div>`;
  }

  function bindInteractiveToolbar() {
    bindMathToolboxStrip();
    if (!currentLesson || !animationEngine.interactiveState) return;
    const st = animationEngine.interactiveState;

    if (currentLesson.id === 'perimeter-area') {
      const lenInput = container.querySelector('#pa-len');
      const widInput = container.querySelector('#pa-wid');
      const fillBtn = container.querySelector('#pa-fill-all');
      const clearBtn = container.querySelector('#pa-clear');
      const perimBtn = container.querySelector('#pa-toggle-perim');

      const refill = (l, w) => {
        const s = new Set();
        for (let r = 0; r < w; r++) {
          for (let c = 0; c < l; c++) s.add(`${r},${c}`);
        }
        return s;
      };

      if (lenInput) {
        lenInput.addEventListener('input', () => {
          st.length = Number(lenInput.value);
          st.selectedCells = refill(st.length, st.width);
          syncUI();
        });
      }
      if (widInput) {
        widInput.addEventListener('input', () => {
          st.width = Number(widInput.value);
          st.selectedCells = refill(st.length, st.width);
          syncUI();
        });
      }
      if (fillBtn) {
        fillBtn.addEventListener('click', () => {
          st.selectedCells = refill(st.length, st.width);
          syncUI();
        });
      }
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          st.selectedCells = new Set();
          syncUI();
        });
      }
      if (perimBtn) {
        perimBtn.addEventListener('click', () => {
          st.showPerimeter = !st.showPerimeter;
          syncUI();
        });
      }
    }

    if (currentLesson.id === 'linear-equations') {
      container.querySelectorAll('[data-eq-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const preset = currentLesson.interactive.presets.find((p) => p.id === btn.dataset.eqPreset);
          if (preset) {
            st.presetId = preset.id;
            st.xValue = preset.xValue;
            st.leftXCount = preset.leftXCount;
            st.leftUnits = preset.leftUnits;
            st.rightUnits = preset.rightUnits;
            syncUI();
          }
        });
      });

      const bindMod = (id, fn) => {
        const el = container.querySelector(id);
        if (el) el.addEventListener('click', () => { fn(); syncUI(); });
      };
      bindMod('#le-left-minus', () => { if (st.leftUnits > -8) st.leftUnits -= 1; });
      bindMod('#le-left-plus', () => { if (st.leftUnits < 10) st.leftUnits += 1; });
      bindMod('#le-right-minus', () => { if (st.rightUnits > -8) st.rightUnits -= 1; });
      bindMod('#le-right-plus', () => { if (st.rightUnits < 12) st.rightUnits += 1; });
      bindMod('#le-reset', () => {
        const preset = currentLesson.interactive.presets.find((p) => p.id === st.presetId) || currentLesson.interactive.presets[0];
        st.xValue = preset.xValue;
        st.leftXCount = preset.leftXCount;
        st.leftUnits = preset.leftUnits;
        st.rightUnits = preset.rightUnits;
      });
    }

    if (currentLesson.id === 'lines-angles') {
      const range = container.querySelector('#la-angle');
      if (range) {
        range.addEventListener('input', () => {
          st.angleDeg = Number(range.value);
          syncUI();
        });
      }
      container.querySelectorAll('[data-angle-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          st.angleDeg = Number(btn.dataset.anglePreset);
          syncUI();
        });
      });
      const snapCheck = container.querySelector('#la-snap5');
      if (snapCheck) {
        snapCheck.addEventListener('change', () => {
          st.snap5 = snapCheck.checked;
          syncUI();
        });
      }
    }

    const genericControls = currentLesson.interactive.controls || [];
    genericControls.forEach((ctrl, idx) => {
      if (ctrl.type === 'range') {
        const inp = container.querySelector(`[data-ctrl-range="${idx}"]`);
        const valEl = container.querySelector(`[data-ctrl-val="${idx}"]`);
        if (inp) {
          inp.addEventListener('input', () => {
            st[ctrl.key] = Number(inp.value);
            if (valEl) valEl.textContent = String(st[ctrl.key]);
          });
        }
      } else if (ctrl.type === 'buttons') {
        container.querySelectorAll(`[data-ctrl-btn="${idx}"]`).forEach((btn) => {
          btn.addEventListener('click', () => {
            const raw = btn.dataset.ctrlValRaw;
            const num = Number(raw);
            st[ctrl.key] = !Number.isNaN(num) && raw.trim() !== '' ? num : raw;
            syncUI();
          });
        });
      }
    });
  }

  function buildShell() {
    if (!currentLesson) return;

    const tlState = animationEngine.timeline.getState();

    container.innerHTML = `
      <div class="learn-layout">
        <div class="learn-top-strip">
          <div class="learn-subtabs">
            <button type="button" class="paint-btn ${tlState.mode === 'scenes' ? 'active' : ''}" id="btn-tab-scenes">
              ${t(currentLang, 'tabScenes')}
            </button>
            <button type="button" class="paint-btn ${tlState.mode === 'interactive' ? 'active' : ''}" id="btn-tab-interactive">
              ${t(currentLang, 'tabExperiment')}
            </button>
          </div>
          <div class="learn-top-right">
            <div class="scene-pills" id="scene-pills"></div>
            <button type="button" class="paint-btn small-btn ${showFormulas ? 'active' : ''}" id="btn-toggle-formulas">
              ${t(currentLang, 'toggleFormulas')}
            </button>
          </div>
        </div>

        <div class="learn-main-grid">
          <div class="canvas-frame" id="canvas-frame">
            <canvas id="lesson-canvas"></canvas>
          </div>

          <aside class="formula-panel ${showFormulas ? '' : 'hidden'}" id="formula-panel">
            <h3>${t(currentLang, 'formulaTitle')}</h3>
            <div class="formula-highlight">
              ${currentLesson.keyFormulas.map((f) => `<div class="formula-big">${f}</div>`).join('')}
            </div>
            <div class="formula-steps" id="formula-steps">
              ${currentLesson.formulaSteps.map((s, idx) => `
                <div class="formula-step" data-step-idx="${idx}">
                  <div class="step-label">${loc(s.label, currentLang)}</div>
                  <div class="step-math">${s.math}</div>
                </div>
              `).join('')}
            </div>
          </aside>
        </div>

        <div class="learn-bottom-bar" id="learn-bottom-bar"></div>
      </div>
    `;

    const newCanvas = container.querySelector('#lesson-canvas');
    const oldCanvas = animationEngine.canvas;
    if (oldCanvas && newCanvas && oldCanvas !== newCanvas) {
      newCanvas.replaceWith(oldCanvas);
      animationEngine.resize();
    }

    container.querySelector('#btn-tab-scenes').addEventListener('click', () => {
      animationEngine.timeline.setMode('scenes');
      syncUI();
    });
    container.querySelector('#btn-tab-interactive').addEventListener('click', () => {
      animationEngine.timeline.setMode('interactive');
      syncUI();
    });
    container.querySelector('#btn-toggle-formulas').addEventListener('click', () => {
      showFormulas = !showFormulas;
      const panel = container.querySelector('#formula-panel');
      const btn = container.querySelector('#btn-toggle-formulas');
      if (panel) panel.classList.toggle('hidden', !showFormulas);
      if (btn) btn.classList.toggle('active', showFormulas);
      animationEngine.resize();
    });

    syncUI();
  }

  function syncUI() {
    if (!currentLesson) return;
    const st = animationEngine.timeline.getState();

    const btnScenes = container.querySelector('#btn-tab-scenes');
    const btnExp = container.querySelector('#btn-tab-interactive');
    if (btnScenes) btnScenes.classList.toggle('active', st.mode === 'scenes');
    if (btnExp) btnExp.classList.toggle('active', st.mode === 'interactive');

    const pillsEl = container.querySelector('#scene-pills');
    if (pillsEl) {
      if (st.mode === 'scenes') {
        pillsEl.innerHTML = currentLesson.scenes.map((sc, idx) => `
          <button
            type="button"
            class="scene-pill ${idx === st.currentSceneIndex ? 'active' : ''}"
            data-scene-idx="${idx}"
            title="${loc(sc.title, currentLang)}"
          >${idx + 1}</button>
        `).join('');
        pillsEl.querySelectorAll('.scene-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            animationEngine.timeline.goToScene(Number(btn.dataset.sceneIdx));
          });
        });
      } else {
        pillsEl.innerHTML = `<span class="exp-badge">${t(currentLang, 'tabExperiment')}</span>`;
      }
    }

    container.querySelectorAll('.formula-step').forEach((el) => {
      const idx = Number(el.dataset.stepIdx);
      el.classList.toggle('active-step', st.mode === 'scenes' && idx === st.currentSceneIndex);
      el.classList.toggle('revealed-step', st.mode === 'interactive' || idx <= st.currentSceneIndex);
    });

    if (
      st.mode === 'scenes' &&
      st.currentSceneIndex === st.totalScenes - 1 &&
      !st.isPlaying &&
      st.progress >= 0.99
    ) {
      onLearnCompleted(currentLesson.id);
    }

    const bottomBar = container.querySelector('#learn-bottom-bar');
    if (!bottomBar) return;

    if (st.mode === 'interactive') {
      bottomBar.innerHTML = renderInteractiveToolbar();
      bindInteractiveToolbar();
      return;
    }

    const localizedTitle = loc(st.sceneTitle, currentLang);

    bottomBar.innerHTML = `
      <div class="playback-bar">
        <div class="playback-buttons">
          <button type="button" class="paint-btn small-btn" id="pb-restart" title="${t(currentLang, 'btnRestart')}">
            ${SVG_ICONS.restart}
          </button>
          <button type="button" class="paint-btn small-btn" id="pb-prev" ${st.currentSceneIndex === 0 ? 'disabled' : ''}>
            ${SVG_ICONS.prev} <span>${t(currentLang, 'btnPrev')}</span>
          </button>
          <button type="button" class="paint-btn primary-btn" id="pb-play-pause">
            ${st.isPlaying ? SVG_ICONS.pause : SVG_ICONS.play}
            <span>${st.isPlaying ? t(currentLang, 'btnPause') : t(currentLang, 'btnPlay')}</span>
          </button>
          <button type="button" class="paint-btn small-btn" id="pb-replay" title="${t(currentLang, 'btnReplay')}">
            ${SVG_ICONS.replay} <span>${t(currentLang, 'btnReplay')}</span>
          </button>
          <button type="button" class="paint-btn small-btn" id="pb-next" ${st.currentSceneIndex >= st.totalScenes - 1 ? 'disabled' : ''}>
            <span>${t(currentLang, 'btnNext')}</span> ${SVG_ICONS.next}
          </button>
        </div>

        <div class="playback-status">
          <div class="scene-caption">
            <strong>${t(currentLang, 'sceneLabel')} ${st.currentSceneIndex + 1} ${t(currentLang, 'ofLabel')} ${st.totalScenes}:</strong>
            <span>${localizedTitle}</span>
          </div>
          <div class="progress-track clickable-track" id="pb-progress-track" title="Click to scrub timeline">
            <div class="progress-fill" id="pb-progress-fill" style="width: ${Math.round(st.overallProgress * 100)}%"></div>
          </div>
        </div>

        <div class="playback-options">
          <button type="button" class="paint-btn small-btn ${st.autoAdvance ? 'active' : ''}" id="pb-auto-toggle" title="${t(currentLang, 'playbackModeLabel')}">
            ${st.autoAdvance ? t(currentLang, 'autoPlayMode') : t(currentLang, 'manualStepMode')}
          </button>
          <div class="speed-control">
            <label for="pb-speed">${t(currentLang, 'speedLabel')}:</label>
            <select id="pb-speed" class="paint-select">
              ${[0.5, 1, 1.5, 2].map((sp) => `
                <option value="${sp}" ${st.speed === sp ? 'selected' : ''}>${sp}x</option>
              `).join('')}
            </select>
          </div>
        </div>
      </div>
    `;

    bottomBar.querySelector('#pb-restart').addEventListener('click', () => animationEngine.timeline.restartLesson());
    bottomBar.querySelector('#pb-prev').addEventListener('click', () => animationEngine.timeline.prevScene());
    bottomBar.querySelector('#pb-play-pause').addEventListener('click', () => animationEngine.timeline.togglePlay());
    bottomBar.querySelector('#pb-replay').addEventListener('click', () => animationEngine.timeline.replay());
    bottomBar.querySelector('#pb-next').addEventListener('click', () => animationEngine.timeline.nextScene());
    bottomBar.querySelector('#pb-auto-toggle').addEventListener('click', () => {
      animationEngine.timeline.setAutoAdvance(!st.autoAdvance);
    });
    bottomBar.querySelector('#pb-speed').addEventListener('change', (e) => {
      animationEngine.timeline.setSpeed(Number(e.target.value));
    });
    bottomBar.querySelector('#pb-progress-track').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      animationEngine.timeline.seekOverall(ratio);
    });
  }

  function updateProgressOnly(st) {
    const fill = container.querySelector('#pb-progress-fill');
    if (fill && st.mode === 'scenes') {
      fill.style.width = `${Math.round(st.overallProgress * 100)}%`;
    }
  }

  return {
    mount(lesson, lang) {
      currentLesson = lesson;
      currentLang = lang;
      buildShell();
    },
    onTimelineStateChange(st) {
      const btn = container.querySelector('#pb-play-pause');
      const needsFullSync =
        st.mode === 'interactive' ||
        !btn ||
        btn.dataset.playing !== String(st.isPlaying) ||
        btn.dataset.sceneIdx !== String(st.currentSceneIndex) ||
        btn.dataset.speed !== String(st.speed) ||
        btn.dataset.auto !== String(st.autoAdvance);

      if (needsFullSync) {
        syncUI();
        const updatedBtn = container.querySelector('#pb-play-pause');
        if (updatedBtn) {
          updatedBtn.dataset.playing = String(st.isPlaying);
          updatedBtn.dataset.sceneIdx = String(st.currentSceneIndex);
          updatedBtn.dataset.speed = String(st.speed);
          updatedBtn.dataset.auto = String(st.autoAdvance);
        }
      } else {
        updateProgressOnly(st);
      }
    }
  };
}
