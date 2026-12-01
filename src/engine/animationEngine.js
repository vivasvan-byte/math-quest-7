import { drawPaperGrid } from './mathObjects.js';
import { MathToolboxState } from './mathTools.js';

/**
 * Pure timeline state machine (works both in browser and Node tests).
 * Supports automatic playback, manual step-by-step mode, scrubbing, and restart.
 */
export class TimelineController {
  constructor(scenes = [], onChange = null) {
    this.scenes = scenes;
    this.currentSceneIndex = 0;
    this.sceneElapsed = 0; // seconds
    this.isPlaying = false;
    this.speed = 1;
    this.autoAdvance = true; // true = automatic lesson playback, false = manual step-by-step
    this.mode = 'scenes'; // 'scenes' | 'interactive'
    this.onChange = onChange;
  }

  setScenes(scenes = []) {
    this.scenes = scenes;
    this.currentSceneIndex = 0;
    this.sceneElapsed = 0;
    this.isPlaying = scenes.length > 0;
    this.mode = 'scenes';
    this.notify();
  }

  get currentScene() {
    return this.scenes[this.currentSceneIndex] || null;
  }

  get progress() {
    const scene = this.currentScene;
    if (!scene || !scene.duration) return 1;
    return Math.min(1, Math.max(0, this.sceneElapsed / scene.duration));
  }

  get totalDuration() {
    return this.scenes.reduce((sum, sc) => sum + (sc.duration || 0), 0);
  }

  get overallProgress() {
    const total = this.totalDuration;
    if (total <= 0) return 0;
    let done = 0;
    for (let i = 0; i < this.currentSceneIndex; i++) {
      done += this.scenes[i].duration || 0;
    }
    done += this.sceneElapsed;
    return Math.min(1, Math.max(0, done / total));
  }

  play() {
    if (this.mode !== 'scenes') {
      this.mode = 'scenes';
    }
    if (this.scenes.length === 0) return;
    const scene = this.currentScene;
    if (scene && this.sceneElapsed >= scene.duration) {
      if (this.currentSceneIndex < this.scenes.length - 1) {
        this.currentSceneIndex += 1;
        this.sceneElapsed = 0;
      } else {
        this.currentSceneIndex = 0;
        this.sceneElapsed = 0;
      }
    }
    this.isPlaying = true;
    this.notify();
  }

  pause() {
    this.isPlaying = false;
    this.notify();
  }

  togglePlay() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  replay() {
    this.mode = 'scenes';
    this.sceneElapsed = 0;
    this.isPlaying = true;
    this.notify();
  }

  restartLesson() {
    this.mode = 'scenes';
    this.currentSceneIndex = 0;
    this.sceneElapsed = 0;
    this.isPlaying = this.scenes.length > 0;
    this.notify();
  }

  replayAll() {
    this.restartLesson();
  }

  nextScene() {
    if (this.scenes.length === 0) return false;
    this.mode = 'scenes';
    if (this.currentSceneIndex < this.scenes.length - 1) {
      this.currentSceneIndex += 1;
      this.sceneElapsed = 0;
      this.isPlaying = true;
      this.notify();
      return true;
    }
    return false;
  }

  prevScene() {
    if (this.scenes.length === 0) return false;
    this.mode = 'scenes';
    if (this.currentSceneIndex > 0) {
      this.currentSceneIndex -= 1;
      this.sceneElapsed = 0;
      this.isPlaying = true;
      this.notify();
      return true;
    }
    this.sceneElapsed = 0;
    this.notify();
    return false;
  }

  goToScene(index) {
    if (index < 0 || index >= this.scenes.length) return;
    this.mode = 'scenes';
    this.currentSceneIndex = index;
    this.sceneElapsed = 0;
    this.isPlaying = true;
    this.notify();
  }

  seekOverall(ratio) {
    const total = this.totalDuration;
    if (total <= 0 || this.scenes.length === 0) return;
    const clamped = Math.min(1, Math.max(0, ratio));
    let targetTime = clamped * total;
    this.mode = 'scenes';
    for (let i = 0; i < this.scenes.length; i++) {
      const dur = this.scenes[i].duration || 0;
      if (targetTime <= dur || i === this.scenes.length - 1) {
        this.currentSceneIndex = i;
        this.sceneElapsed = Math.min(dur, targetTime);
        this.notify();
        return;
      }
      targetTime -= dur;
    }
  }

  setSpeed(speed) {
    const numeric = Number(speed);
    if ([0.5, 1, 1.5, 2].includes(numeric)) {
      this.speed = numeric;
      this.notify();
    }
  }

  setAutoAdvance(enabled) {
    this.autoAdvance = Boolean(enabled);
    this.notify();
  }

  setMode(mode) {
    if (mode !== 'scenes' && mode !== 'interactive') return;
    this.mode = mode;
    if (mode === 'interactive') {
      this.isPlaying = false;
    }
    this.notify();
  }

