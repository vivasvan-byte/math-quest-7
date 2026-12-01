const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createMainWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 1000,
    minHeight: 680,
    title: 'MATH QUEST 7',
    backgroundColor: '#ffffff',
    show: !process.argv.includes('--smoke-test'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  // Minimal offline desktop menu
  Menu.setApplicationMenu(null);

  mainWindow.loadFile(path.join(__dirname, '..', 'src', 'index.html'));

  if (process.argv.includes('--smoke-test')) {
    mainWindow.webContents.on('console-message', (_e, level, message) => {
      if (level >= 2) {
        console.error(`[Renderer Error] ${message}`);
      }
    });

    mainWindow.webContents.on('did-finish-load', async () => {
      try {
        await new Promise((r) => setTimeout(r, 800));
        const report = await mainWindow.webContents.executeJavaScript(`
          (async () => {
            const wait = (ms) => new Promise((r) => setTimeout(r, ms));
            const errors = [];
            window.addEventListener('error', (e) => errors.push(e.message));

            const title = document.title;
            const chapters = document.querySelectorAll('.chapter-btn').length;
            const canvas = document.getElementById('lesson-canvas');
            const canvasOk = Boolean(canvas && canvas.width > 0 && canvas.height > 0);
            const scenePills = document.querySelectorAll('.scene-pill').length;
            const hasAutoToggle = Boolean(document.getElementById('pb-auto-toggle'));
            const hasRestart = Boolean(document.getElementById('pb-restart'));
            document.getElementById('btn-toggle-formulas')?.click();
            await wait(100);
            const formulaVisible = !document.getElementById('formula-panel')?.classList.contains('hidden');
            document.getElementById('btn-toggle-formulas')?.click();

            // Cycle through scenes in Perimeter & Area to verify canvas render
            for (const pill of document.querySelectorAll('.scene-pill')) {
              pill.click();
              await wait(80);
            }

            // Switch to Interactive Experiment and check Math Toolbox
            document.getElementById('btn-tab-interactive')?.click();
            await wait(150);
            const expControlsOk = Boolean(document.querySelector('.exp-controls'));
            const toolButtons = document.querySelectorAll('[data-tool]').length;

            // Switch to Practice mode
            document.querySelector('[data-mode="practice"]')?.click();
            await wait(150);
            const practiceOk = Boolean(document.querySelector('.question-prompt'));

            // Switch to Quiz mode
            document.querySelector('[data-mode="quiz"]')?.click();
            await wait(150);
            const quizDots = document.querySelectorAll('.q-dot').length;

            // Switch across sample lessons across chapters 1..21
            const sampleLessons = ['sets-intro', 'simple-interest-formula', 'coordinate-plane', 'probability-scale', 'linear-equations', 'lines-angles'];
            for (const lid of sampleLessons) {
              document.querySelector('[data-lesson-id="' + lid + '"]')?.click();
              await wait(60);
              document.getElementById('btn-tab-interactive')?.click();
              await wait(50);
              document.getElementById('btn-tab-scenes')?.click();
              await wait(40);
            }
            const totalLessonBtns = document.querySelectorAll('.sidebar-lesson-btn').length;
            const crumbText = document.querySelector('.current-crumb')?.textContent || '';

            // Switch language to Nepali and back to English
            document.querySelector('[data-lang="ne"]')?.click();
            await wait(120);
            const neTitle = document.querySelector('.brand-title')?.textContent || '';
            document.querySelector('[data-lang="en"]')?.click();
            await wait(100);

            return {
              title,
              chapters,
              totalLessonBtns,
              canvasOk,
              scenePills,
              hasAutoToggle,
              hasRestart,
              formulaVisible,
              expControlsOk,
              toolButtons,
              practiceOk,
              quizDots,
              crumbText,
              neTitle,
              errors
            };
          })();
        `);

        console.log('SMOKE_TEST_REPORT:', JSON.stringify(report));
        const ok =
          report.title === 'MATH QUEST 7' &&
          report.chapters === 21 &&
          report.totalLessonBtns === 42 &&
          report.canvasOk &&
          report.scenePills === 6 &&
          report.hasAutoToggle &&
          report.hasRestart &&
          report.formulaVisible &&
          report.expControlsOk &&
          report.toolButtons >= 8 &&
          report.practiceOk &&
          report.quizDots === 5 &&
          report.crumbText.includes('Lines and Angles') &&
          report.errors.length === 0;
        app.exit(ok ? 0 : 1);
      } catch (err) {
        console.error('SMOKE_TEST_FAILED:', err);
        app.exit(1);
      }
    });
  }
}

app.whenReady().then(() => {
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
