import { drawStickman, lerp, easeInOut } from '../../engine/stickman.js';
import {
  drawRectangularGarden,
  drawRuler,
  drawFormulaBoard
} from '../../engine/mathObjects.js';
import { t, loc } from '../../i18n/translations.js';

export const perimeterAreaLesson = {
  id: 'perimeter-area',
  chapterId: 15,
  title: {
    en: 'Perimeter and Area',
    ne: 'परिधि र क्षेत्रफल'
  },
  summary: {
    en: 'Walk around a rectangular garden for Perimeter, measure with a ruler, and place square tiles one by one for Area.',
    ne: 'आयताकार बगैँचाको वरिपरि हिँडेर परिधि, रुलरले लम्बाइ-चौडाइ र वर्ग टाइल राखेर क्षेत्रफल सिक्नुहोस्।'
  },
  keyFormulas: [
    'P = 2 × (l + w)',
    'A = l × w'
  ],
  formulaSteps: [
    {
      label: { en: 'Step 1: Real-life garden dimensions', ne: 'चरण १: बगैँचाको नाप' },
      math: 'l = 6 m,   w = 4 m'
    },
    {
      label: { en: 'Step 2: All 4 sides form Perimeter', ne: 'चरण २: चारै भुजाको योग (परिधि)' },
      math: 'P = l + w + l + w = 6 + 4 + 6 + 4 = 20 m'
    },
    {
      label: { en: 'Step 3: Short Perimeter formula', ne: 'चरण ३: परिधिको सूत्र' },
      math: 'P = 2 × (l + w) = 2 × (6 + 4) = 20 m'
    },
    {
      label: { en: 'Step 4: Place 1 m² tiles inside', ne: 'चरण ४: भित्र १ m² टाइल गन्ने' },
      math: '4 rows × 6 tiles = 24 tiles'
    },
    {
      label: { en: 'Step 5: Area formula', ne: 'चरण ५: क्षेत्रफलको सूत्र' },
      math: 'A = l × w = 6 m × 4 m = 24 m²'
    }
  ],
  scenes: [
    {
      title: { en: '1. Real-Life Garden Problem', ne: '१. वास्तविक जीवनको बगैँचा समस्या' },
      duration: 5.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const unit = Math.min(44, Math.floor((width * 0.38) / 6));
        const gx = Math.round(width * 0.30);
        const gy = Math.round(height * 0.25);

        drawRectangularGarden(ctx, gx, gy, 6, 4, unit, {
          showGrid: false,
          showDimensions: false,
          highlightBorder: true
        });

        const walk = easeInOut(Math.min(1, p / 0.65));
        drawStickman(ctx, {
          role: 'teacher',
          x: lerp(55, gx - 55, walk),
          y: gy + 4 * unit,
          facing: 1,
          action: p < 0.65 ? 'carry' : 'point',
          phase: time * 3.2,
          target: { x: gx + 30, y: gy + unit * 2 },
          carryObject: p < 0.65 ? { type: 'ruler', width: 60 } : null,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'We need a fence around this garden and grass tiles inside!',
            ne: 'हामीलाई यो बगैँचाको वरिपरि बार र भित्र घाँसे टाइल चाहिन्छ!'
          }, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'student',
          x: gx + 6 * unit + 58,
          y: gy + 4 * unit,
          facing: -1,
          action: p > 0.45 ? 'think' : 'idle',
          phase: time * 2.5,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p > 0.35 ? loc({
            en: 'How much fence for the edge, and how many tiles fit inside?',
            ne: 'छेउको बार कति मिटर र भित्र कतिवटा टाइल अटाउँछन्?'
          }, lang) : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '2. Common Mistake & Ruler Measurement', ne: '२. सामान्य गल्ती र रुलर नाप' },
      duration: 6.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const unit = Math.min(44, Math.floor((width * 0.38) / 6));
        const gx = Math.round(width * 0.24);
        const gy = Math.round(height * 0.28);
        const w = 6 * unit;
        const h = 4 * unit;

        // First half: student runs only 2 sides; second half: teacher shows all 4 sides + rulers
        const isMistakePhase = p < 0.45;
        const perimProg = isMistakePhase ? (p / 0.45) * 0.5 : 0.5 + ((p - 0.45) / 0.55) * 0.5;

        drawRectangularGarden(ctx, gx, gy, 6, 4, unit, {
          showGrid: false,
          showDimensions: p > 0.5,
          perimeterProgress: perimProg
        });

        drawRuler(ctx, gx, gy - 32, gx + w, gy - 32, 6, {
          unitLabel: 'm',
          highlightProgress: easeInOut(Math.min(1, p * 2))
        });
        if (p > 0.3) {
          drawRuler(ctx, gx + w + 12, gy, gx + w + 12, gy + h, 4, {
            unitLabel: 'm',
            vertical: true,
            highlightProgress: easeInOut(Math.min(1, (p - 0.3) * 2.2))
          });
        }

        // Student walks top + right only, confused
        const stRun = Math.min(1, p / 0.45);
        const stX = stRun < 0.6 ? lerp(gx, gx + w, stRun / 0.6) : gx + w;
        const stY = stRun < 0.6 ? gy : lerp(gy, gy + h, (stRun - 0.6) / 0.4);

        drawStickman(ctx, {
          role: 'student',
          x: stX,
          y: stY,
          scale: 0.72,
          facing: 1,
          action: isMistakePhase ? 'run' : 'confused',
          phase: time * 4,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: isMistakePhase
            ? loc({ en: '6 + 4 = 10 m! Is the fence done?', ne: '6 + 4 = 10 m! के बार पूरा भयो?' }, lang)
            : loc({ en: 'Oh! Two sides are still open!', ne: 'ओहो! अरू दुई भुजा त बाँकी नै रहेछन्!' }, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: gx - 56,
          y: gy + h,
          facing: 1,
          action: 'point',
          phase: time * 2,
          target: { x: gx + w * 0.4, y: gy + h },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: !isMistakePhase
            ? loc({ en: 'A rectangle has 4 sides: 6 + 4 + 6 + 4 = 20 m!', ne: 'आयतका ४ भुजा हुन्छन्: 6 + 4 + 6 + 4 = 20 m!' }, lang)
            : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '3. Perimeter vs Area Tiles', ne: '३. परिधि र क्षेत्रफल टाइलको फरक' },
      duration: 7.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const unit = Math.min(42, Math.floor((width * 0.38) / 6));
        const gx = Math.round(width * 0.22);
        const gy = Math.round(height * 0.26);
        const total = 24;
        const exactTile = p * total;
        const filled = Math.min(total, Math.floor(exactTile));
        const frac = exactTile - filled;

        // Animated tile flying from teacher's hand to next grid cell
        let flyingTile = null;
        if (filled < total) {
          const r = Math.floor(filled / 6);
          const c = filled % 6;
          const tx = gx + c * unit + 1;
          const ty = gy + r * unit + 1;
          flyingTile = {
            x: lerp(gx - 38, tx, easeInOut(frac)),
            y: lerp(gy + 100, ty, easeInOut(frac))
          };
        }

        drawRectangularGarden(ctx, gx, gy, 6, 4, unit, {
          showGrid: true,
          showDimensions: true,
          filledSquares: filled,
          perimeterProgress: 1,
          flyingTile
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: gx - 58,
          y: gy + 4 * unit,
          facing: 1,
          action: filled < total ? 'place' : 'celebrate',
          phase: time * 3,
          carryObject: filled < total ? { type: 'unitSquare', label: '1m²' } : null,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: `Red border = Perimeter (20 m). Blue tiles inside = Area (${filled} of 24 m²)!`,
            ne: `रातो घेरा = परिधि (20 m)। भित्रका निलो टाइल = क्षेत्रफल (${filled}/24 m²)!`
          }, lang),
          canvasWidth: width
        });

        const boardX = Math.min(width - 255, gx + 6 * unit + 85);
        drawFormulaBoard(ctx, boardX, gy - 10, 238, 'Perimeter vs Area', [
          'Boundary = 20 m (Perimeter)',
          `Tiles counted = ${filled} m²`,
          '4 rows × 6 tiles = 24 m²'
        ], 3);
      }
    },
    {
      title: { en: '4. Step-by-Step Formula Derivation', ne: '४. चरणबद्ध सूत्र व्युत्पत्ति' },
      duration: 6.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const unit = Math.min(38, Math.floor((width * 0.34) / 6));
        const gx = Math.round(width * 0.14);
        const gy = Math.round(height * 0.28);

        drawRectangularGarden(ctx, gx, gy, 6, 4, unit, {
          showGrid: true,
          showDimensions: true,
          filledSquares: 24,
          perimeterProgress: 1
        });

        const boardX = Math.min(width - 295, gx + 6 * unit + 85);
        const lines = [
          'P = l + w + l + w',
          'P = 2 × (l + w)',
          'P = 2 × (6 + 4) = 20 m',
          'A = l × w',
          'A = 6 × 4 = 24 m²'
        ];
        const exactLine = p * lines.length;
        const vis = Math.min(lines.length, Math.floor(exactLine) + 1);
        const charProg = exactLine - Math.floor(exactLine);

        drawFormulaBoard(ctx, boardX, gy - 18, 275, 'Formula Derivation', lines, vis, charProg);

        drawStickman(ctx, {
          role: 'teacher',
          x: boardX - 38,
          y: gy + 4 * unit,
          facing: 1,
          action: 'write',
          phase: time * 2.5,
          target: { x: boardX + 35, y: gy + vis * 20 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Two lengths + two widths give P = 2(l + w). Rows × columns give A = l × w!',
            ne: 'दुई लम्बाइ र दुई चौडाइबाट P = 2(l + w), अनि पङ्क्ति × स्तम्भबाट A = l × w!'
          }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '5. Solve a Practical Example Together', ne: '५. व्यावहारिक उदाहरण हल गरौँ' },
      duration: 5.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const unit = Math.min(42, Math.floor((width * 0.36) / 5));
        const gx = Math.round(width * 0.16);
        const gy = Math.round(height * 0.28);

        drawRectangularGarden(ctx, gx, gy, 5, 3, unit, {
          showGrid: true,
          showDimensions: true,
          filledSquares: Math.min(15, Math.floor(p * 18)),
          perimeterProgress: 1
        });

        const boardX = Math.min(width - 280, gx + 5 * unit + 85);
        const lines = [
          'New Garden: l = 5 m, w = 3 m',
          'P = 2 × (5 + 3) = 16 m',
          'A = 5 × 3 = 15 m²'
        ];
        drawFormulaBoard(ctx, boardX, gy, 260, 'Example Solved', lines, Math.min(3, Math.floor(p * 3.5) + 1));

        drawStickman(ctx, {
          role: 'student',
          x: gx - 52,
          y: gy + 3 * unit + 25,
          facing: 1,
          action: p > 0.65 ? 'celebrate' : 'point',
          phase: time * 3,
          target: { x: boardX, y: gy + 40 },
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p > 0.6
            ? loc({ en: 'I got it! P = 16 m and Area = 15 m²!', ne: 'बुझेँ! परिधि P = 16 m र क्षेत्रफल A = 15 m²!' }, lang)
            : loc({ en: 'Let me try: l = 5 m, w = 3 m!', ne: 'म हल गर्छु: l = 5 m, w = 3 m!' }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '6. Try the Interactive Garden!', ne: '६. आफैँ बगैँचा प्रयोग गर्नुहोस्!' },
      duration: 4.0,
      render(ctx, { width, height, time, lang }) {
        const unit = 40;
        const gx = Math.round(width * 0.28);
        const gy = Math.round(height * 0.26);

        drawRectangularGarden(ctx, gx, gy, 6, 4, unit, {
          showGrid: true,
          showDimensions: true,
          filledSquares: 24,
          perimeterProgress: 1
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: gx - 58,
          y: gy + 4 * unit,
          facing: 1,
          action: 'celebrate',
          phase: time * 3,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Click "Interactive Experiment" above to resize the garden and place tiles!',
            ne: 'बगैँचाको साइज फेर्न र टाइल राख्न माथि "अन्तरक्रियात्मक प्रयोग" थिच्नुहोस्!'
          }, lang),
          canvasWidth: width
        });
      }
    }
  ],
  interactive: {
    instructions: {
      en: 'Drag the green corner handle (or sliders) to resize the garden. Click any square to place/remove 1 m² tiles!',
      ne: 'बगैँचाको आकार फेर्न हरियो कुना तान्नुहोस् वा स्लाइडर चलाउनुहोस्। १ m² टाइल राख्न/हटाउन कोठामा थिच्नुहोस्!'
    },
    createInitialState() {
      const selected = new Set();
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 6; c++) selected.add(`${r},${c}`);
      }
      return {
        length: 6,
        width: 4,
        selectedCells: selected,
        showPerimeter: true,
        draggingCorner: false,
        geometry: null
      };
    },
    render(ctx, { width, height, time, state, lang }) {
      const unit = Math.min(42, Math.floor((width * 0.42) / Math.max(6, state.length)));
      const gx = Math.round(width * 0.16);
      const gy = Math.round(height * 0.24);
      const gw = state.length * unit;
      const gh = state.width * unit;

      state.geometry = { gx, gy, unit, gw, gh };

      const counted = drawRectangularGarden(ctx, gx, gy, state.length, state.width, unit, {
        showGrid: true,
        showDimensions: true,
        perimeterProgress: state.showPerimeter ? 1 : 0,
        selectedCells: state.selectedCells
      });

      ctx.save();
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.fillRect(gx + gw - 8, gy + gh - 8, 16, 16);
      ctx.strokeRect(gx + gw - 8, gy + gh - 8, 16, 16);
      ctx.restore();

      const perim = 2 * (state.length + state.width);
      const area = state.length * state.width;

      const boardX = Math.min(width - 275, gx + gw + 88);
      const lines = [
        `l = ${state.length} m,  w = ${state.width} m`,
        `P = 2×(${state.length}+${state.width}) = ${perim} m`,
        `A = ${state.length}×${state.width} = ${area} m²`,
        `Tiles = ${counted} m²`
      ];
      drawFormulaBoard(ctx, boardX, gy - 10, 255, 'Live Measurements', lines, lines.length);

      drawStickman(ctx, {
        role: 'student',
        x: gx - 54,
        y: gy + Math.max(120, gh),
        facing: 1,
        action: counted === area ? 'celebrate' : 'point',
        phase: time * 2.2,
        target: { x: gx + gw * 0.5, y: gy + gh * 0.5 },
        speakerTag: t(lang, 'studentTag'),
        bubbleSide: 'left',
        speech: loc({
          en: `P = ${perim} m | Area = ${area} m² (${counted} tiles placed)`,
          ne: `परिधि P = ${perim} m | क्षेत्रफल A = ${area} m² (${counted} टाइल)`
        }, lang),
        canvasWidth: width
      });
    },
    onPointer(type, pos, state) {
      const g = state.geometry;
      if (!g) return;
      const cornerX = g.gx + g.gw;
      const cornerY = g.gy + g.gh;

      if (type === 'down') {
        if (Math.abs(pos.x - cornerX) <= 16 && Math.abs(pos.y - cornerY) <= 16) {
          state.draggingCorner = true;
          return;
        }
        if (pos.x >= g.gx && pos.x <= cornerX && pos.y >= g.gy && pos.y <= cornerY) {
          const c = Math.floor((pos.x - g.gx) / g.unit);
          const r = Math.floor((pos.y - g.gy) / g.unit);
          if (c >= 0 && c < state.length && r >= 0 && r < state.width) {
            const key = `${r},${c}`;
            if (state.selectedCells.has(key)) state.selectedCells.delete(key);
            else state.selectedCells.add(key);
          }
        }
      } else if (type === 'move' && state.draggingCorner) {
        const newL = Math.max(2, Math.min(10, Math.round((pos.x - g.gx) / g.unit)));
        const newW = Math.max(2, Math.min(6, Math.round((pos.y - g.gy) / g.unit)));
        if (newL !== state.length || newW !== state.width) {
          state.length = newL;
          state.width = newW;
          const nextSet = new Set();
          for (let r = 0; r < newW; r++) {
            for (let c = 0; c < newL; c++) nextSet.add(`${r},${c}`);
          }
          state.selectedCells = nextSet;
        }
      } else if (type === 'up') {
        state.draggingCorner = false;
      }
    }
  },
  practice: [
    {
      id: 'pa-p1',
      type: 'number',
      prompt: {
        en: 'A rectangular garden has length 8 m and width 3 m. What is its Perimeter (in meters)?',
        ne: 'एउटा आयताकार बगैँचाको लम्बाइ 8 m र चौडाइ 3 m छ। यसको परिधि कति मिटर हुन्छ?'
      },
      svgDiagram: `<svg viewBox="0 0 240 120" width="220" height="110"><rect x="30" y="25" width="160" height="65" fill="#edf7ed" stroke="#111" stroke-width="2"/><text x="110" y="18" text-anchor="middle" font-size="13" font-weight="bold">8 m</text><text x="202" y="62" font-size="13" font-weight="bold">3 m</text></svg>`,
      answer: 22,
      unit: 'm',
      hint: {
        en: 'Use P = 2 × (l + w). Add 8 + 3 first, then multiply by 2.',
        ne: 'सूत्र P = 2 × (l + w) प्रयोग गर्नुहोस्। पहिले 8 + 3 जोड्नुहोस्, अनि 2 ले गुणन गर्नुहोस्।'
      },
      explanation: {
        en: 'P = 2 × (8 + 3) = 2 × 11 = 22 m.',
        ne: 'P = 2 × (8 + 3) = 2 × 11 = 22 m हुन्छ।'
      }
    },
    {
      id: 'pa-p2',
      type: 'number',
      prompt: {
        en: 'Find the Area of a rectangular notebook that is 7 cm long and 5 cm wide (in cm²).',
        ne: '7 cm लामो र 5 cm चौडा आयताकार कापीको क्षेत्रफल कति cm² हुन्छ?'
      },
      svgDiagram: `<svg viewBox="0 0 240 120" width="220" height="110"><rect x="40" y="22" width="140" height="75" fill="#dbeafe" stroke="#111" stroke-width="2"/><text x="110" y="16" text-anchor="middle" font-size="13" font-weight="bold">7 cm</text><text x="190" y="64" font-size="13" font-weight="bold">5 cm</text></svg>`,
      answer: 35,
      unit: 'cm²',
      hint: {
        en: 'Area of a rectangle = l × w.',
        ne: 'आयतको क्षेत्रफल A = l × w हुन्छ।'
      },
      explanation: {
        en: 'A = 7 cm × 5 cm = 35 cm².',
        ne: 'A = 7 cm × 5 cm = 35 cm² हुन्छ।'
      }
    },
    {
      id: 'pa-p3',
      type: 'mcq',
      prompt: {
        en: 'A square park has each side equal to 6 m. What is its Perimeter?',
        ne: 'एउटा वर्गाकार पार्कको प्रत्येक भुजा 6 m छ। यसको परिधि कति हुन्छ?'
      },
      options: [
        { en: '12 m', ne: '12 m' },
        { en: '24 m', ne: '24 m' },
        { en: '36 m', ne: '36 m' },
        { en: '18 m', ne: '18 m' }
      ],
      correctIndex: 1,
      hint: {
        en: 'A square has 4 equal sides: P = 4 × side.',
        ne: 'वर्गका ४ बराबर भुजा हुन्छन्: P = 4 × side।'
      },
      explanation: {
        en: 'All 4 sides are 6 m each, so P = 6 + 6 + 6 + 6 = 24 m.',
        ne: 'सबै ४ भुजा 6 m भएकाले P = 4 × 6 = 24 m हुन्छ।'
      }
    },
    {
      id: 'pa-p4',
      type: 'number',
      prompt: {
        en: 'A rectangle has Area = 40 m² and Length = 8 m. Find its Width (in meters).',
        ne: 'एउटा आयतको क्षेत्रफल A = 40 m² र लम्बाइ l = 8 m छ। चौडाइ w कति मिटर हुन्छ?'
      },
      answer: 5,
      unit: 'm',
      hint: {
        en: 'Since A = l × w, Width = A ÷ l.',
        ne: 'A = l × w भएकाले चौडाइ w = A ÷ l हुन्छ।'
      },
      explanation: {
        en: 'Width = 40 ÷ 8 = 5 m.',
        ne: 'चौडाइ w = 40 ÷ 8 = 5 m हुन्छ।'
      }
    }
  ],
  quiz: [
    {
      id: 'pa-q1',
      type: 'mcq',
      prompt: {
        en: 'Which formula gives the Perimeter of a rectangle with length l and width w?',
        ne: 'लम्बाइ l र चौडाइ w भएको आयतको परिधि निकाल्ने सूत्र कुन हो?'
      },
      options: [
        { en: 'l × w', ne: 'l × w' },
        { en: '2 × (l + w)', ne: '2 × (l + w)' },
        { en: 'l + w', ne: 'l + w' },
        { en: '4 × l', ne: '4 × l' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Perimeter adds all four sides: l + w + l + w.',
        ne: 'परिधिले चारै भुजा जोड्छ: l + w + l + w।'
      },
      explanation: {
        en: 'A rectangle has two lengths and two widths, so P = 2 × (l + w).',
        ne: 'आयतमा दुई लम्बाइ र दुई चौडाइ हुने भएकाले P = 2 × (l + w) हुन्छ।'
      }
    },
    {
      id: 'pa-q2',
      type: 'number',
      prompt: {
        en: 'Calculate the Area of a garden 9 m long and 4 m wide (in m²).',
        ne: '9 m लामो र 4 m चौडा बगैँचाको क्षेत्रफल कति m² हुन्छ?'
      },
      answer: 36,
      unit: 'm²',
      hint: {
        en: 'Multiply length by width: A = l × w.',
        ne: 'लम्बाइ र चौडाइ गुणन गर्नुहोस्: A = l × w।'
      },
      explanation: {
        en: 'A = 9 × 4 = 36 m².',
        ne: 'A = 9 × 4 = 36 m² हुन्छ।'
      }
    },
    {
      id: 'pa-q3',
      type: 'number',
      prompt: {
        en: 'Calculate the Perimeter of a room 10 m long and 6 m wide (in m).',
        ne: '10 m लामो र 6 m चौडा कोठाको परिधि कति मिटर हुन्छ?'
      },
      answer: 32,
      unit: 'm',
      hint: {
        en: 'Add 10 + 6, then multiply by 2.',
        ne: 'पहिले 10 + 6 जोड्नुहोस्, अनि 2 ले गुणन गर्नुहोस्।'
      },
      explanation: {
        en: 'P = 2 × (10 + 6) = 2 × 16 = 32 m.',
        ne: 'P = 2 × (10 + 6) = 2 × 16 = 32 m हुन्छ।'
      }
    },
    {
      id: 'pa-q4',
      type: 'mcq',
      prompt: {
        en: 'If you want to put a fence around a rectangular yard, which measurement do you need?',
        ne: 'आयताकार चौरको वरिपरि बार लगाउन कुन नाप चाहिन्छ?'
      },
      options: [
        { en: 'Area', ne: 'क्षेत्रफल (Area)' },
        { en: 'Perimeter', ne: 'परिधि (Perimeter)' },
        { en: 'Volume', ne: 'आयतन (Volume)' },
        { en: 'Angle', ne: 'कोण (Angle)' }
      ],
      correctIndex: 1,
      hint: {
        en: 'A fence goes around the outer boundary of the yard.',
        ne: 'बार चौरको बाहिरी घेरामा लगाइन्छ।'
      },
      explanation: {
        en: 'Fencing measures the outer boundary distance, which is the Perimeter.',
        ne: 'बाहिरी घेराको कुल दूरी नै परिधि (Perimeter) हो।'
      }
    },
    {
      id: 'pa-q5',
      type: 'mcq',
      prompt: {
        en: 'A rectangle has l = 5 m and w = 4 m. Which statement is true?',
        ne: 'l = 5 m र w = 4 m भएको आयतको लागि कुन कथन सत्य छ?'
      },
      options: [
        { en: 'P = 20 m, A = 18 m²', ne: 'P = 20 m, A = 18 m²' },
        { en: 'P = 18 m, A = 20 m²', ne: 'P = 18 m, A = 20 m²' },
        { en: 'P = 9 m, A = 20 m²', ne: 'P = 9 m, A = 20 m²' },
        { en: 'P = 18 m, A = 9 m²', ne: 'P = 18 m, A = 9 m²' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Compute P = 2 × (5 + 4) and A = 5 × 4 separately.',
        ne: 'P = 2 × (5 + 4) र A = 5 × 4 छुट्टाछुट्टै निकाल्नुहोस्।'
      },
      explanation: {
        en: 'P = 2 × (5 + 4) = 18 m, and A = 5 × 4 = 20 m².',
        ne: 'P = 2 × (5 + 4) = 18 m र A = 5 × 4 = 20 m² हुन्छ।'
      }
    }
  ]
};