  step(deltaSeconds) {
    if (!this.isPlaying || this.mode !== 'scenes' || !this.currentScene) return;
    const dt = Math.max(0, deltaSeconds) * this.speed;
    this.sceneElapsed += dt;

    if (this.sceneElapsed >= this.currentScene.duration) {
      if (this.autoAdvance && this.currentSceneIndex < this.scenes.length - 1) {
        this.currentSceneIndex += 1;
        this.sceneElapsed = 0;
        this.notify();
      } else {
        this.sceneElapsed = this.currentScene.duration;
        this.isPlaying = false;
        this.notify();
      }
    }
  }

  getState() {
    return {
      currentSceneIndex: this.currentSceneIndex,
      totalScenes: this.scenes.length,
      sceneElapsed: this.sceneElapsed,
      progress: this.progress,
      overallProgress: this.overallProgress,
      isPlaying: this.isPlaying,
      speed: this.speed,
      autoAdvance: this.autoAdvance,
      mode: this.mode,
      sceneTitle: this.currentScene ? this.currentScene.title : ''
    };
  }

  notify() {
    if (typeof this.onChange === 'function') {
      this.onChange(this.getState());
    }
  }
}

/**
 * Browser Canvas Stage binding TimelineController + Lesson Interactive Mode + MathToolbox.
 */
export class AnimationEngine {
  constructor(canvas, onStateChange = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.timeline = new TimelineController([], onStateChange);
    this.toolbox = new MathToolboxState();
    this.lesson = null;
    this.interactiveState = null;
    this.lang = 'en';
    this.width = 860;
    this.height = 480;
    this.rafId = null;
    this.lastTimestamp = null;
    this.clockTime = 0;
    this.isDragging = false;
    this.destroyed = false;

    this._onResize = () => this.resize();
    this._onPointerDown = (e) => this.handlePointer('down', e);
    this._onPointerMove = (e) => this.handlePointer('move', e);
    this._onPointerUp = (e) => this.handlePointer('up', e);

    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);

    this.resize();
    this.startLoop();
  }

  setLanguage(lang) {
    this.lang = lang === 'ne' ? 'ne' : 'en';
  }

  resize() {
    const rect = this.canvas.parentElement
      ? this.canvas.parentElement.getBoundingClientRect()
      : { width: 860, height: 480 };
    const dpr = window.devicePixelRatio || 1;
    this.width = Math.max(460, Math.floor(rect.width));
    this.height = Math.max(340, Math.floor(rect.height));

    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  loadLesson(lesson) {
    this.lesson = lesson;
    this.toolbox.clearDrawings();
    this.toolbox.activeTool = 'interact';
    this.toolbox.showRulerOverlay = false;
    this.toolbox.showProtractorOverlay = false;
    this.toolbox.showNumberLine = false;
    this.toolbox.showCoordinateGrid = false;
    this.toolbox.showFractionDemo = false;

    this.interactiveState = lesson && lesson.interactive
      ? lesson.interactive.createInitialState()
      : null;
    this.timeline.setScenes(lesson ? lesson.scenes : []);
  }

  resetInteractiveState() {
    if (this.lesson && this.lesson.interactive) {
      this.interactiveState = this.lesson.interactive.createInitialState();
    }
    this.toolbox.clearDrawings();
  }

  getCanvasCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  handlePointer(type, event) {
    if (this.timeline.mode !== 'interactive' || !this.lesson || !this.lesson.interactive) {
      return;
    }
    const pos = this.getCanvasCoords(event);

    if (type === 'down') {
      const inside = pos.x >= 0 && pos.x <= this.width && pos.y >= 0 && pos.y <= this.height;
      if (!inside) return;
      this.isDragging = true;
    }

    if (this.toolbox.activeTool !== 'interact') {
      if (type === 'move' && !this.isDragging) return;
      this.toolbox.onPointer(type, pos);
      if (type === 'up') this.isDragging = false;
      this.timeline.notify();
      return;
    }

    const handler = this.lesson.interactive.onPointer;
    if (typeof handler === 'function') {
      handler(type, pos, this.interactiveState, {
        width: this.width,
        height: this.height,
        isDragging: this.isDragging
      });
      if (type === 'up') {
        this.isDragging = false;
      }
      this.timeline.notify();
    }
  }

  startLoop() {
    // Prevent duplicated timers/loops
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTimestamp = null;

    const tick = (timestamp) => {
      if (this.destroyed) return;
      if (this.lastTimestamp === null) this.lastTimestamp = timestamp;
      const dt = Math.min(0.1, (timestamp - this.lastTimestamp) / 1000);
      this.lastTimestamp = timestamp;
      this.clockTime += dt;

      this.timeline.step(dt);
      this.render();

      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    drawPaperGrid(ctx, w, h, 24);

    if (!this.lesson) return;

    if (this.timeline.mode === 'interactive' && this.lesson.interactive) {
      this.lesson.interactive.render(ctx, {
        width: w,
        height: h,
        time: this.clockTime,
        state: this.interactiveState,
        lang: this.lang
      });
      this.toolbox.renderOverlays(ctx, w, h);
    } else {
      const scene = this.timeline.currentScene;
      if (scene && typeof scene.render === 'function') {
        scene.render(ctx, {
          width: w,
          height: h,
          t: this.timeline.progress,
          elapsed: this.timeline.sceneElapsed,
          time: this.clockTime,
          lang: this.lang
        });
      }
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
  }
}
