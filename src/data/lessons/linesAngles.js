import { drawStickman, lerp, easeInOut } from '../../engine/stickman.js';
import {
  drawProtractorAndAngle,
  drawFormulaBoard,
  drawRealLifeAngleObject,
  classifyAngle
} from '../../engine/mathObjects.js';
import { t, loc } from '../../i18n/translations.js';

export const linesAnglesLesson = {
  id: 'lines-angles',
  chapterId: 11,
  title: {
    en: 'Lines and Angles',
    ne: 'रेखा र कोणहरू'
  },
  summary: {
    en: 'Discover angles through opening doors and clocks, draw rays, align a protractor, and rotate rays live.',
    ne: 'खुल्ने ढोका र घडीबाट कोण चिन्नुहोस्, किरण कोर्नुहोस्, प्रोट्र्याक्टर मिलाउनुहोस् र कोण नाप्नुहोस्।'
  },
  keyFormulas: [
    'Acute: 0° < θ < 90° | Right: θ = 90°',
    'Obtuse: 90° < θ < 180° | Straight: θ = 180°'
  ],
  formulaSteps: [
    {
      label: { en: 'Step 1: Two rays meet at vertex O', ne: 'चरण १: दुई किरणको मिलन (शीर्षबिन्दु O)' },
      math: '∠AOB formed by ray OA & ray OB'
    },
    {
      label: { en: 'Step 2: Acute Angle', ne: 'चरण २: न्यून कोण (Acute)' },
      math: '0° < θ < 90°'
    },
    {
      label: { en: 'Step 3: Right Angle', ne: 'चरण ३: समकोण (Right)' },
      math: 'θ = 90°'
    },
    {
      label: { en: 'Step 4: Obtuse Angle', ne: 'चरण ४: अधिक कोण (Obtuse)' },
      math: '90° < θ < 180°'
    },
    {
      label: { en: 'Step 5: Straight Angle', ne: 'चरण ५: सरल कोण (Straight)' },
      math: 'θ = 180°'
    }
  ],
  scenes: [
    {
      title: { en: '1. Real-Life Angles: Doors & Clocks', ne: '१. वास्तविक जीवनमा कोण: ढोका र घडी' },
      duration: 5.2,
      render(ctx, { width, height, t: p, time, lang }) {
        const doorAngle = 20 + Math.sin(p * Math.PI) * 75;
        const clockAngle = lerp(30, 90, easeInOut(p));

        drawRealLifeAngleObject(ctx, 'door', Math.round(width * 0.34), Math.round(height * 0.56), doorAngle);
        drawRealLifeAngleObject(ctx, 'clock', Math.round(width * 0.66), Math.round(height * 0.48), clockAngle);

        drawStickman(ctx, {
          role: 'teacher',
          x: Math.round(width * 0.16),
          y: Math.round(height * 0.72),
          facing: 1,
          action: 'point',
          phase: time * 2.5,
          target: { x: Math.round(width * 0.38), y: Math.round(height * 0.48) },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'An opening door and clock hands turn around a point — that turn is an Angle!',
            ne: 'खुल्ने ढोका र घडीका सुई एउटा बिन्दु वरिपरि घुम्छन् — त्यही घुमाइ कोण (Angle) हो!'
          }, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'student',
          x: Math.round(width * 0.85),
          y: Math.round(height * 0.72),
          facing: -1,
          action: 'idle',
          phase: time * 2,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p > 0.45 ? loc({
            en: 'Look! At 3:00 the clock hands make a sharp square corner!',
            ne: 'हेर्नुहोस्! ३ बजे घडीका सुईले सिधा कुना बनाए!'
          }, lang) : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '2. Draw Rays & Place Protractor Correctly', ne: '२. किरण कोर्ने र प्रोट्र्याक्टर सही राख्ने' },
      duration: 6.2,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.48);
        const cy = Math.round(height * 0.68);

        // First: teacher draws rays; then student places protractor misaligned; then teacher aligns it to O!
        const rayProg = Math.min(1, p * 2.6);
        const showProt = p > 0.38;
        const offX = p < 0.65 ? 36 : lerp(36, 0, easeInOut((p - 0.65) / 0.3));
        const offY = p < 0.65 ? -22 : lerp(-22, 0, easeInOut((p - 0.65) / 0.3));

        drawProtractorAndAngle(ctx, cx, cy, 140, 50, {
          showProtractor: showProt,
          protractorOffset: { x: offX, y: offY },
          rayProgress: rayProg,
          label: p > 0.7 ? '50° (Aligned at O!)' : 'Rays OA & OB'
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 210,
          y: cy + 12,
          facing: 1,
          action: p < 0.38 ? 'draw' : 'measure',
          phase: time * 3,
          target: { x: cx + 80, y: cy - 40 },
          carryObject: showProt ? { type: 'protractor' } : null,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: p < 0.38
            ? loc({ en: 'First, draw two rays OA and OB meeting at vertex O.', ne: 'पहिले शीर्षबिन्दु O मा भेटिने दुई किरण OA र OB कोरौँ।' }, lang)
            : p > 0.65
              ? loc({ en: 'Always place the protractor center right on vertex O and 0° on ray OA!', ne: 'प्रोट्र्याक्टरको केन्द्र सधैँ O मा र 0° रेखा OA मा मिलाउनुहोस्!' }, lang)
              : '',
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'student',
          x: cx + 215,
          y: cy + 12,
          facing: -1,
          action: p > 0.4 && p < 0.7 ? 'confused' : 'idle',
          phase: time * 2.5,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p > 0.4 && p < 0.7
            ? loc({ en: 'Oops, I did not center it on O! Can it give the wrong reading?', ne: 'ओहो, मैले O मा मिलाइनँ! के यसले गलत नाप दिन्छ?' }, lang)
            : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '3. Acute (45°) & Right (90°) Angles', ne: '३. न्यून कोण (45°) र समकोण (90°)' },
      duration: 6.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.42);
        const cy = Math.round(height * 0.68);
        const angle = p < 0.5
          ? lerp(15, 45, easeInOut(p * 2))
          : lerp(45, 90, easeInOut((p - 0.5) * 2));

        drawProtractorAndAngle(ctx, cx, cy, 142, angle, { showProtractor: true });

        const boardX = Math.min(width - 265, cx + 185);
        drawFormulaBoard(ctx, boardX, 55, 245, 'Acute & Right', [
          'Acute: 0° < θ < 90°',
          'Example: 45°',
          'Right: θ = 90°',
          'Square corner = 90°'
        ], p < 0.5 ? 2 : 4);

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 210,
          y: cy + 10,
          facing: 1,
          action: 'point',
          phase: time * 2,
          target: { x: cx + 70, y: cy - 85 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: Math.round(angle) >= 88
            ? loc({ en: '90° forms an exact square corner — a Right Angle!', ne: '90° ले ठीक वर्ग कुना बनाउँछ — यसलाई समकोण भनिन्छ!' }, lang)
            : loc({ en: 'Any angle smaller than 90° (like 45°) is an Acute Angle!', ne: '90° भन्दा सानो कोण (जस्तै 45°) लाई न्यून कोण भनिन्छ!' }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '4. Obtuse (135°) & Straight (180°) Angles', ne: '४. अधिक कोण (135°) र सरल कोण (180°)' },
      duration: 6.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.42);
        const cy = Math.round(height * 0.68);
        const angle = p < 0.5
          ? lerp(95, 135, easeInOut(p * 2))
          : lerp(135, 180, easeInOut((p - 0.5) * 2));

        drawProtractorAndAngle(ctx, cx, cy, 142, angle, { showProtractor: true });

        const boardX = Math.min(width - 265, cx + 185);
        drawFormulaBoard(ctx, boardX, 55, 245, 'Obtuse & Straight', [
          'Obtuse: 90° < θ < 180°',
          'Example: 135°',
          'Straight: θ = 180°',
          'Forms a straight line!'
        ], p < 0.5 ? 2 : 4);

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 215,
          y: cy + 10,
          facing: 1,
          action: 'point',
          phase: time * 2,
          target: { x: cx - 70, y: cy - 60 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: Math.round(angle) >= 178
            ? loc({ en: 'At 180°, both rays open flat into a Straight Angle!', ne: '180° मा दुवै किरण सिधा रेखा बन्छन् — सरल कोण!' }, lang)
            : loc({ en: 'Between 90° and 180° is wider — an Obtuse Angle!', ne: '90° र 180° बीचको फराकिलो कोण अधिक कोण हो!' }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '5. Solve a Straight-Line Example', ne: '५. सरल रेखाको उदाहरण हल गरौँ' },
      duration: 5.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.40);
        const cy = Math.round(height * 0.68);

        drawProtractorAndAngle(ctx, cx, cy, 138, 65, {
          showProtractor: true,
          label: '65° + ? = 180°'
        });

        const boardX = Math.min(width - 280, cx + 180);
        const lines = [
          'Straight line = 180°',
          'Given angle = 65°',
          'Other = 180° - 65°',
          'Other = 115° (Obtuse)'
        ];
        const exact = p * lines.length;
        drawFormulaBoard(ctx, boardX, 55, 260, 'Supplement Example', lines, Math.min(4, Math.floor(exact) + 1), exact - Math.floor(exact));

        drawStickman(ctx, {
          role: 'student',
          x: cx - 205,
          y: cy + 10,
          facing: 1,
          action: p > 0.65 ? 'celebrate' : 'write',
          phase: time * 3,
          target: { x: boardX, y: cy - 80 },
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'left',
          speech: loc({
            en: '180° - 65° = 115°! So the adjacent angle is 115°!',
            ne: '180° - 65° = 115°! सँगैको कोण 115° हुन्छ!'
          }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '6. Drag & Rotate Rays Yourself!', ne: '६. किरण तानेर कोण घुमाउनुहोस्!' },
      duration: 4.0,
      render(ctx, { width, height, time, lang }) {
        const cx = Math.round(width * 0.46);
        const cy = Math.round(height * 0.68);
        const angle = 65 + Math.sin(time * 2) * 35;

        drawProtractorAndAngle(ctx, cx, cy, 145, angle, { showProtractor: true, showHandle: true });

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 210,
          y: cy + 10,
          facing: 1,
          action: 'celebrate',
          phase: time * 3,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Switch to "Interactive Experiment" to drag ray OB around the protractor!',
            ne: 'किरण OB घुमाउन "अन्तरक्रियात्मक प्रयोग" मा जानुहोस्!'
          }, lang),
          canvasWidth: width
        });
      }
    }
  ],
  interactive: {
    instructions: {
      en: 'Drag the blue circle handle on ray OB around the protractor, or click a preset angle button below!',
      ne: 'किरण OB को निलो गोलो तानेर प्रोट्र्याक्टरमा घुमाउनुहोस् वा तलको कोण बटन थिच्नुहोस्!'
    },
    createInitialState() {
      return {
        angleDeg: 60,
        snap5: true,
        draggingRay: false,
        geometry: null
      };
    },
    render(ctx, { width, height, time, state, lang }) {
      const cx = Math.round(width * 0.44);
      const cy = Math.round(height * 0.68);
      const radius = Math.min(165, Math.floor(height * 0.38));

      state.geometry = { cx, cy, radius };

      drawProtractorAndAngle(ctx, cx, cy, radius, state.angleDeg, {
        showProtractor: true,
        showHandle: true
      });

      const boardX = Math.min(width - 275, cx + radius + 48);
      const supplement = 180 - Math.round(state.angleDeg);
      const complement = state.angleDeg <= 90 ? `${90 - Math.round(state.angleDeg)}°` : 'N/A (> 90°)';

      drawFormulaBoard(ctx, boardX, 52, 255, 'Live Protractor', [
        `∠AOB = ${Math.round(state.angleDeg)}°`,
        `Type: ${classifyAngle(state.angleDeg).split(' (')[0]}`,
        `Complement: ${complement}`,
        `Supplement: ${supplement}°`
      ], 4);

      const rad = (state.angleDeg * Math.PI) / 180;
      drawStickman(ctx, {
        role: 'student',
        x: cx - radius - 65,
        y: cy + 12,
        facing: 1,
        action: Math.round(state.angleDeg) === 90 ? 'celebrate' : 'point',
        phase: time * 2.2,
        target: {
          x: cx + Math.cos(-rad) * radius * 0.7,
          y: cy + Math.sin(-rad) * radius * 0.7
        },
        speakerTag: t(lang, 'studentTag'),
        bubbleSide: 'left',
        speech: loc({
          en: `∠AOB = ${Math.round(state.angleDeg)}° (${classifyAngle(state.angleDeg).split(' (')[0]})`,
          ne: `∠AOB = ${Math.round(state.angleDeg)}° (${classifyAngle(state.angleDeg).split(' (')[0]})`
        }, lang),
        canvasWidth: width
      });
    },
    onPointer(type, pos, state) {
      const g = state.geometry;
      if (!g) return;

      if (type === 'down') {
        const dist = Math.hypot(pos.x - g.cx, pos.y - g.cy);
        if (dist <= g.radius + 70 && pos.y <= g.cy + 28) {
          state.draggingRay = true;
        }
      }

      if ((type === 'down' || type === 'move') && state.draggingRay) {
        const dx = pos.x - g.cx;
        const dy = g.cy - pos.y;
        let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (deg < 0) {
          deg = dx >= 0 ? 0 : 180;
        }
        deg = Math.max(0, Math.min(180, deg));
        if (state.snap5) {
          deg = Math.round(deg / 5) * 5;
        } else {
          deg = Math.round(deg);
        }
        state.angleDeg = deg;
      }

      if (type === 'up') {
        state.draggingRay = false;
      }
    }
  },
  practice: [
    {
      id: 'la-p1',
      type: 'mcq',
      prompt: {
        en: 'An angle measures 65°. What kind of angle is it?',
        ne: 'एउटा कोण 65° को छ। यो कस्तो प्रकारको कोण हो?'
      },
      svgDiagram: `<svg viewBox="0 0 200 110" width="200" height="100"><line x1="40" y1="85" x2="170" y2="85" stroke="#111" stroke-width="3"/><line x1="40" y1="85" x2="105" y2="20" stroke="#1d4ed8" stroke-width="3"/><path d="M 75 85 A 35 35 0 0 0 65 60" fill="none" stroke="#dc2626" stroke-width="2"/><text x="95" y="70" font-size="13" font-weight="bold">65°</text></svg>`,
      options: [
        { en: 'Acute Angle', ne: 'न्यून कोण (Acute Angle)' },
        { en: 'Right Angle', ne: 'समकोण (Right Angle)' },
        { en: 'Obtuse Angle', ne: 'अधिक कोण (Obtuse Angle)' },
        { en: 'Straight Angle', ne: 'सरल कोण (Straight Angle)' }
      ],
      correctIndex: 0,
      hint: {
        en: 'Compare 65° with 90°. Is it smaller or larger than a right angle?',
        ne: '65° लाई 90° सँग तुलना गर्नुहोस्। यो समकोणभन्दा सानो छ कि ठूलो?'
      },
      explanation: {
        en: 'Any angle between 0° and 90° is an Acute Angle.',
        ne: '0° र 90° बीचको कुनै पनि कोण न्यून कोण (Acute Angle) हो।'
      }
    },
    {
      id: 'la-p2',
      type: 'number',
      prompt: {
        en: 'Two angles are supplementary (sum = 180°). If one angle is 110°, what is the other angle (in °)?',
        ne: 'दुई सम्पूरक कोणको योग 180° हुन्छ। यदि एउटा कोण 110° छ भने अर्को कोण कति डिग्री हुन्छ?'
      },
      answer: 70,
      unit: '°',
      hint: {
        en: 'Subtract 110° from 180°.',
        ne: '180° बाट 110° घटाउनुहोस्।'
      },
      explanation: {
        en: '180° - 110° = 70°.',
        ne: '180° - 110° = 70° हुन्छ।'
      }
    },
    {
      id: 'la-p3',
      type: 'number',
      prompt: {
        en: 'Two angles are complementary (sum = 90°). If one angle is 35°, find the other angle (in °).',
        ne: 'दुई पूरक कोणको योग 90° हुन्छ। यदि एउटा कोण 35° छ भने अर्को कोण कति डिग्री हुन्छ?'
      },
      answer: 55,
      unit: '°',
      hint: {
        en: 'Subtract 35° from 90°.',
        ne: '90° बाट 35° घटाउनुहोस्।'
      },
      explanation: {
        en: '90° - 35° = 55°.',
        ne: '90° - 35° = 55° हुन्छ।'
      }
    },
    {
      id: 'la-p4',
      type: 'mcq',
      prompt: {
        en: 'Which angle forms a straight line?',
        ne: 'कुन कोणले सिधा रेखा बनाउँछ?'
      },
      options: [
        { en: '45°', ne: '45°' },
        { en: '90°', ne: '90°' },
        { en: '135°', ne: '135°' },
        { en: '180°', ne: '180°' }
      ],
      correctIndex: 3,
      hint: {
        en: 'Two opposite rays make a half-turn on a protractor.',
        ne: 'विपरीत दिशाका दुई किरणले प्रोट्र्याक्टरमा आधा चक्र बनाउँछन्।'
      },
      explanation: {
        en: 'A Straight Angle measures exactly 180°.',
        ne: 'सरल कोणको नाप ठीक 180° हुन्छ।'
      }
    }
  ],
  quiz: [
    {
      id: 'la-q1',
      type: 'mcq',
      prompt: {
        en: 'What is the measure of a Right Angle?',
        ne: 'समकोण (Right Angle) को नाप कति हुन्छ?'
      },
      options: [
        { en: '45°', ne: '45°' },
        { en: '90°', ne: '90°' },
        { en: '120°', ne: '120°' },
        { en: '180°', ne: '180°' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Think of the corner of a square or textbook.',
        ne: 'किताब वा वर्गको कुना सम्झनुहोस्।'
      },
      explanation: {
        en: 'A Right Angle always measures exactly 90°.',
        ne: 'समकोणको नाप सधैँ ठीक 90° हुन्छ।'
      }
    },
    {
      id: 'la-q2',
      type: 'mcq',
      prompt: {
        en: 'An angle measuring 125° is classified as:',
        ne: '125° नाप भएको कोण कुन प्रकारको हो?'
      },
      options: [
        { en: 'Acute Angle', ne: 'न्यून कोण (Acute Angle)' },
        { en: 'Right Angle', ne: 'समकोण (Right Angle)' },
        { en: 'Obtuse Angle', ne: 'अधिक कोण (Obtuse Angle)' },
        { en: 'Zero Angle', ne: 'शून्य कोण (Zero Angle)' }
      ],
      correctIndex: 2,
      hint: {
        en: '125° is greater than 90° and less than 180°.',
        ne: '125° भनेको 90° भन्दा ठूलो र 180° भन्दा सानो हो।'
      },
      explanation: {
        en: 'Angles between 90° and 180° are Obtuse Angles.',
        ne: '90° र 180° बीचका कोणहरू अधिक कोण (Obtuse Angle) हुन्।'
      }
    },
    {
      id: 'la-q3',
      type: 'number',
      prompt: {
        en: 'Find the complement of a 42° angle (in °).',
        ne: '42° कोणको पूरक कोण (complement) कति डिग्री हुन्छ?'
      },
      answer: 48,
      unit: '°',
      hint: {
        en: 'Complementary angles add up to 90°.',
        ne: 'पूरक कोणहरूको योग 90° हुन्छ।'
      },
      explanation: {
        en: '90° - 42° = 48°.',
        ne: '90° - 42° = 48° हुन्छ।'
      }
    },
    {
      id: 'la-q4',
      type: 'number',
      prompt: {
        en: 'Angles on a straight line add up to 180°. If one angle is 65°, what is the adjacent angle (in °)?',
        ne: 'सिधा रेखामा बनेका कोणहरूको योग 180° हुन्छ। एउटा कोण 65° भए सँगैको कोण कति डिग्री हुन्छ?'
      },
      answer: 115,
      unit: '°',
      hint: {
        en: 'Subtract 65° from 180°.',
        ne: '180° बाट 65° घटाउनुहोस्।'
      },
      explanation: {
        en: '180° - 65° = 115°.',
        ne: '180° - 65° = 115° हुन्छ।'
      }
    },
    {
      id: 'la-q5',
      type: 'mcq',
      prompt: {
        en: 'Which tool is used to measure angles in degrees?',
        ne: 'डिग्रीमा कोण नाप्न कुन उपकरण प्रयोग गरिन्छ?'
      },
      options: [
        { en: 'Ruler', ne: 'रुलर (Ruler)' },
        { en: 'Compass', ne: 'कम्पास (Compass)' },
        { en: 'Protractor', ne: 'प्रोट्र्याक्टर (Protractor)' },
        { en: 'Balance Scale', ne: 'तराजु (Balance Scale)' }
      ],
      correctIndex: 2,
      hint: {
        en: 'It is a half-circle marked from 0° to 180°.',
        ne: 'यो 0° देखि 180° सम्म अंकित अर्धवृत्त हो।'
      },
      explanation: {
        en: 'A Protractor measures angles in degrees.',
        ne: 'प्रोट्र्याक्टरले कोणलाई डिग्रीमा नाप्छ।'
      }
    }
  ]
};
