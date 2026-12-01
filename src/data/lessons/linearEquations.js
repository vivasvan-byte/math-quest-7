import { drawStickman, lerp, easeInOut } from '../../engine/stickman.js';
import {
  drawBalanceScale,
  drawFormulaBoard,
  computeScalePhysics
} from '../../engine/mathObjects.js';
import { drawNumberLine } from '../../engine/mathTools.js';
import { t, loc } from '../../i18n/translations.js';

export const linearEquationsLesson = {
  id: 'linear-equations',
  chapterId: 10,
  title: {
    en: 'Linear Equations (x + 3 = 7)',
    ne: 'रेखीय समीकरण (x + 3 = 7)'
  },
  summary: {
    en: 'Solve equations using an animated balance scale with positive and negative weights while keeping both sides equal.',
    ne: 'सकारात्मक र नकारात्मक तौल प्रयोग गरी सन्तुलित तराजुबाट रेखीय समीकरण हल गर्न सिक्नुहोस्।'
  },
  keyFormulas: [
    'x + 3 = 7  ⇒  x = 4',
    'x - 2 = 3  ⇒  x = 5'
  ],
  formulaSteps: [
    {
      label: { en: 'Step 1: Real-life balance puzzle', ne: 'चरण १: तराजु समीकरण' },
      math: 'x + 3 = 7'
    },
    {
      label: { en: 'Step 2: Never change only one side', ne: 'चरण २: एक पक्ष मात्र नफेर्नुहोस्' },
      math: 'Left = Right keeps "=" true'
    },
    {
      label: { en: 'Step 3: Subtract 3 from BOTH sides', ne: 'चरण ३: दुवै पक्षबाट 3 घटाउनुहोस्' },
      math: 'x + 3 - 3 = 7 - 3  ⇒  x = 4'
    },
    {
      label: { en: 'Step 4: Negative weights (zero pairs)', ne: 'चरण ४: नकारात्मक (-1) तौल नियम' },
      math: 'x - 2 = 3  ⇒  x - 2 + 2 = 3 + 2  ⇒  x = 5'
    },
    {
      label: { en: 'Step 5: Check your answer', ne: 'चरण ५: उत्तर जाँच' },
      math: '4 + 3 = 7  ✓   |   5 - 2 = 3  ✓'
    }
  ],
  scenes: [
    {
      title: { en: '1. Real-Life Mystery Box Puzzle', ne: '१. वास्तविक जीवनको अज्ञात बाकस समस्या' },
      duration: 5.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.50);
        const baseY = Math.round(height * 0.78);

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 1,
          leftUnits: 3,
          rightUnits: 7,
          xValue: 4,
          tiltAngle: 0
        });

        const walk = easeInOut(Math.min(1, p / 0.65));
        drawStickman(ctx, {
          role: 'teacher',
          x: lerp(55, cx - 220, walk),
          y: baseY,
          facing: 1,
          action: p < 0.65 ? 'carry' : 'point',
          phase: time * 3.2,
          target: { x: cx - 120, y: baseY - 120 },
          carryObject: p < 0.65 ? { type: 'weight', label: 'x' } : null,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Mystery box x plus 3 blocks balances 7 blocks: x + 3 = 7!',
            ne: 'बाकस x र 3 वटा एकाइले 7 एकाइ सन्तुलन गर्छ: x + 3 = 7!'
          }, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'student',
          x: cx + 215,
          y: baseY,
          facing: -1,
          action: 'think',
          phase: time * 2.5,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p > 0.4 ? loc({
            en: 'How can we find the exact weight of box x?',
            ne: 'हामी बाकस x को वास्तविक तौल कसरी पत्ता लगाउने?'
          }, lang) : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '2. Mistake: Removing from One Side Only', ne: '२. गल्ती: एक पक्षबाट मात्र हटाउँदा' },
      duration: 5.8,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.50);
        const baseY = Math.round(height * 0.78);

        // Student removes 3 from left only at p > 0.35 -> scale tilts down on right!
        const removedLeft = p > 0.35 ? 3 : 0;
        const leftUnitsNow = 3 - removedLeft;
        const physics = computeScalePhysics({ leftXCount: 1, leftUnits: leftUnitsNow, rightUnits: 7, xValue: 4 });
        const tilt = p > 0.35 ? lerp(0, physics.targetTilt, easeInOut(Math.min(1, (p - 0.35) * 3))) : 0;

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 1,
          leftUnits: leftUnitsNow,
          rightUnits: 7,
          xValue: 4,
          tiltAngle: tilt
        });

        drawStickman(ctx, {
          role: 'student',
          x: cx + 210,
          y: baseY,
          facing: -1,
          action: p < 0.35 ? 'pickup' : 'confused',
          phase: time * 3,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'right',
          speech: p < 0.35
            ? loc({ en: 'Let me take 3 off the left pan only!', ne: 'म बायाँ पल्लाबाट मात्र 3 हटाउँछु!' }, lang)
            : loc({ en: 'Whoa! The scale tilted! It is not equal now!', ne: 'अरे! तराजु ढल्कियो! अब बराबर रहेन!' }, lang),
          canvasWidth: width
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 220,
          y: baseY,
          facing: 1,
          action: 'point',
          phase: time * 2,
          target: { x: cx, y: baseY - 175 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: p > 0.45 ? loc({
            en: 'To keep "=" true, we must remove the SAME weight from BOTH sides!',
            ne: '"=" बराबर राख्न दुवै पल्लाबाट उति नै तौल हटाउनुपर्छ!'
          }, lang) : '',
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '3. Subtract 3 from Both Sides', ne: '३. दुवै पक्षबाट 3 घटाउने' },
      duration: 6.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.46);
        const baseY = Math.round(height * 0.78);
        const crossCount = Math.min(3, Math.floor(p * 4.2));

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 1,
          leftUnits: 3,
          rightUnits: 7,
          xValue: 4,
          tiltAngle: 0,
          crossedLeftUnits: crossCount,
          crossedRightUnits: crossCount
        });

        const boardX = Math.min(width - 265, cx + 160);
        drawFormulaBoard(ctx, boardX, 55, 245, 'Balanced Subtraction', [
          'x + 3 = 7',
          'x + 3 - 3 = 7 - 3',
          `Removed ${crossCount} from each side`,
          crossCount === 3 ? 'x = 4' : 'Keep equal!'
        ], Math.min(4, Math.floor(p * 4.5) + 1));

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 215,
          y: baseY,
          facing: 1,
          action: crossCount < 3 ? 'pickup' : 'celebrate',
          phase: time * 3,
          carryObject: crossCount < 3 ? { type: 'weight', label: '+1' } : null,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: crossCount < 3
            ? loc({
                en: `Removing ${crossCount} block(s) from left AND right keeps it level!`,
                ne: `बायाँ र दायाँ दुवैबाट ${crossCount} एकाइ हटाउँदा तराजु सन्तुलित रहन्छ!`
              }, lang)
            : loc({ en: 'Only x remains on left, and 4 on right: x = 4!', ne: 'बायाँमा x मात्र र दायाँमा 4 बाँकी छ: x = 4!' }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '4. Positive & Negative Weights (x - 2 = 3)', ne: '४. धनात्मक र ऋणात्मक तौल (x - 2 = 3)' },
      duration: 6.5,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.46);
        const baseY = Math.round(height * 0.72);
        const addPos = p > 0.45;

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 1,
          leftUnits: addPos ? 0 : -2,
          rightUnits: addPos ? 5 : 3,
          xValue: 5,
          tiltAngle: 0
        });

        drawNumberLine(ctx, Math.round(width * 0.22), height - 34, Math.round(width * 0.56), {
          min: -4,
          max: 7,
          jumpFrom: 3,
          jumpTo: 5,
          highlightValue: addPos ? 5 : 3,
          label: 'Number Line: +2 cancels -2 (zero pair)'
        });

        const boardX = Math.min(width - 265, cx + 160);
        drawFormulaBoard(ctx, boardX, 45, 245, 'Negative Weights', [
          'x - 2 = 3',
          'Add +2 to both sides:',
          'x - 2 + 2 = 3 + 2',
          'x = 5'
        ], addPos ? 4 : 2);

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 215,
          y: baseY,
          facing: 1,
          action: addPos ? 'celebrate' : 'point',
          phase: time * 2.5,
          target: { x: cx - 120, y: baseY - 100 },
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: addPos
            ? loc({ en: '+2 cancels -2 (zero pair!), leaving x = 5!', ne: '+2 ले -2 लाई काट्छ (शून्य जोडी!), त्यसैले x = 5!' }, lang)
            : loc({ en: 'Negative (-1) blocks pull down? Add +2 to BOTH sides!', ne: 'ऋणात्मक (-1) हटाउन दुवै पक्षमा +2 थप्नुहोस्!' }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '5. Practical Example & Verification', ne: '५. व्यावहारिक उदाहरण र जाँच' },
      duration: 5.0,
      render(ctx, { width, height, t: p, time, lang }) {
        const cx = Math.round(width * 0.46);
        const baseY = Math.round(height * 0.78);

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 0,
          leftUnits: 7,
          rightUnits: 7,
          xValue: 4,
          tiltAngle: 0
        });

        const boardX = Math.min(width - 265, cx + 160);
        const lines = [
          'Equation: x + 3 = 7',
          'Step: x = 7 - 3 = 4',
          'Check: 4 + 3 = 7  ✓'
        ];
        const exact = p * lines.length;
        drawFormulaBoard(ctx, boardX, 55, 245, 'Step-by-Step Check', lines, Math.min(3, Math.floor(exact) + 1), exact - Math.floor(exact));

        drawStickman(ctx, {
          role: 'student',
          x: cx - 210,
          y: baseY,
          facing: 1,
          action: 'celebrate',
          phase: time * 3,
          speakerTag: t(lang, 'studentTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Putting x = 4 back gives 4 + 3 = 7! Both sides match!',
            ne: 'x = 4 राख्दा 4 + 3 = 7 हुन्छ! दुवै पक्ष मिल्यो!'
          }, lang),
          canvasWidth: width
        });
      }
    },
    {
      title: { en: '6. Solve Equations Yourself!', ne: '६. आफैँ समीकरण हल गर्नुहोस्!' },
      duration: 4.0,
      render(ctx, { width, height, time, lang }) {
        const cx = Math.round(width * 0.50);
        const baseY = Math.round(height * 0.78);

        drawBalanceScale(ctx, cx, baseY, {
          leftXCount: 1,
          leftUnits: 3,
          rightUnits: 7,
          xValue: 4,
          tiltAngle: 0
        });

        drawStickman(ctx, {
          role: 'teacher',
          x: cx - 220,
          y: baseY,
          facing: 1,
          action: 'celebrate',
          phase: time * 3,
          speakerTag: t(lang, 'teacherTag'),
          bubbleSide: 'left',
          speech: loc({
            en: 'Open "Interactive Experiment" to test +1 and -1 weights yourself!',
            ne: '+1 र -1 तौल आफैँ प्रयोग गर्न "अन्तरक्रियात्मक प्रयोग" खोल्नुहोस्!'
          }, lang),
          canvasWidth: width
        });
      }
    }
  ],
  interactive: {
    instructions: {
      en: 'Choose an equation and add/remove +1 or -1 weights on both pans (or click pans directly) to isolate x while keeping the scale level!',
      ne: 'समीकरण छान्नुहोस् र तराजु बराबर राख्दै x एक्लै पार्न दुवै पल्लामा +1 वा -1 तौल थप्नुहोस्/हटाउनुहोस्!'
    },
    createInitialState() {
      return {
        presetId: 'eq1',
        xValue: 4,
        leftXCount: 1,
        leftUnits: 3,
        rightUnits: 7,
        currentTilt: 0,
        geometry: null
      };
    },
    presets: [
      { id: 'eq1', label: 'x + 3 = 7', xValue: 4, leftXCount: 1, leftUnits: 3, rightUnits: 7 },
      { id: 'eq2', label: 'x - 2 = 3', xValue: 5, leftXCount: 1, leftUnits: -2, rightUnits: 3 },
      { id: 'eq3', label: 'x + 4 = 2', xValue: -2, leftXCount: 1, leftUnits: 4, rightUnits: 2 },
      { id: 'eq4', label: '2x + 1 = 7', xValue: 3, leftXCount: 2, leftUnits: 1, rightUnits: 7 }
    ],
    render(ctx, { width, height, time, state, lang }) {
      const cx = Math.round(width * 0.46);
      const baseY = Math.round(height * 0.72);
      state.geometry = { cx, baseY };

      const physics = computeScalePhysics({
        leftXCount: state.leftXCount,
        leftUnits: state.leftUnits,
        rightUnits: state.rightUnits,
        xValue: state.xValue
      });
      state.currentTilt += (physics.targetTilt - state.currentTilt) * 0.14;

      drawBalanceScale(ctx, cx, baseY, {
        leftXCount: state.leftXCount,
        leftUnits: state.leftUnits,
        rightUnits: state.rightUnits,
        xValue: state.xValue,
        tiltAngle: state.currentTilt
      });

      const isSolved = physics.isBalanced && state.leftUnits === 0 && state.leftXCount === 1;
      const solvedMulti = physics.isBalanced && state.leftUnits === 0 && state.leftXCount > 1;

      drawNumberLine(ctx, Math.round(width * 0.20), height - 34, Math.round(width * 0.56), {
        min: -6,
        max: 8,
        highlightValue: isSolved ? state.rightUnits : solvedMulti ? state.rightUnits / state.leftXCount : null,
        label: isSolved ? `Solution on Number Line: x = ${state.rightUnits}` : 'Number Line (-6 to +8)'
      });

      const fmtUnit = (u) => (u > 0 ? ` + ${u}` : u < 0 ? ` - ${Math.abs(u)}` : '');
      const leftText = `${state.leftXCount === 1 ? 'x' : state.leftXCount + 'x'}${fmtUnit(state.leftUnits)}`;
      const boardX = Math.min(width - 265, cx + 160);
      const lines = [
        `Left: ${leftText}`,
        `Right: ${state.rightUnits}`,
        physics.isBalanced ? 'Status: BALANCED (=)' : physics.leftWeight > physics.rightWeight ? 'Left pan heavier (>)' : 'Right pan heavier (<)',
        isSolved ? `Solved! x = ${state.rightUnits}` : solvedMulti ? `x = ${state.rightUnits / state.leftXCount}` : 'Keep both pans equal!'
      ];
      drawFormulaBoard(ctx, boardX, 46, 245, 'Interactive Scale', lines, lines.length);

      drawStickman(ctx, {
        role: 'student',
        x: cx - 215,
        y: baseY,
        facing: 1,
        action: isSolved || solvedMulti ? 'celebrate' : physics.isBalanced ? 'point' : 'confused',
        phase: time * 2.5,
        target: { x: cx, y: baseY - 140 },
        speakerTag: t(lang, 'studentTag'),
        bubbleSide: 'left',
        speech: isSolved
          ? loc({ en: `Awesome! x = ${state.rightUnits} is solved and balanced!`, ne: `स्याबास! x = ${state.rightUnits} सही र सन्तुलित छ!` }, lang)
          : solvedMulti
            ? loc({ en: `${state.leftXCount}x = ${state.rightUnits}, so x = ${state.rightUnits / state.leftXCount}!`, ne: `${state.leftXCount}x = ${state.rightUnits}, त्यसैले x = ${state.rightUnits / state.leftXCount}!` }, lang)
            : physics.isBalanced
              ? loc({ en: 'Scale is level! Cancel units on left & do the same on right.', ne: 'तराजु बराबर छ! दुवै पल्लामा उति नै परिवर्तन गर्नुहोस्।' }, lang)
              : loc({ en: 'Tilted! Adjust the other pan to restore balance.', ne: 'ढल्कियो! सन्तुलन मिलाउन अर्को पल्ला मिलाउनुहोस्।' }, lang),
        canvasWidth: width
      });
    },
    onPointer(type, pos, state) {
      if (type !== 'down' || !state.geometry) return;
      const { cx, baseY } = state.geometry;
      if (pos.y > baseY - 170 && pos.y < baseY + 10) {
        if (pos.x >= cx - 210 && pos.x < cx - 30) {
          if (state.leftUnits > 0) state.leftUnits -= 1;
          else if (state.leftUnits < 0) state.leftUnits += 1;
        } else if (pos.x > cx + 30 && pos.x <= cx + 210) {
          if (state.rightUnits > 0) state.rightUnits -= 1;
          else if (state.rightUnits < 0) state.rightUnits += 1;
        }
      }
    }
  },
  practice: [
    {
      id: 'le-p1',
      type: 'number',
      prompt: {
        en: 'Solve for x:   x + 5 = 12',
        ne: 'x को मान निकाल्नुहोस्:   x + 5 = 12'
      },
      svgDiagram: `<svg viewBox="0 0 240 100" width="220" height="90"><line x1="30" y1="65" x2="210" y2="65" stroke="#111" stroke-width="4"/><polygon points="120,65 108,88 132,88" fill="#eee" stroke="#111" stroke-width="2"/><text x="65" y="52" text-anchor="middle" font-size="16" font-weight="bold">x + 5</text><text x="175" y="52" text-anchor="middle" font-size="16" font-weight="bold">12</text></svg>`,
      answer: 7,
      hint: {
        en: 'Subtract 5 from both sides: x + 5 - 5 = 12 - 5.',
        ne: 'दुवै पक्षबाट 5 घटाउनुहोस्: x + 5 - 5 = 12 - 5।'
      },
      explanation: {
        en: 'x = 12 - 5 = 7. Check: 7 + 5 = 12.',
        ne: 'x = 12 - 5 = 7 हुन्छ। जाँच: 7 + 5 = 12।'
      }
    },
    {
      id: 'le-p2',
      type: 'number',
      prompt: {
        en: 'Solve for x:   x - 4 = 9',
        ne: 'x को मान निकाल्नुहोस्:   x - 4 = 9'
      },
      answer: 13,
      hint: {
        en: 'Add 4 to both sides to cancel -4.',
        ne: '-4 हटाउन दुवै पक्षमा +4 जोड्नुहोस्।'
      },
      explanation: {
        en: 'x - 4 + 4 = 9 + 4, so x = 13.',
        ne: 'x - 4 + 4 = 9 + 4, त्यसैले x = 13 हुन्छ।'
      }
    },
    {
      id: 'le-p3',
      type: 'mcq',
      prompt: {
        en: 'To solve x + 6 = 10 on a balance scale, what must you do to BOTH sides?',
        ne: 'सन्तुलित तराजुमा x + 6 = 10 हल गर्न दुवै पक्षमा के गर्नुपर्छ?'
      },
      options: [
        { en: 'Add 6', ne: '6 जोड्ने' },
        { en: 'Subtract 6', ne: '6 घटाउने' },
        { en: 'Multiply by 6', ne: '6 ले गुणन गर्ने' },
        { en: 'Subtract 10', ne: '10 घटाउने' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Undo +6 to isolate x on the left side.',
        ne: 'x लाई एक्लै पार्न +6 को उल्टो कार्य गर्नुहोस्।'
      },
      explanation: {
        en: 'Subtracting 6 from both sides gives x + 6 - 6 = 10 - 6, so x = 4.',
        ne: 'दुवै पक्षबाट 6 घटाउँदा x = 10 - 6 = 4 प्राप्त हुन्छ।'
      }
    },
    {
      id: 'le-p4',
      type: 'number',
      prompt: {
        en: 'Solve for x (negative answer possible):   x + 5 = 2',
        ne: 'x को मान निकाल्नुहोस्:   x + 5 = 2'
      },
      answer: -3,
      hint: {
        en: 'Subtract 5 from both sides: 2 - 5 = ?',
        ne: 'दुवै पक्षबाट 5 घटाउनुहोस्: 2 - 5 = ?'
      },
      explanation: {
        en: 'x = 2 - 5 = -3. Check: -3 + 5 = 2.',
        ne: 'x = 2 - 5 = -3 हुन्छ। जाँच: -3 + 5 = 2।'
      }
    }
  ],
  quiz: [
    {
      id: 'le-q1',
      type: 'number',
      prompt: {
        en: 'What is the value of x in the equation x + 3 = 7?',
        ne: 'समीकरण x + 3 = 7 मा x को मान कति हुन्छ?'
      },
      answer: 4,
      hint: {
        en: 'Subtract 3 from 7.',
        ne: '7 बाट 3 घटाउनुहोस्।'
      },
      explanation: {
        en: 'x = 7 - 3 = 4.',
        ne: 'x = 7 - 3 = 4 हुन्छ।'
      }
    },
    {
      id: 'le-q2',
      type: 'number',
      prompt: {
        en: 'Solve for x:   x + 8 = 15',
        ne: 'x को मान निकाल्नुहोस्:   x + 8 = 15'
      },
      answer: 7,
      hint: {
        en: 'Subtract 8 from both sides.',
        ne: 'दुवै पक्षबाट 8 घटाउनुहोस्।'
      },
      explanation: {
        en: 'x = 15 - 8 = 7. Check: 7 + 8 = 15.',
        ne: 'x = 15 - 8 = 7 हुन्छ। जाँच: 7 + 8 = 15।'
      }
    },
    {
      id: 'le-q3',
      type: 'mcq',
      prompt: {
        en: 'If a balance scale is level and you remove 4 kg from the left pan, what must you do to the right pan?',
        ne: 'तराजु बराबर छ र तपाईंले बायाँ पल्लाबाट 4 kg हटाउनुभयो भने दायाँ पल्लामा के गर्नुपर्छ?'
      },
      options: [
        { en: 'Add 4 kg to the right pan', ne: 'दायाँ पल्लामा 4 kg थप्ने' },
        { en: 'Remove 4 kg from the right pan', ne: 'दायाँ पल्लाबाट 4 kg हटाउने' },
        { en: 'Do nothing', ne: 'केही नगर्ने' },
        { en: 'Double the right pan', ne: 'दायाँ पल्ला दोब्बर गर्ने' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Both sides must change by the exact same amount to stay equal.',
        ne: 'सन्तुलन कायम राख्न दुवै पक्षमा उति नै परिवर्तन गर्नुपर्छ।'
      },
      explanation: {
        en: 'Removing 4 kg from both pans keeps the scale balanced.',
        ne: 'दुवै पल्लाबाट 4 kg हटाउँदा मात्र तराजु सन्तुलित रहन्छ।'
      }
    },
    {
      id: 'le-q4',
      type: 'number',
      prompt: {
        en: 'Solve for m:   m - 6 = 5',
        ne: 'm को मान निकाल्नुहोस्:   m - 6 = 5'
      },
      answer: 11,
      hint: {
        en: 'Add 6 to both sides.',
        ne: 'दुवै पक्षमा 6 जोड्नुहोस्।'
      },
      explanation: {
        en: 'm = 5 + 6 = 11. Check: 11 - 6 = 5.',
        ne: 'm = 5 + 6 = 11 हुन्छ। जाँच: 11 - 6 = 5।'
      }
    },
    {
      id: 'le-q5',
      type: 'mcq',
      prompt: {
        en: 'Which value of x makes 3x + 1 = 10 true?',
        ne: 'कुन x को मानले 3x + 1 = 10 लाई सत्य बनाउँछ?'
      },
      options: [
        { en: 'x = 2', ne: 'x = 2' },
        { en: 'x = 3', ne: 'x = 3' },
        { en: 'x = 4', ne: 'x = 4' },
        { en: 'x = 9', ne: 'x = 9' }
      ],
      correctIndex: 1,
      hint: {
        en: 'Subtract 1 from both sides to get 3x = 9, then divide by 3.',
        ne: 'पहिले 1 घटाएर 3x = 9 बनाउनुहोस्, अनि 3 ले भाग गर्नुहोस्।'
      },
      explanation: {
        en: '3x + 1 = 10 → 3x = 9 → x = 3.',
        ne: '3x + 1 = 10 → 3x = 9 → x = 3 हुन्छ।'
      }
    }
  ]
};
