import { buildTemplatedLesson } from '../lessonTemplates.js';

function qNum(id, enP, neP, ans, enH, neH, enE, neE, unit = '') {
  return {
    id, type: 'number',
    prompt: { en: enP, ne: neP },
    answer: ans,
    ...(unit ? { unit } : {}),
    hint: { en: enH, ne: neH },
    explanation: { en: enE, ne: neE }
  };
}

function qMcq(id, enP, neP, opts, idx, enH, neH, enE, neE) {
  return {
    id, type: 'mcq',
    prompt: { en: enP, ne: neP },
    options: opts.map(([en, ne]) => ({ en, ne })),
    correctIndex: idx,
    hint: { en: enH, ne: neH },
    explanation: { en: enE, ne: neE }
  };
}

export const CH10_TO_15_LESSONS = [
  // Ch 10.2: Linear Word Problems & Two-Step Equations
  buildTemplatedLesson({
    id: 'linear-word-problems',
    chapterId: 10,
    title: { en: 'Two-Step & Word Problems', ne: 'दुई-चरणीय र शाब्दिक समीकरण' },
    summary: { en: 'Translate word problems into equations like 2x + 1 = 7 and solve step by step.', ne: 'शाब्दिक प्रश्नलाई 2x + 1 = 7 जस्तो समीकरणमा बदलेर हल गर्नुहोस्।' },
    visualType: 'balance',
    keyFormulas: ['ax + b = c  ⇒  ax = c - b  ⇒  x = (c - b)/a', 'Always undo + / - before × / ÷'],
    formulaSteps: [
      { label: { en: 'Read & let unknown = x', ne: 'अज्ञातलाई x मान्ने' }, math: 'Twice a number + 1 = 7' },
      { label: { en: 'Write equation', ne: 'समीकरण बनाउने' }, math: '2x + 1 = 7' },
      { label: { en: 'Subtract 1 from both sides', ne: 'दुवैबाट 1 घटाउने' }, math: '2x = 7 - 1 = 6' },
      { label: { en: 'Divide both sides by 2', ne: 'दुवैलाई 2 ले भाग' }, math: 'x = 6 ÷ 2 = 3' }
    ],
    story: {
      baseState: { leftXCount: 2, leftUnits: 1, rightUnits: 7, xValue: 3 },
      introTeacher: { en: 'Two identical mystery boxes plus 1 kg balance 7 kg: 2x + 1 = 7!', ne: 'दुई उस्तै बाकस र 1 kg ले 7 kg सन्तुलन गर्छ: 2x + 1 = 7!' },
      introStudent: { en: 'Should I divide by 2 first or subtract 1 first?', ne: 'पहिले 2 ले भाग गर्ने कि पहिले 1 घटाउने?' },
      mistakeStudent: { en: 'Divide 7 by 2 first ⇒ 3.5?', ne: 'पहिले 7 लाई 2 ले भाग गर्दा 3.5?' },
      fixTeacher: { en: 'Remove the loose +1 block first! 2x = 6, then split into 2 equal boxes: x = 3!', ne: 'पहिले अलग्गै +1 हटाउनुहोस्! 2x = 6, अनि २ भाग गर्दा x = 3!' },
      visualExplain: { en: 'Two x-boxes on left equal 6 blocks after removing 1 from each pan.', ne: 'दुवैबाट 1 हटाएपछि २ वटा x-बाकस बराबर 6 एकाइ हुन्छ।' },
      formulaExplain: { en: 'Undo addition/subtraction first, then undo multiplication/division.', ne: 'पहिले जोड/घटाउ हटाउनुहोस्, अनि गुणन/भाग।' },
      exampleLines: ['2x + 1 = 7', '2x = 6', 'x = 3'],
      exampleStudent: { en: 'Check: 2(3) + 1 = 7! Easy!', ne: 'जाँच: 2(3) + 1 = 7! सजिलो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change x-value and constant to test balanced two-step equations.', ne: 'x र अचर मान बदलेर सन्तुलित समीकरण हेर्नुहोस्।' },
      initialState: { leftXCount: 2, leftUnits: 1, rightUnits: 7, xValue: 3 },
      controls: [
        { type: 'range', key: 'xValue', label: { en: 'x value', ne: 'x को मान' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'leftUnits', label: { en: '+b', ne: '+b' }, min: 0, max: 4, step: 1 }
      ],
      formatReadout: (s) => {
        const rhs = 2 * s.xValue + s.leftUnits;
        s.rightUnits = rhs;
        return [`Equation: 2x + ${s.leftUnits} = ${rhs}`, `Solution: x = ${s.xValue}`];
      }
    },
    practice: [
      qNum('lw-p1', 'Solve: 2x + 3 = 11', 'हल गर्नुहोस्: 2x + 3 = 11', 4, 'Subtract 3 first: 2x = 8.', 'पहिले 3 घटाउनुहोस्: 2x = 8।', '2x = 8 ⇒ x = 4.', 'x = 4 हुन्छ।'),
      qNum('lw-p2', '3 times a number minus 2 equals 13. Find the number.', 'कुनै संख्याको ३ गुणाबाट 2 घटाउँदा 13 हुन्छ। संख्या कति?', 5, 'Write 3x - 2 = 13.', '3x - 2 = 13 लेख्नुहोस्।', '3x = 15 ⇒ x = 5.', 'x = 5 हुन्छ।'),
      qNum('lw-p3', 'Solve: 4x - 5 = 15', 'हल गर्नुहोस्: 4x - 5 = 15', 5, 'Add 5 to both sides: 4x = 20.', 'दुवैमा 5 जोड्नुहोस्: 4x = 20।', 'x = 20 ÷ 4 = 5.', 'x = 5 हुन्छ।')
    ],
    quiz: [
      qNum('lw-q1', 'Solve: 3x + 2 = 14', 'हल गर्नुहोस्: 3x + 2 = 14', 4, '3x = 12.', '3x = 12।', 'x = 12 ÷ 3 = 4.', 'x = 4।'),
      qNum('lw-q2', 'Solve: 5x - 5 = 20', 'हल गर्नुहोस्: 5x - 5 = 20', 5, '5x = 25.', '5x = 25।', 'x = 25 ÷ 5 = 5.', 'x = 5।'),
      qNum('lw-q3', 'The sum of x and 2x is 18. Find x.', 'x र 2x को योगफल 18 भए x कति?', 6, '3x = 18.', '3x = 18।', 'x = 18 ÷ 3 = 6.', 'x = 6।'),
      qNum('lw-q4', 'Perimeter of a square is 4x = 28 cm. Find side x.', 'वर्गको परिधि 4x = 28 cm भए भुजा x कति?', 7, '28 ÷ 4.', '28 ÷ 4।', 'x = 7 cm.', 'x = 7 cm।', 'cm'),
      qMcq('lw-q5', 'Which equation matches "Twice a number plus 5 equals 19"?', '"संख्याको दोब्बरमा 5 जोड्दा 19 हुन्छ" को समीकरण कुन हो?', [['2 + 5x = 19', '2 + 5x = 19'], ['2x + 5 = 19', '2x + 5 = 19'], ['x + 5 = 19', 'x + 5 = 19'], ['2x - 5 = 19', '2x - 5 = 19']], 1, 'Twice x is 2x.', 'दोब्बर भन्नाले 2x।', '2x + 5 = 19.', '2x + 5 = 19 हो।')
    ]
  }),

  // Ch 11.2: Pairs of Angles & Parallel Lines
  buildTemplatedLesson({
    id: 'angle-pairs-parallel',
    chapterId: 11,
    title: { en: 'Pairs of Angles & Parallel Lines', ne: 'कोणका जोडी र समानान्तर रेखा' },
    summary: { en: 'Master complementary, supplementary, vertically opposite, corresponding, and alternate angles.', ne: 'पूरक, सम्पूरक, शीर्षाभिमुख, संगत र एकान्तर कोण सिक्नुहोस्।' },
    visualType: 'angles',
    keyFormulas: ['Complementary: a + b = 90°', 'Supplementary: a + b = 180°,  Vertically Opposite: equal'],
    formulaSteps: [
      { label: { en: 'Complementary pair', ne: 'पूरक कोण जोडी' }, math: 'a + b = 90°' },
      { label: { en: 'Supplementary pair (linear)', ne: 'सम्पूरक कोण जोडी' }, math: 'a + b = 180°' },
      { label: { en: 'Vertically opposite angles', ne: 'शीर्षाभिमुख कोण' }, math: 'Opposite angles are EQUAL' },
      { label: { en: 'Parallel lines + transversal', ne: 'समानान्तर र छेदक रेखा' }, math: 'Corresponding = Alternate = Equal' }
    ],
    story: {
      baseState: { angleDeg: 60 },
      demoState: { angleDeg: 120 },
      introTeacher: { en: 'Two angles on a straight line form a Supplementary Linear Pair summing to 180°!', ne: 'सिधा रेखामा बनेका दुई कोणको योग 180° हुन्छ (सम्पूरक जोडी)!' },
      introStudent: { en: 'Wait, do complementary angles add to 180° too?', ne: 'के पूरक कोणको योग पनि 180° हुन्छ?' },
      mistakeStudent: { en: 'Complementary = 180°?', ne: 'पूरक = 180°?' },
      fixTeacher: { en: 'Remember C comes before S: Complementary = 90° (Corner), Supplementary = 180° (Straight)!', ne: 'C (90° समकोण) र S (180° सरल रेखा) सम्झनुहोस्: पूरक = 90°, सम्पूरक = 180°!' },
      visualExplain: { en: 'Move the ray: whatever angle you make, 180° - θ is its supplement.', ne: 'किरण घुमाउँदा θ र 180° - θ ले सिधा रेखा पूरा गर्छन्।' },
      formulaExplain: { en: 'When two lines cross, vertically opposite angles are always equal.', ne: 'दुई रेखा काटिँदा आमनेसामनेका शीर्षाभिमुख कोण बराबर हुन्छन्।' },
      exampleLines: ['θ = 65°', 'Complement = 90° - 65° = 25°', 'Supplement = 180° - 65° = 115°'],
      exampleStudent: { en: 'C for 90° Corner, S for 180° Straight!', ne: 'पूरक = 90°, सम्पूरक = 180°! कहिल्यै बिर्सन्नँ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Rotate angle θ to inspect its Complement and Supplement live.', ne: 'कोण θ घुमाएर पूरक र सम्पूरक मान हेर्नुहोस्।' },
      initialState: { angleDeg: 55 },
      controls: [{ type: 'range', key: 'angleDeg', label: { en: 'Angle θ', ne: 'कोण θ' }, min: 10, max: 170, step: 5 }],
      formatReadout: (s) => [
        `θ = ${s.angleDeg}°`,
        s.angleDeg <= 90 ? `Complement = ${90 - s.angleDeg}°` : 'Complement = N/A',
        `Supplement = ${180 - s.angleDeg}°`
      ]
    },
    practice: [
      qNum('ap-p1', 'Find the supplement of 75°.', '75° को सम्पूरक कोण कति डिग्री हुन्छ?', 105, '180° - 75°.', '180° - 75°।', '180 - 75 = 105°.', '105° हुन्छ।', '°'),
      qNum('ap-p2', 'Find the complement of 28°.', '28° को पूरक कोण कति डिग्री हुन्छ?', 62, '90° - 28°.', '90° - 28°।', '90 - 28 = 62°.', '62° हुन्छ।', '°'),
      qMcq('ap-p3', 'Two crossing lines make a 50° angle. Its vertically opposite angle is:', 'दुई रेखा काटिँदा 50° कोण बन्यो। यसको शीर्षाभिमुख कोण कति?', [['40°', '40°'], ['50°', '50°'], ['130°', '130°'], ['180°', '180°']], 1, 'Vertically opposite angles are equal.', 'शीर्षाभिमुख कोण बराबर हुन्छन्।', 'It is also 50°.', '50° नै हुन्छ।')
    ],
    quiz: [
      qNum('ap-q1', 'Sum of complementary angles is:', 'पूरक कोणहरूको योग कति डिग्री हुन्छ?', 90, 'Right angle sum.', 'समकोण बराबर।', '90°.', '90°।', '°'),
      qNum('ap-q2', 'Sum of supplementary angles is:', 'सम्पूरक कोणहरूको योग कति डिग्री हुन्छ?', 180, 'Straight line sum.', 'सरल रेखा बराबर।', '180°.', '180°।', '°'),
      qNum('ap-q3', 'If two angles on a straight line are x and 125°, find x.', 'सिधा रेखामा x र 125° कोण भए x कति?', 55, '180 - 125.', '180 - 125।', 'x = 55°.', 'x = 55°।', '°'),
      qMcq('ap-q4', 'When a transversal cuts parallel lines, alternate interior angles are:', 'समानान्तर रेखालाई छेदकले काट्दा एकान्तर कोणहरू के हुन्छन्?', [['Equal', 'बराबर'], ['Sum to 90°', 'योग 90°'], ['Always 60°', 'सधैँ 60°'], ['Unequal', 'असमान']], 0, 'Z-shape angles on parallel lines.', 'समानान्तर रेखामा Z आकारका कोण।', 'Alternate interior angles are equal.', 'एकान्तर कोण बराबर हुन्छन्।'),
      qNum('ap-q5', 'An angle equals its own complement. What is it?', 'आफ्नो पूरक कोणसँग बराबर हुने कोण कति डिग्री हो?', 45, 'x + x = 90°.', 'x + x = 90°।', '2x = 90° ⇒ x = 45°.', '45°।', '°')
    ]
  }),

  // Ch 12.1: Triangles & Angle Sum
  buildTemplatedLesson({
    id: 'triangles-angles',
    chapterId: 12,
    title: { en: 'Triangles & 180° Angle Sum', ne: 'त्रिभुज र १८०° कोण योग नियम' },
    summary: { en: 'Classify triangles by sides/angles and verify the 180° interior angle sum.', ne: 'त्रिभुजका प्रकार र भित्री कोणहरूको योग 180° हुने नियम सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['∠A + ∠B + ∠C = 180°', 'Equilateral: all sides = & angles = 60°'],
    formulaSteps: [
      { label: { en: 'By sides', ne: 'भुजाका आधारमा' }, math: 'Equilateral (3=), Isosceles (2=), Scalene (0=)' },
      { label: { en: 'By angles', ne: 'कोणका आधारमा' }, math: 'Acute, Right (90°), Obtuse (>90°)' },
      { label: { en: 'Angle Sum Property', ne: 'कोण योग गुण' }, math: '∠A + ∠B + ∠C = 180°' },
      { label: { en: 'Find missing angle', ne: 'तेस्रो कोण निकाल्ने' }, math: '∠C = 180° - (∠A + ∠B)' }
    ],
    story: {
      baseState: { mode: 'triangle', a1: 60, a2: 70 },
      introTeacher: { en: 'Every triangle has 3 sides and 3 angles that ALWAYS add up to 180°!', ne: 'हरेक त्रिभुजका ३ भुजा र ३ कोण हुन्छन्, जसको योग सधैँ 180° हुन्छ!' },
      introStudent: { en: 'Can a triangle have two right angles (90° and 90°)?', ne: 'के त्रिभुजमा दुईवटा 90° कोण हुन सक्छन्?' },
      mistakeStudent: { en: '90° + 90° = 180°... wait!', ne: '90° + 90° = 180°... अरे!' },
      fixTeacher: { en: 'Then the third angle would be 0°! So a triangle can have at most ONE right angle!', ne: 'त्यसो भए त तेस्रो कोण 0° हुन्छ! त्यसैले बढीमा एउटा मात्र समकोण हुन्छ!' },
      visualExplain: { en: 'Look at the three corner angles: changing A and B adjusts C so the sum stays 180°.', ne: 'A र B बदल्दा C स्वतः बदलिन्छ ताकि योग सधैँ 180° रहोस्।' },
      formulaExplain: { en: 'Subtract the two known angles from 180° to find the third angle.', ne: 'तेस्रो कोण निकाल्न 180° बाट दुई कोणको योग घटाउनुहोस्।' },
      exampleLines: ['∠A = 50°, ∠B = 60°', 'Sum = 110°', '∠C = 180° - 110° = 70°'],
      exampleStudent: { en: '50° + 60° + 70° = 180°!', ne: '50° + 60° + 70° = 180°!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust two triangle angles to verify the third angle keeps the sum at 180°.', ne: 'दुई कोण बदलेर तेस्रो कोण र 180° योग जाँच्नुहोस्।' },
      initialState: { mode: 'triangle', a1: 60, a2: 70 },
      controls: [
        { type: 'range', key: 'a1', label: { en: '∠A', ne: '∠A' }, min: 20, max: 85, step: 5 },
        { type: 'range', key: 'a2', label: { en: '∠B', ne: '∠B' }, min: 20, max: 85, step: 5 }
      ],
      formatReadout: (s) => [`∠A=${s.a1}°, ∠B=${s.a2}°`, `∠C = ${180 - s.a1 - s.a2}° (Sum 180°)`]
    },
    practice: [
      qNum('tr-p1', 'Two angles of a triangle are 55° and 65°. Find the third angle.', 'त्रिभुजका दुई कोण 55° र 65° भए तेस्रो कोण कति?', 60, '180 - (55 + 65).', '180 - (55 + 65)।', '180 - 120 = 60°.', '60° हुन्छ।', '°'),
      qNum('tr-p2', 'What is each angle of an equilateral triangle?', 'समबाहु त्रिभुजको प्रत्येक कोण कति डिग्री हुन्छ?', 60, '180° ÷ 3.', '180° ÷ 3।', '180 ÷ 3 = 60°.', '60° हुन्छ।', '°'),
      qMcq('tr-p3', 'A triangle with 2 equal sides is called:', 'दुई भुजा बराबर भएको त्रिभुजलाई के भनिन्छ?', [['Scalene', 'विषमबाहु'], ['Isosceles', 'समद्विबाहु'], ['Equilateral', 'समबाहु'], ['Right', 'समकोण']], 1, 'Iso = equal legs.', 'समद्विबाहु = दुई भुजा बराबर।', 'Isosceles triangle has 2 equal sides.', 'समद्विबाहु त्रिभुजका दुई भुजा बराबर हुन्छन्।')
    ],
    quiz: [
      qNum('tr-q1', 'Sum of interior angles of a triangle is:', 'त्रिभुजका भित्री कोणको योगफल कति हुन्छ?', 180, 'Half of 360°.', '360° को आधा।', '180°.', '180°।', '°'),
      qNum('tr-q2', 'In a right triangle, one acute angle is 35°. Find the other acute angle.', 'समकोण त्रिभुजमा एक कोण 35° भए अर्को न्यून कोण कति?', 55, '90 - 35.', '90 - 35।', '180 - 90 - 35 = 55°.', '55°।', '°'),
      qMcq('tr-q3', 'Can sides 2 cm, 3 cm, 7 cm form a triangle?', 'के 2 cm, 3 cm, 7 cm भुजाले त्रिभुज बन्छ?', [['Yes', 'बन्छ'], ['No', 'बन्दैन'], ['Only right triangle', 'समकोण मात्र'], ['Only equilateral', 'समबाहु मात्र']], 1, 'Sum of two shorter sides must exceed longest side.', 'दुई साना भुजाको योग तेस्रोभन्दा ठूलो हुनुपर्छ।', '2 + 3 = 5 < 7, so No.', '2 + 3 = 5 < 7 भएकाले बन्दैन।'),
      qNum('tr-q4', 'An isosceles triangle has vertex angle 80°. Find each base angle.', 'समद्विबाहु त्रिभुजको शीर्ष कोण 80° भए आधार कोण कति?', 50, '(180 - 80) ÷ 2.', '(180 - 80) ÷ 2।', '100 ÷ 2 = 50°.', '50°।', '°'),
      qMcq('tr-q5', 'A triangle with all sides unequal is called:', 'सबै भुजा असमान भएको त्रिभुज कुन हो?', [['Equilateral', 'समबाहु'], ['Isosceles', 'समद्विबाहु'], ['Scalene', 'विषमबाहु'], ['Obtuse', 'अधिककोण']], 2, 'No sides equal.', 'कुनै भुजा बराबर नभएको।', 'Scalene triangle.', 'विषमबाहु त्रिभुज।')
    ]
  }),

  // Ch 12.2: Polygons
  buildTemplatedLesson({
    id: 'polygons-angles',
    chapterId: 12,
    title: { en: 'Polygons & Interior Angle Sum', ne: 'बहुभुज र भित्री कोण योग' },
    summary: { en: 'Explore quadrilaterals, pentagons, hexagons, and calculate interior angle sum (n - 2) × 180°.', ne: 'चतुर्भुज, पञ्चभुज, षड्भुज र (n - 2) × 180° सूत्र सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Sum of interior angles = (n - 2) × 180°', 'Sum of exterior angles = 360°'],
    formulaSteps: [
      { label: { en: 'Polygon with n sides', ne: 'n भुजा भएको बहुभुज' }, math: 'n=3: 180°,  n=4: 360°' },
      { label: { en: 'Split into (n - 2) triangles', ne: '(n - 2) त्रिभुजमा विभाजन' }, math: 'Sum = (n - 2) × 180°' },
      { label: { en: 'Pentagon (n = 5)', ne: 'पञ्चभुज (n = 5)' }, math: '(5 - 2) × 180° = 540°' },
      { label: { en: 'Regular polygon each angle', ne: 'समबहुभुजको प्रत्येक कोण' }, math: 'Each = Sum ÷ n' }
    ],
    story: {
      baseState: { mode: 'triangle', a1: 60, a2: 60 },
      introTeacher: { en: 'Any n-sided polygon splits into (n - 2) triangles from one corner!', ne: 'कुनै पनि n-भुजलाई एउटा कुनाबाट (n - 2) वटा त्रिभुजमा बाँड्न सकिन्छ!' },
      introStudent: { en: 'So a quadrilateral (4 sides) splits into 2 triangles = 360°?', ne: 'त्यसो भए चतुर्भुज (४ भुजा) २ त्रिभुज = 360° हुन्छ?' },
      mistakeStudent: { en: 'Then does a pentagon (5 sides) have 5 × 180° = 900°?', ne: 'के पञ्चभुज (५ भुजा) मा 5 × 180° = 900° हुन्छ?' },
      fixTeacher: { en: 'Subtract 2 first! A pentagon splits into 5 - 2 = 3 triangles ⇒ 3 × 180° = 540°!', ne: 'पहिले 2 घटाउनुहोस्! 5 - 2 = 3 त्रिभुज ⇒ 3 × 180° = 540°!' },
      visualExplain: { en: 'Each triangle contributes 180° to the polygon interior sum.', ne: 'प्रत्येक त्रिभुजले 180° योगदान गर्छ।' },
      formulaExplain: { en: '(n - 2) × 180° works for every convex polygon.', ne: '(n - 2) × 180° सबै उत्तल बहुभुजमा लागू हुन्छ।' },
      exampleLines: ['Quadrilateral: (4-2)×180 = 360°', 'Pentagon: (5-2)×180 = 540°', 'Hexagon: (6-2)×180 = 720°'],
      exampleStudent: { en: 'Regular hexagon angle = 720° ÷ 6 = 120°!', ne: 'समषड्भुजको प्रत्येक कोण = 720° ÷ 6 = 120°!' }
    },
    interactiveSpec: {
      instructions: { en: 'Pick number of sides n to calculate interior angle sum.', ne: 'भुजा संख्या n छानेर कोण योग निकाल्नुहोस्।' },
      initialState: { mode: 'triangle', a1: 60, a2: 60, sides: 5 },
      controls: [{ type: 'range', key: 'sides', label: { en: 'Sides n', ne: 'भुजा n' }, min: 3, max: 8, step: 1 }],
      formatReadout: (s) => {
        const n = s.sides || 5;
        const sum = (n - 2) * 180;
        return [`n = ${n} sides`, `Sum = (${n}-2)×180° = ${sum}°`, `Regular each = ${(sum / n).toFixed(1)}°`];
      }
    },
    practice: [
      qNum('pg-p1', 'Find the sum of interior angles of a quadrilateral (n = 4).', 'चतुर्भुज (n = 4) का भित्री कोणको योग कति?', 360, '(4 - 2) × 180°.', '(4 - 2) × 180°।', '2 × 180° = 360°.', '360° हुन्छ।', '°'),
      qNum('pg-p2', 'Find each interior angle of a regular pentagon (n = 5).', 'समपञ्चभुज (n = 5) को प्रत्येक भित्री कोण कति?', 108, '540° ÷ 5.', '540° ÷ 5।', '540 ÷ 5 = 108°.', '108° हुन्छ।', '°'),
      qNum('pg-p3', 'Three angles of a quadrilateral are 80°, 90°, 100°. Find the fourth.', 'चतुर्भुजका तीन कोण 80°, 90°, 100° भए चौथो कति?', 90, '360 - (80+90+100).', '360 - (80+90+100)।', '360 - 270 = 90°.', '90° हुन्छ।', '°')
    ],
    quiz: [
      qNum('pg-q1', 'Sum of interior angles of a pentagon (n=5) is:', 'पञ्चभुजका भित्री कोणको योग कति?', 540, '(5-2)×180.', '(5-2)×180।', '3 × 180 = 540°.', '540°।', '°'),
      qNum('pg-q2', 'Sum of interior angles of a hexagon (n=6) is:', 'षड्भुजका भित्री कोणको योग कति?', 720, '(6-2)×180.', '(6-2)×180।', '4 × 180 = 720°.', '720°।', '°'),
      qNum('pg-q3', 'Sum of all exterior angles of any polygon is:', 'कुनै पनि बहुभुजका बाहिरी कोणको योग कति हुन्छ?', 360, 'One full turn.', 'एक पूरा फन्को।', 'Always 360°.', 'सधैँ 360° हुन्छ।', '°'),
      qNum('pg-q4', 'Each interior angle of a regular hexagon is:', 'समषड्भुजको प्रत्येक भित्री कोण कति?', 120, '720 ÷ 6.', '720 ÷ 6।', '120°.', '120°।', '°'),
      qMcq('pg-q5', 'A polygon with 8 sides is called:', '८ भुजा भएको बहुभुजलाई के भनिन्छ?', [['Heptagon', 'सप्तभुज'], ['Octagon', 'अष्टभुज'], ['Nonagon', 'नवभुज'], ['Pentagon', 'पञ्चभुज']], 1, 'Octa = 8.', 'अष्ट = ८।', 'Octagon has 8 sides.', 'अष्टभुजमा ८ भुजा हुन्छन्।')
    ]
  }),

  // Ch 13.1: Congruence
  buildTemplatedLesson({
    id: 'congruence-triangles',
    chapterId: 13,
    title: { en: 'Congruence (SSS, SAS, ASA)', ne: 'अनुरूपता (SSS, SAS, ASA)' },
    summary: { en: 'Understand congruent shapes (same shape and size) and triangle congruence tests.', ne: 'समान आकार र साइज भएका अनुरूप आकृति र SSS, SAS, ASA परीक्षण सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Congruent (≅): Exact same shape & size', 'Tests: SSS, SAS, ASA, RHS'],
    formulaSteps: [
      { label: { en: 'Congruent symbol', ne: 'अनुरूप चिह्न' }, math: 'ΔABC ≅ ΔPQR' },
      { label: { en: 'SSS Test', ne: 'SSS परीक्षण' }, math: '3 pairs of equal sides' },
      { label: { en: 'SAS Test', ne: 'SAS परीक्षण' }, math: '2 sides + included angle equal' },
      { label: { en: 'ASA / RHS', ne: 'ASA / RHS परीक्षण' }, math: '2 angles + side  |  Right-Hyp-Side' }
    ],
    story: {
      baseState: { mode: 'congruent', scale: 1 },
      introTeacher: { en: 'Two figures are Congruent (≅) if one fits completely over the other — exact same shape AND size!', ne: 'एउटाले अर्कोलाई ठ्याक्कै ढाक्छ भने ती अनुरूप (≅) हुन् — आकार र साइज दुवै बराबर!' },
      introStudent: { en: 'If two triangles have all 3 angles equal (AAA), are they congruent?', ne: 'यदि दुई त्रिभुजका तीनै कोण बराबर छन् (AAA), के ती अनुरूप हुन्छन्?' },
      mistakeStudent: { en: 'All 3 angles match, so must they match in size too?', ne: 'तीनै कोण मिलेपछि के साइज पनि उस्तै हुन्छ?' },
      fixTeacher: { en: 'Not always! A small and a giant equilateral triangle both have 60°-60°-60° — AAA gives SIMILAR, not congruent!', ne: 'सधैँ होइन! सानो र ठूलो समबाहु त्रिभुज दुवैमा 60° हुन्छ — AAA समरूप हो, अनुरूप होइन!' },
      visualExplain: { en: 'Both triangles have identical dimensions when scale = 1.', ne: 'स्केल = 1 हुँदा दुवै त्रिभुज ठीक बराबर छन्।' },
      formulaExplain: { en: 'Valid congruence tests include at least one matching side: SSS, SAS, ASA, RHS.', ne: 'अनुरूपताका लागि कम्तीमा एक भुजा चाहिन्छ: SSS, SAS, ASA, RHS।' },
      exampleLines: ['AB=PQ, BC=QR, AC=PR', '⇒ ΔABC ≅ ΔPQR (SSS)', 'Corresponding angles equal'],
      exampleStudent: { en: 'Got it! AAA proves similarity, while SSS proves congruence!', ne: 'बुझेँ! AAA ले समरूप र SSS ले अनुरूप प्रमाणित गर्छ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Compare Congruence (Scale = 1) vs Similarity (Scale ≠ 1).', ne: 'स्केल बदलेर अनुरूप र समरूप तुलना गर्नुहोस्।' },
      initialState: { mode: 'congruent', scale: 1 },
      controls: [{
        type: 'buttons', key: 'scale', label: { en: 'Scale', ne: 'स्केल' },
        options: [
          { value: 1, label: '1.0× (Congruent)' },
          { value: 0.7, label: '0.7× (Smaller)' },
          { value: 1.3, label: '1.3× (Larger)' }
        ]
      }],
      formatReadout: (s) => [s.scale === 1 ? 'ΔABC ≅ ΔPQR (Congruent)' : `ΔABC ~ ΔPQR (Scale ${s.scale}×)`]
    },
    practice: [
      qMcq('cg-p1', 'Which is NOT a triangle congruence criterion?', 'कुन त्रिभुज अनुरूपता परीक्षण होइन?', [['SSS', 'SSS'], ['SAS', 'SAS'], ['AAA', 'AAA'], ['ASA', 'ASA']], 2, 'Needs at least one side.', 'कम्तीमा एक भुजा चाहिन्छ।', 'AAA does not guarantee equal size.', 'AAA ले साइज बराबर भएको ग्यारेन्टी गर्दैन।'),
      qMcq('cg-p2', 'If ΔABC ≅ ΔXYZ and AB = 6 cm, then XY =', 'ΔABC ≅ ΔXYZ र AB = 6 cm भए XY कति?', [['3 cm', '3 cm'], ['6 cm', '6 cm'], ['12 cm', '12 cm'], ['Cannot tell', 'भन्न सकिँदैन']], 1, 'Corresponding sides of congruent triangles are equal.', 'अनुरूप त्रिभुजका संगत भुजा बराबर हुन्छन्।', 'XY = AB = 6 cm.', 'XY = 6 cm हुन्छ।'),
      qMcq('cg-p3', 'Two circles are congruent if they have the same:', 'कुन बराबर भए दुई वृत्त अनुरूप हुन्छन्?', [['Center only', 'केन्द्र मात्र'], ['Radius', 'अर्धव्यास (Radius)'], ['Position', 'स्थान'], ['Color', 'रङ']], 1, 'Size of a circle depends on radius.', 'वृत्तको साइज अर्धव्यासमा भर पर्छ।', 'Equal radii make congruent circles.', 'बराबर अर्धव्यास भए वृत्त अनुरूप हुन्छन्।')
    ],
    quiz: [
      qMcq('cg-q1', 'Symbol for congruence is:', 'अनुरूपताको चिह्न कुन हो?', [['~', '~'], ['≅', '≅'], ['≠', '≠'], ['∥', '∥']], 1, 'Equals with a tilde on top.', 'बराबरमाथि लहर चिह्न।', '≅ means congruent.', '≅ ले अनुरूपता जनाउँछ।'),
      qMcq('cg-q2', 'In RHS congruence test, H stands for:', 'RHS परीक्षणमा H ले के जनाउँछ?', [['Height', 'उचाइ'], ['Hypotenuse', 'कर्ण (Hypotenuse)'], ['Half', 'आधा'], ['Hexagon', 'षड्भुज']], 1, 'Longest side opposite 90°.', 'समकोणको विपरीत लामो भुजा।', 'Right angle - Hypotenuse - Side.', 'समकोण - कर्ण - भुजा।'),
      qNum('cg-q3', 'If ΔDEF ≅ ΔPQR and ∠D = 48°, find ∠P.', 'ΔDEF ≅ ΔPQR र ∠D = 48° भए ∠P कति?', 48, 'Corresponding angles are equal.', 'संगत कोण बराबर हुन्छन्।', '∠P = ∠D = 48°.', '∠P = 48°।', '°'),
      qMcq('cg-q4', 'Two squares with side 5 cm each are:', '5 cm भुजा भएका दुई वर्ग के हुन्?', [['Congruent', 'अनुरूप'], ['Only similar', 'समरूप मात्र'], ['Different area', 'फरक क्षेत्रफल'], ['Not equal', 'असमान']], 0, 'Same shape and exact same size.', 'आकार र साइज दुवै बराबर।', 'They are congruent.', 'ती अनुरूप हुन्।'),
      qMcq('cg-q5', 'In SAS, the angle must be:', 'SAS परीक्षणमा कोण कहाँ हुनुपर्छ?', [['Outside the sides', 'भुजा बाहिर'], ['Included between the two sides', 'दुई भुजाको बीचमा'], ['Always 90°', 'सधैँ 90°'], ['Opposite both sides', 'दुवैको विपरीत']], 1, 'S-A-S order.', 'S-A-S क्रममा बीचको कोण।', 'Included angle between the two sides.', 'दुई भुजाको बीचमा पर्नुपर्छ।')
    ]
  }),

  // Ch 13.2: Similarity
  buildTemplatedLesson({
    id: 'similarity-figures',
    chapterId: 13,
    title: { en: 'Similarity & Scale Factor', ne: 'समरूपता र स्केल गुणक' },
    summary: { en: 'Understand similar figures (same shape, proportional sides, equal angles).', ne: 'उस्तै आकार तर समानुपातिक भुजा भएका समरूप आकृति सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Similar (~): Equal angles & proportional sides', 'AB/PQ = BC/QR = AC/PR = k'],
    formulaSteps: [
      { label: { en: 'Similarity symbol', ne: 'समरूप चिह्न' }, math: 'ΔABC ~ ΔPQR' },
      { label: { en: 'Angles match', ne: 'संगत कोण बराबर' }, math: '∠A=∠P, ∠B=∠Q, ∠C=∠R' },
      { label: { en: 'Sides in same ratio k', ne: 'भुजा समानुपातिक (k)' }, math: 'PQ/AB = QR/BC = k' },
      { label: { en: 'Scale example', ne: 'स्केल उदाहरण' }, math: 'If k = 2, side 4 cm → 8 cm' }
    ],
    story: {
      baseState: { mode: 'congruent', scale: 1.3 },
      introTeacher: { en: 'Zooming a photo keeps the exact same shape — that is Similarity (~)!', ne: 'फोटो जुम गर्दा आकार उस्तै रहन्छ — त्यसलाई समरूपता (~) भनिन्छ!' },
      introStudent: { en: 'If a triangle has sides 3, 4, 5 and we add 2 to each side to get 5, 6, 7, are they similar?', ne: 'यदि 3, 4, 5 मा 2 जोडेर 5, 6, 7 बनायौँ भने के ती समरूप हुन्छन्?' },
      mistakeStudent: { en: 'Add +2 to all sides ⇒ similar?', ne: 'सबैमा +2 जोड्दा समरूप हुन्छ?' },
      fixTeacher: { en: 'No! Similarity MULTIPLIES all sides by the same factor! 3×2, 4×2, 5×2 = 6, 8, 10!', ne: 'होइन! समरूपतामा सबै भुजालाई एउटै संख्याले गुणन गर्नुपर्छ! 6, 8, 10!' },
      visualExplain: { en: 'Both triangles have identical angles; sides scale by k.', ne: 'दुवै त्रिभुजका कोण बराबर छन् र भुजा k गुणा बढेका छन्।' },
      formulaExplain: { en: 'Ratio of corresponding sides is always constant (scale factor k).', ne: 'संगत भुजाको अनुपात सधैँ बराबर (k) हुन्छ।' },
      exampleLines: ['Sides: 3, 4, 5', 'Scale k = 2', 'New sides: 6, 8, 10'],
      exampleStudent: { en: 'Multiply by k, never add!', ne: 'जोड्ने होइन, k ले गुणन गर्ने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change the scale factor k to resize the similar triangle.', ne: 'स्केल गुणक k बदलेर समरूप त्रिभुज हेर्नुहोस्।' },
      initialState: { mode: 'congruent', scale: 1.2 },
      controls: [{ type: 'range', key: 'scale', label: { en: 'Scale k', ne: 'स्केल k' }, min: 0.6, max: 1.4, step: 0.2 }],
      formatReadout: (s) => [`Scale k = ${Number(s.scale).toFixed(1)}`, `Base 9 → ${(9 * s.scale).toFixed(1)}`]
    },
    practice: [
      qNum('sm-p1', 'ΔABC ~ ΔPQR with scale factor 3. If AB = 4 cm, find PQ.', 'ΔABC ~ ΔPQR को स्केल 3 छ। AB = 4 cm भए PQ कति?', 12, 'Multiply AB by 3.', 'AB लाई 3 ले गुणन गर्नुहोस्।', 'PQ = 4 × 3 = 12 cm.', 'PQ = 12 cm हुन्छ।', 'cm'),
      qMcq('sm-p2', 'Which shapes are ALWAYS similar?', 'कुन आकृतिहरू सधैँ समरूप हुन्छन्?', [['Any two rectangles', 'कुनै दुई आयत'], ['Any two squares', 'कुनै दुई वर्ग'], ['Any two triangles', 'कुनै दुई त्रिभुज'], ['Any two ovals', 'कुनै दुई अण्डाकार']], 1, 'All angles 90° and all 4 sides equal.', 'सबै कोण 90° र चारै भुजा बराबर।', 'All squares are similar.', 'सबै वर्ग सधैँ समरूप हुन्छन्।'),
      qNum('sm-p3', 'Sides of a triangle are 2, 3, 4. A similar triangle has shortest side 6. Find longest side.', 'भुजा 2, 3, 4 भएको त्रिभुजको समरूप त्रिभुजमा सानो भुजा 6 भए लामो भुजा कति?', 12, 'Scale k = 6 ÷ 2 = 3.', 'स्केल k = 6 ÷ 2 = 3।', '4 × 3 = 12.', '4 × 3 = 12 हुन्छ।')
    ],
    quiz: [
      qMcq('sm-q1', 'Symbol for similarity is:', 'समरूपताको चिह्न कुन हो?', [['≅', '≅'], ['~', '~'], ['⊥', '⊥'], ['=', '=']], 1, 'A single wavy tilde.', 'लहर चिह्न (~)।', '~ represents similarity.', '~ ले समरूपता जनाउँछ।'),
      qNum('sm-q2', 'In similar triangles, if ∠A = 70°, what is corresponding ∠P?', 'समरूप त्रिभुजमा ∠A = 70° भए संगत कोण ∠P कति?', 70, 'Corresponding angles are equal.', 'संगत कोण बराबर हुन्छन्।', '∠P = 70°.', '70°।', '°'),
      qNum('sm-q3', 'A photo 4 cm × 6 cm is enlarged to width 8 cm. Find new length.', '4 cm × 6 cm फोटोलाई चौडाइ 8 cm बनाउँदा लम्बाइ कति?', 12, 'Scale factor = 8 ÷ 4 = 2.', 'स्केल = 8 ÷ 4 = 2।', '6 × 2 = 12 cm.', '12 cm।', 'cm'),
      qMcq('sm-q4', 'Every pair of congruent triangles is also:', 'अनुरूप त्रिभुजको हरेक जोडी के पनि हुन्छ?', [['Similar (k = 1)', 'समरूप (k = 1)'], ['Right-angled', 'समकोण'], ['Equilateral', 'समबाहु'], ['Obtuse', 'अधिककोण']], 0, 'Same shape with scale factor 1.', 'स्केल 1 भएको समरूप।', 'Congruent implies similar with k = 1.', 'अनुरूप त्रिभुज सधैँ समरूप पनि हुन्छन्।'),
      qMcq('sm-q5', 'Which condition makes two triangles similar?', 'कुन अवस्था पूरा भए दुई त्रिभुज समरूप हुन्छन्?', [['AAA (equal angles)', 'AAA (बराबर कोण)'], ['Same perimeter only', 'परिधि मात्र बराबर'], ['Same color', 'समान रङ'], ['One equal side', 'एक भुजा बराबर']], 0, 'Equal angles force proportional sides.', 'बराबर कोणले भुजा समानुपातिक बनाउँछ।', 'AAA guarantees similarity.', 'AAA ले समरूपता सुनिश्चित गर्छ।')
    ]
  }),

  // Ch 14.1: Circles Parts
  buildTemplatedLesson({
    id: 'circles-parts',
    chapterId: 14,
    title: { en: 'Parts of a Circle', ne: 'वृत्तका भागहरू' },
    summary: { en: 'Identify center, radius, diameter (d = 2r), chord, arc, and sector.', ne: 'केन्द्र, अर्धव्यास, व्यास (d = 2r), जीवा, चाप र खण्ड सिक्नुहोस्।' },
    visualType: 'circle',
    keyFormulas: ['Diameter d = 2 × r', 'Radius r = d ÷ 2'],
    formulaSteps: [
      { label: { en: 'Radius (r)', ne: 'अर्धव्यास (r)' }, math: 'Center to circle edge' },
      { label: { en: 'Diameter (d)', ne: 'व्यास (d)' }, math: 'd = 2 × r (longest chord)' },
      { label: { en: 'Chord & Arc', ne: 'जीवा र चाप' }, math: 'Chord joins 2 points; Arc is curve part' },
      { label: { en: 'Semicircle', ne: 'अर्धवृत्त' }, math: 'Half circle cut by diameter' }
    ],
    story: {
      baseState: { r: 3 },
      introTeacher: { en: 'A compass draws a circle where every point is distance r (radius) from center O!', ne: 'कम्पासले केन्द्र O बाट बराबर दूरी r (अर्धव्यास) मा वृत्त कोर्छ!' },
      introStudent: { en: 'Is every chord of a circle a diameter?', ne: 'के वृत्तको हरेक जीवा (chord) व्यास हो?' },
      mistakeStudent: { en: 'All lines across a circle are diameters?', ne: 'वृत्त वारपार जाने सबै रेखा व्यास हुन्?' },
      fixTeacher: { en: 'Only a chord passing through CENTER O is a diameter! Diameter is the LONGEST chord!', ne: 'केन्द्र O भएर जाने जीवा मात्र व्यास हो! व्यास नै सबैभन्दा लामो जीवा हो!' },
      visualExplain: { en: 'Notice the red radius line from center O to the rim.', ne: 'केन्द्र O देखि घेरासम्मको रातो रेखा अर्धव्यास हो।' },
      formulaExplain: { en: 'Diameter always equals twice the radius: d = 2r.', ne: 'व्यास सधैँ अर्धव्यासको दोब्बर हुन्छ: d = 2r।' },
      exampleLines: ['r = 5 cm', 'd = 2 × 5 = 10 cm', 'If d = 14 cm ⇒ r = 7 cm'],
      exampleStudent: { en: 'Radius is half of diameter!', ne: 'अर्धव्यास व्यासको आधा हुन्छ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change radius r to update diameter d = 2r.', ne: 'अर्धव्यास r बदलेर व्यास d = 2r हेर्नुहोस्।' },
      initialState: { r: 3 },
      controls: [{ type: 'range', key: 'r', label: { en: 'Radius r', ne: 'अर्धव्यास r' }, min: 1, max: 5, step: 0.5 }],
      formatReadout: (s) => [`Radius r = ${s.r}`, `Diameter d = ${2 * s.r}`]
    },
    practice: [
      qNum('cp-p1', 'If radius r = 7 cm, find diameter d.', 'अर्धव्यास r = 7 cm भए व्यास d कति?', 14, 'd = 2 × r.', 'd = 2 × r।', '2 × 7 = 14 cm.', '14 cm हुन्छ।', 'cm'),
      qNum('cp-p2', 'If diameter d = 18 cm, find radius r.', 'व्यास d = 18 cm भए अर्धव्यास r कति?', 9, 'r = d ÷ 2.', 'r = d ÷ 2।', '18 ÷ 2 = 9 cm.', '9 cm हुन्छ।', 'cm'),
      qMcq('cp-p3', 'What is the longest chord of a circle?', 'वृत्तको सबैभन्दा लामो जीवा कुन हो?', [['Radius', 'अर्धव्यास'], ['Diameter', 'व्यास'], ['Arc', 'चाप'], ['Tangent', 'स्पर्शरेखा']], 1, 'Passes through the center.', 'केन्द्र भएर जाने।', 'The diameter is the longest chord.', 'व्यास नै सबैभन्दा लामो जीवा हो।')
    ],
    quiz: [
      qNum('cp-q1', 'A wheel has radius 12 cm. Find its diameter.', 'पाङ्ग्राको अर्धव्यास 12 cm भए व्यास कति?', 24, '2 × 12.', '2 × 12।', '24 cm.', '24 cm।', 'cm'),
      qNum('cp-q2', 'A circular plate has diameter 26 cm. Find radius.', 'थालको व्यास 26 cm भए अर्धव्यास कति?', 13, '26 ÷ 2.', '26 ÷ 2।', '13 cm.', '13 cm।', 'cm'),
      qMcq('cp-q3', 'A line segment joining any two points on a circle is a:', 'वृत्तका दुई बिन्दु जोड्ने रेखाखण्डलाई के भनिन्छ?', [['Radius', 'अर्धव्यास'], ['Chord', 'जीवा'], ['Center', 'केन्द्र'], ['Sector', 'खण्ड']], 1, 'May or may not pass through center.', 'केन्द्रबाट जान पनि सक्छ वा नजान पनि।', 'It is a Chord.', 'यसलाई जीवा भनिन्छ।'),
      qMcq('cp-q4', 'Half of a circle is called a:', 'आधा वृत्तलाई के भनिन्छ?', [['Quadrant', 'चतुर्थांश'], ['Semicircle', 'अर्धवृत्त'], ['Chord', 'जीवा'], ['Radius', 'अर्धव्यास']], 1, 'Semi = half.', 'अर्ध = आधा।', 'Semicircle.', 'अर्धवृत्त।'),
      qMcq('cp-q5', 'Which tool is used to draw a circle accurately?', 'वृत्त ठ्याक्कै कोर्न कुन उपकरण प्रयोग हुन्छ?', [['Protractor', 'प्रोट्र्याक्टर'], ['Compass', 'कम्पास'], ['Balance Scale', 'तराजु'], ['Set square', 'सेट स्क्वायर']], 1, 'Holds fixed radius from center.', 'केन्द्रबाट निश्चित अर्धव्यास लिन्छ।', 'Compass.', 'कम्पास।')
    ]
  }),

  // Ch 14.2: Circumference & Area
  buildTemplatedLesson({
    id: 'circles-circumference',
    chapterId: 14,
    title: { en: 'Circumference & Area of Circle', ne: 'वृत्तको परिधि र क्षेत्रफल' },
    summary: { en: 'Use π ≈ 22/7 (or 3.14) to find Circumference C = 2πr and Area A = πr².', ne: 'π ≈ 22/7 प्रयोग गरी वृत्तको परिधि C = 2πr र क्षेत्रफल A = πr² निकाल्नुहोस्।' },
    visualType: 'circle',
    keyFormulas: ['Circumference C = 2πr = πd', 'Area A = πr²   (π ≈ 22/7 or 3.14)'],
    formulaSteps: [
      { label: { en: 'Constant Pi (π)', ne: 'अचर पाई (π)' }, math: 'π = C / d ≈ 22/7 ≈ 3.14' },
      { label: { en: 'Circumference (boundary)', ne: 'परिधि (घेरा)' }, math: 'C = 2 × π × r' },
      { label: { en: 'Area (inside)', ne: 'क्षेत्रफल (भित्रको भाग)' }, math: 'A = π × r²' },
      { label: { en: 'Example r = 7 cm', ne: 'उदाहरण r = 7 cm' }, math: 'C = 44 cm,  A = 154 cm²' }
    ],
    story: {
      baseState: { r: 3.5 },
      introTeacher: { en: 'For EVERY circle, Circumference ÷ Diameter equals π ≈ 22/7!', ne: 'हरेक वृत्तमा परिधि ÷ व्यास बराबर π ≈ 22/7 हुन्छ!' },
      introStudent: { en: 'How do I remember the difference between 2πr and πr²?', ne: '2πr र πr² को फरक कसरी सम्झने?' },
      mistakeStudent: { en: 'Is Area equal to 2πr?', ne: 'के क्षेत्रफल बराबर 2πr हो?' },
      fixTeacher: { en: 'Area has square units (cm²), so Area uses r² (A = πr²)! Length C uses 2πr!', ne: 'क्षेत्रफल वर्ग एकाइ (cm²) मा हुन्छ, त्यसैले A = πr² र परिधि C = 2πr हुन्छ!' },
      visualExplain: { en: 'Increasing radius r grows both circumference and area.', ne: 'अर्धव्यास r बढाउँदा परिधि र क्षेत्रफल दुवै बढ्छन्।' },
      formulaExplain: { en: 'With r = 7, π = 22/7 cancels 7 cleanly: C = 44, A = 154!', ne: 'r = 7 हुँदा 22/7 को 7 काटिन्छ: C = 44, A = 154!' },
      exampleLines: ['r = 7 cm, π = 22/7', 'C = 2 × (22/7) × 7 = 44 cm', 'A = (22/7) × 7 × 7 = 154 cm²'],
      exampleStudent: { en: 'r² means square units ⇒ Area!', ne: 'r² भन्नाले वर्ग एकाइ ⇒ क्षेत्रफल!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change radius r to compute live Circumference and Area.', ne: 'अर्धव्यास r बदलेर परिधि र क्षेत्रफल हेर्नुहोस्।' },
      initialState: { r: 3 },
      controls: [{ type: 'range', key: 'r', label: { en: 'Radius r', ne: 'अर्धव्यास r' }, min: 1, max: 5, step: 1 }],
      formatReadout: (s) => [`r = ${s.r}`, `C = 2πr ≈ ${(2 * Math.PI * s.r).toFixed(1)}`, `A = πr² ≈ ${(Math.PI * s.r * s.r).toFixed(1)}`]
    },
    practice: [
      qNum('cc-p1', 'Find Circumference of a circle with r = 7 cm (use π = 22/7).', 'r = 7 cm भएको वृत्तको परिधि निकाल्नुहोस् (π = 22/7)।', 44, 'C = 2 × (22/7) × 7.', 'C = 2 × (22/7) × 7।', '2 × 22 = 44 cm.', '44 cm हुन्छ।', 'cm'),
      qNum('cc-p2', 'Find Area of a circle with r = 7 cm (use π = 22/7).', 'r = 7 cm भएको वृत्तको क्षेत्रफल निकाल्नुहोस् (π = 22/7)।', 154, 'A = (22/7) × 7 × 7.', 'A = (22/7) × 7 × 7।', '22 × 7 = 154 cm².', '154 cm² हुन्छ।', 'cm²'),
      qNum('cc-p3', 'Find Circumference when diameter d = 14 cm (use π = 22/7).', 'व्यास d = 14 cm भए परिधि कति हुन्छ (π = 22/7)?', 44, 'C = π × d.', 'C = π × d।', '(22/7) × 14 = 44 cm.', '44 cm हुन्छ।', 'cm')
    ],
    quiz: [
      qMcq('cc-q1', 'Formula for Area of a circle is:', 'वृत्तको क्षेत्रफलको सूत्र कुन हो?', [['2πr', '2πr'], ['πr²', 'πr²'], ['πd', 'πd'], ['2πr²', '2πr²']], 1, 'Area uses squared radius.', 'क्षेत्रफलमा r² हुन्छ।', 'A = πr².', 'A = πr² हो।'),
      qNum('cc-q2', 'Find Circumference if r = 14 cm (π = 22/7).', 'r = 14 cm भए परिधि कति (π = 22/7)?', 88, '2 × (22/7) × 14.', '2 × (22/7) × 14।', '2 × 22 × 2 = 88 cm.', '88 cm।', 'cm'),
      qNum('cc-q3', 'Using π = 3.14, find Circumference when d = 10 cm.', 'π = 3.14 प्रयोग गरी d = 10 cm हुँदा परिधि कति?', 31.4, 'C = π × d = 3.14 × 10.', 'C = 3.14 × 10।', '31.4 cm.', '31.4 cm।', 'cm'),
      qNum('cc-q4', 'If Circumference C = 44 cm (π = 22/7), find radius r.', 'परिधि C = 44 cm भए अर्धव्यास r कति?', 7, '2 × (22/7) × r = 44.', '2 × (22/7) × r = 44।', 'r = 7 cm.', 'r = 7 cm।', 'cm'),
      qNum('cc-q5', 'Using π = 3.14, find Area when r = 10 cm.', 'π = 3.14 प्रयोग गरी r = 10 cm हुँदा क्षेत्रफल कति?', 314, '3.14 × 10².', '3.14 × 10²।', '3.14 × 100 = 314 cm².', '314 cm²।', 'cm²')
    ]
  }),

  // Ch 15.2: Area of Triangles & Composite Shapes
  buildTemplatedLesson({
    id: 'area-triangles-composite',
    chapterId: 15,
    title: { en: 'Area of Triangles & Composite Shapes', ne: 'त्रिभुज र संयुक्त आकृतिको क्षेत्रफल' },
    summary: { en: 'Derive Area of a Triangle = ½ × base × height and split L-shapes into rectangles.', ne: 'त्रिभुजको क्षेत्रफल = ½ × आधार × उचाइ र संयुक्त आकृतिको क्षेत्रफल सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Area of Triangle = ½ × b × h', 'Composite Area = Sum of split rectangles/triangles'],
    formulaSteps: [
      { label: { en: 'Rectangle cut on diagonal', ne: 'आयतलाई विकर्णमा काट्दा' }, math: '2 congruent triangles' },
      { label: { en: 'Triangle Area formula', ne: 'त्रिभुजको क्षेत्रफल सूत्र' }, math: 'A = ½ × base × height' },
      { label: { en: 'Example: b = 8, h = 5', ne: 'उदाहरण: b = 8, h = 5' }, math: 'A = ½ × 8 × 5 = 20 cm²' },
      { label: { en: 'Composite L-shape', ne: 'संयुक्त L-आकार' }, math: 'Split into Rectangle 1 + Rectangle 2' }
    ],
    story: {
      baseState: { mode: 'congruent', scale: 1 },
      introTeacher: { en: 'Cut a rectangle diagonally in half and you get two equal triangles!', ne: 'आयतलाई विकर्णमा आधा काट्दा दुई बराबर त्रिभुज बन्छन्!' },
      introStudent: { en: 'So is a triangle’s area just half of base × height?', ne: 'के त्रिभुजको क्षेत्रफल आधार × उचाइको आधा हो?' },
      mistakeStudent: { en: 'For b = 8, h = 5, is Area = 8 × 5 = 40?', ne: 'b = 8, h = 5 हुँदा के क्षेत्रफल 8 × 5 = 40 हो?' },
      fixTeacher: { en: 'Don’t forget the ½! Triangle is HALF the rectangle: ½ × 8 × 5 = 20 cm²!', ne: '½ नबिर्सनुहोस्! त्रिभुज आयतको आधा हो: ½ × 8 × 5 = 20 cm²!' },
      visualExplain: { en: 'Every triangle takes half the area of its enclosing rectangle.', ne: 'त्रिभुजले आयतको आधा क्षेत्रफल ओगट्छ।' },
      formulaExplain: { en: 'For L-shapes, split into rectangles and add their areas.', ne: 'संयुक्त आकारलाई आयतहरूमा बाँडेर क्षेत्रफल जोडिन्छ।' },
      exampleLines: ['b = 10 m, h = 6 m', 'A = ½ × 10 × 6', 'A = 30 m²'],
      exampleStudent: { en: '½ × b × h! Never forget the ½!', ne: '½ × b × h! अब ½ कहिल्यै बिर्सन्नँ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Use sliders to explore base and height of the triangle.', ne: 'त्रिभुजको आधार र उचाइ बदलेर क्षेत्रफल हेर्नुहोस्।' },
      initialState: { mode: 'triangle', a1: 60, a2: 60, base: 8, height: 5 },
      controls: [
        { type: 'range', key: 'base', label: { en: 'Base b', ne: 'आधार b' }, min: 2, max: 14, step: 1 },
        { type: 'range', key: 'height', label: { en: 'Height h', ne: 'उचाइ h' }, min: 2, max: 12, step: 1 }
      ],
      formatReadout: (s) => [`b = ${s.base}, h = ${s.height}`, `Area = ½×${s.base}×${s.height} = ${0.5 * s.base * s.height}`]
    },
    practice: [
      qNum('tc-p1', 'Find Area of a triangle with base 10 cm and height 6 cm.', 'आधार 10 cm र उचाइ 6 cm भएको त्रिभुजको क्षेत्रफल कति?', 30, '½ × 10 × 6.', '½ × 10 × 6।', '½ × 60 = 30 cm².', '30 cm² हुन्छ।', 'cm²'),
      qNum('tc-p2', 'An L-shape splits into two rectangles: 4×3 m and 5×2 m. Find total Area.', 'L-आकार दुई आयत 4×3 m र 5×2 m मा बाँडियो। कुल क्षेत्रफल कति?', 22, '12 + 10.', '12 + 10।', '12 + 10 = 22 m².', '22 m² हुन्छ।', 'm²'),
      qNum('tc-p3', 'A triangle has Area 24 m² and base 8 m. Find its height.', 'क्षेत्रफल 24 m² र आधार 8 m भएको त्रिभुजको उचाइ कति?', 6, '24 = ½ × 8 × h = 4h.', '24 = 4h।', 'h = 24 ÷ 4 = 6 m.', 'h = 6 m हुन्छ।', 'm')
    ],
    quiz: [
      qMcq('tc-q1', 'Area of a triangle is:', 'त्रिभुजको क्षेत्रफलको सूत्र कुन हो?', [['b × h', 'b × h'], ['½ × b × h', '½ × b × h'], ['2 × (b + h)', '2 × (b + h)'], ['b + h', 'b + h']], 1, 'Half of rectangle b × h.', 'आयतको आधा।', '½ × b × h.', '½ × b × h हो।'),
      qNum('tc-q2', 'Base = 12 m, Height = 5 m. Find triangle Area.', 'आधार 12 m र उचाइ 5 m भए क्षेत्रफल कति?', 30, '½ × 12 × 5.', '½ × 12 × 5।', '30 m².', '30 m²।', 'm²'),
      qNum('tc-q3', 'Right triangle legs are 6 cm and 8 cm. Find Area.', 'समकोण त्रिभुजका भुजा 6 cm र 8 cm भए क्षेत्रफल कति?', 24, '½ × 6 × 8.', '½ × 6 × 8।', '24 cm².', '24 cm²।', 'cm²'),
      qNum('tc-q4', 'Two rectangles 6×4 and 3×2 form a shape. Total Area?', '6×4 र 3×2 आयत मिलेर बनेको आकारको कुल क्षेत्रफल कति?', 30, '24 + 6.', '24 + 6।', '30.', '30।'),
      qNum('tc-q5', 'A parallelogram has base 9 m and height 4 m. Find Area (b × h).', 'समानान्तर चतुर्भुजको आधार 9 m र उचाइ 4 m भए क्षेत्रफल कति?', 36, '9 × 4.', '9 × 4।', '36 m².', '36 m²।', 'm²')
    ]
  })
];
