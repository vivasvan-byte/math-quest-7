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

export const CH16_TO_21_LESSONS = [
  // Ch 16.1: Volume
  buildTemplatedLesson({
    id: 'volume-cube-cuboid',
    chapterId: 16,
    title: { en: 'Volume of Cube & Cuboid', ne: 'घन र घनाभको आयतन' },
    summary: { en: 'Count 3D unit cubes to derive Volume = l × w × h and Cube Volume = l³.', ne: 'घनाभको आयतन V = l × w × h र घनको आयतन V = l³ सिक्नुहोस्।' },
    visualType: 'solid3d',
    keyFormulas: ['Cuboid Volume V = l × w × h', 'Cube Volume V = l³'],
    formulaSteps: [
      { label: { en: 'Base layer unit cubes', ne: 'तल्लो तहका घन' }, math: 'Base = l × w' },
      { label: { en: 'Stack h layers high', ne: 'h तह थप्दा' }, math: 'V = l × w × h' },
      { label: { en: 'Example cuboid', ne: 'घनाभ उदाहरण' }, math: '4 × 3 × 2 = 24 cm³' },
      { label: { en: 'Cube (all edges equal)', ne: 'घन (सबै किनारा बराबर)' }, math: 'V = l × l × l = l³' }
    ],
    story: {
      baseState: { l: 4, w: 3, h: 2 },
      introTeacher: { en: 'Volume measures how much 3D space a box holds in cubic units (cm³)!', ne: 'आयतनले बाकसभित्र कति ३डी स्थान अटाउँछ भन्ने घन एकाइ (cm³) मा नाप्छ!' },
      introStudent: { en: 'To find the volume of a cube of side 3 cm, is it 3 × 3 = 9?', ne: '3 cm भुजा भएको घनको आयतन के 3 × 3 = 9 हो?' },
      mistakeStudent: { en: '3 × 3 = 9 cm³?', ne: '3 × 3 = 9 cm³?' },
      fixTeacher: { en: 'A cube has 3 dimensions (l, w, h)! Multiply all three: 3 × 3 × 3 = 27 cm³!', ne: 'घनका तीन आयाम हुन्छन् (l, w, h)! तीनै गुणन गर्नुहोस्: 3 × 3 × 3 = 27 cm³!' },
      visualExplain: { en: 'Look at the 3D box: length × width gives one layer, times height h!', ne: 'लम्बाइ × चौडाइले एक तह दिन्छ, त्यसमा उचाइ h गुणन गर्दा पूरा आयतन आउँछ!' },
      formulaExplain: { en: 'Always use cubic units (cm³, m³) for Volume.', ne: 'आयतनमा सधैँ घन एकाइ (cm³, m³) लेखिन्छ।' },
      exampleLines: ['l = 5, w = 3, h = 2', 'V = 5 × 3 × 2', 'V = 30 cm³'],
      exampleStudent: { en: '3 dimensions ⇒ multiply l × w × h!', ne: 'तीन आयाम भएकाले l × w × h गुणन गर्ने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust Length, Width, and Height to compute live 3D Volume.', ne: 'लम्बाइ, चौडाइ र उचाइ फेरेर आयतन हेर्नुहोस्।' },
      initialState: { l: 4, w: 3, h: 2 },
      controls: [
        { type: 'range', key: 'l', label: { en: 'l', ne: 'l' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'w', label: { en: 'w', ne: 'w' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'h', label: { en: 'h', ne: 'h' }, min: 1, max: 5, step: 1 }
      ],
      formatReadout: (s) => [`l=${s.l}, w=${s.w}, h=${s.h}`, `Volume = ${s.l * s.w * s.h} cm³`]
    },
    practice: [
      qNum('vl-p1', 'Find the Volume of a cuboid 6 cm × 4 cm × 3 cm.', '6 cm × 4 cm × 3 cm घनाभको आयतन कति?', 72, '6 × 4 × 3.', '6 × 4 × 3।', '24 × 3 = 72 cm³.', '72 cm³ हुन्छ।', 'cm³'),
      qNum('vl-p2', 'Find the Volume of a cube with edge 4 cm.', '4 cm किनारा भएको घनको आयतन कति?', 64, '4 × 4 × 4.', '4 × 4 × 4।', '4³ = 64 cm³.', '64 cm³ हुन्छ।', 'cm³'),
      qNum('vl-p3', 'A cuboid has Volume 60 m³, length 5 m, width 4 m. Find height h.', 'आयतन 60 m³, लम्बाइ 5 m र चौडाइ 4 m भए उचाइ h कति?', 3, 'h = 60 ÷ (5 × 4).', 'h = 60 ÷ (5 × 4)।', '60 ÷ 20 = 3 m.', 'h = 3 m हुन्छ।', 'm')
    ],
    quiz: [
      qNum('vl-q1', 'Volume of cuboid 5 m × 3 m × 2 m is:', '5 m × 3 m × 2 m घनाभको आयतन कति?', 30, '5 × 3 × 2.', '5 × 3 × 2।', '30 m³.', '30 m³।', 'm³'),
      qNum('vl-q2', 'Volume of cube with side 5 cm is:', '5 cm भुजा भएको घनको आयतन कति?', 125, '5 × 5 × 5.', '5 × 5 × 5।', '125 cm³.', '125 cm³।', 'cm³'),
      qMcq('vl-q3', 'Standard unit for Volume is:', 'आयतनको एकाइ कुन हो?', [['cm', 'cm'], ['cm²', 'cm²'], ['cm³', 'cm³'], ['°', '°']], 2, '3 dimensions = power 3.', 'तीन आयाम = घन।', 'cm³.', 'cm³ हो।'),
      qNum('vl-q4', 'Water tank is 2 m × 2 m × 3 m. Find volume in m³.', 'पानी ट्याङ्की 2 m × 2 m × 3 m को आयतन कति?', 12, '2 × 2 × 3.', '2 × 2 × 3।', '12 m³.', '12 m³।', 'm³'),
      qNum('vl-q5', 'Cube has volume 27 cm³. Find its edge length.', 'घनको आयतन 27 cm³ भए भुजा कति?', 3, 'What cubed equals 27?', 'कुन संख्याको घन 27 हुन्छ?', '3³ = 27, so edge = 3 cm.', '3 cm।', 'cm')
    ]
  }),

  // Ch 16.2: Surface Area
  buildTemplatedLesson({
    id: 'surface-area-cuboid',
    chapterId: 16,
    title: { en: 'Surface Area of Cube & Cuboid', ne: 'घन र घनाभको सतह क्षेत्रफल' },
    summary: { en: 'Calculate Total Surface Area across all 6 faces of cubes and cuboids.', ne: 'घन र घनाभका ६ वटै सतहको कुल क्षेत्रफल निकाल्न सिक्नुहोस्।' },
    visualType: 'solid3d',
    keyFormulas: ['Cuboid TSA = 2(lw + wh + lh)', 'Cube TSA = 6l²'],
    formulaSteps: [
      { label: { en: 'A box has 6 faces', ne: 'बाकसमा ६ सतह हुन्छन्' }, math: 'Top/Bottom, Front/Back, Left/Right' },
      { label: { en: 'Cuboid TSA', ne: 'घनाभको सतह क्षेत्रफल' }, math: 'TSA = 2(lw + wh + lh)' },
      { label: { en: 'Cube has 6 equal squares', ne: 'घनका ६ बराबर वर्ग' }, math: 'TSA = 6 × l²' }
    ],
    story: {
      baseState: { l: 4, w: 3, h: 2 },
      introTeacher: { en: 'Wrapping a gift box covers all 6 outside faces — that is Total Surface Area!', ne: 'बाकसलाई कागजले बेर्दा बाहिरका ६ वटै सतह छोपिन्छन् — त्यही कुल सतह क्षेत्रफल हो!' },
      introStudent: { en: 'For a cube of side 3 cm, is TSA equal to 4 × 3²?', ne: '3 cm घनको सतह क्षेत्रफल के 4 × 3² हो?' },
      mistakeStudent: { en: '4 faces × 9 = 36?', ne: '४ सतह × 9 = 36?' },
      fixTeacher: { en: 'Count top and bottom too! A cube has 6 faces, so TSA = 6 × 3² = 54 cm²!', ne: 'माथि र तल पनि गन्नुहोस्! घनमा ६ सतह हुन्छन्: 6 × 3² = 54 cm²!' },
      visualExplain: { en: 'Each opposite pair of faces on a cuboid has identical area.', ne: 'घनाभका आमनेसामनेका जोडी सतह बराबर हुन्छन्।' },
      formulaExplain: { en: 'Add the 3 distinct face areas (lw + wh + lh) and multiply by 2.', ne: 'तीन फरक सतह जोडेर 2 ले गुणन गर्नुहोस्।' },
      exampleLines: ['l=4, w=3, h=2', 'lw=12, wh=6, lh=8', 'TSA = 2(12+6+8) = 52'],
      exampleStudent: { en: 'All 6 faces sum to 52 cm²!', ne: '६ वटै सतहको क्षेत्रफल 52 cm² भयो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change box dimensions to calculate Volume and TSA together.', ne: 'बाकसको नाप बदलेर आयतन र सतह क्षेत्रफल हेर्नुहोस्।' },
      initialState: { l: 4, w: 3, h: 2 },
      controls: [
        { type: 'range', key: 'l', label: { en: 'l', ne: 'l' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'w', label: { en: 'w', ne: 'w' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'h', label: { en: 'h', ne: 'h' }, min: 1, max: 5, step: 1 }
      ],
      formatReadout: (s) => [`TSA = 2(${s.l * s.w}+${s.w * s.h}+${s.l * s.h})`, `TSA = ${2 * (s.l * s.w + s.w * s.h + s.l * s.h)} cm²`]
    },
    practice: [
      qNum('sa2-p1', 'Find TSA of a cube with edge 5 cm.', '5 cm किनारा भएको घनको सतह क्षेत्रफल कति?', 150, '6 × 5².', '6 × 5²।', '6 × 25 = 150 cm².', '150 cm² हुन्छ।', 'cm²'),
      qNum('sa2-p2', 'Find TSA of cuboid l=4, w=3, h=2.', 'l=4, w=3, h=2 भएको घनाभको सतह क्षेत्रफल कति?', 52, '2(4×3 + 3×2 + 4×2).', '2(12 + 6 + 8)।', '2 × 26 = 52.', '52 हुन्छ।'),
      qNum('sa2-p3', 'How many faces does a cube have?', 'घनका कतिवटा सतह हुन्छन्?', 6, 'Top, bottom, and 4 sides.', 'माथि, तल र ४ छेउ।', 'A cube has 6 faces.', '६ सतह हुन्छन्।')
    ],
    quiz: [
      qNum('sa2-q1', 'TSA of a cube with side 2 cm is:', '2 cm भुजा भएको घनको सतह क्षेत्रफल कति?', 24, '6 × 2².', '6 × 4।', '24 cm².', '24 cm²।', 'cm²'),
      qNum('sa2-q2', 'TSA of cuboid 5 × 2 × 1 is:', '5 × 2 × 1 घनाभको सतह क्षेत्रफल कति?', 34, '2(10 + 2 + 5).', '2(10 + 2 + 5)।', '2 × 17 = 34.', '34।'),
      qMcq('sa2-q3', 'Surface area is measured in:', 'सतह क्षेत्रफल केमा नापिन्छ?', [['cm', 'cm'], ['cm²', 'cm²'], ['cm³', 'cm³'], ['kg', 'kg']], 1, 'Area of flat faces.', 'सतहहरूको क्षेत्रफल।', 'Square units (cm²).', 'वर्ग एकाइ (cm²)।'),
      qNum('sa2-q4', 'If TSA of a cube is 54 cm², find area of 1 face.', 'घनको कुल सतह क्षेत्रफल 54 cm² भए १ सतहको कति?', 9, '54 ÷ 6.', '54 ÷ 6।', '54 ÷ 6 = 9 cm².', '9 cm²।', 'cm²'),
      qNum('sa2-q5', 'Lateral (4 walls) surface area of cube with side 4 cm is:', '4 cm घनको ४ भित्ताको क्षेत्रफल (4l²) कति?', 64, '4 × 4².', '4 × 16।', '64 cm².', '64 cm²।', 'cm²')
    ]
  }),

  // Ch 17.1: Coordinate Plane
  buildTemplatedLesson({
    id: 'coordinate-plane',
    chapterId: 17,
    title: { en: 'Cartesian Plane & Plotting (x, y)', ne: 'निर्देशाङ्क समतल र बिन्दु अंकन (x, y)' },
    summary: { en: 'Plot ordered pairs (x, y) across all four quadrants from origin O(0, 0).', ne: 'उद्गम बिन्दु O(0, 0) बाट चारै चतुर्थांशमा (x, y) बिन्दु अंकन गर्न सिक्नुहोस्।' },
    visualType: 'coordGrid',
    keyFormulas: ['Ordered pair: (x, y) = (abscissa, ordinate)', 'Origin = (0, 0)'],
    formulaSteps: [
      { label: { en: 'x-axis (horizontal) & y-axis (vertical)', ne: 'x-अक्ष र y-अक्ष' }, math: 'Cross at Origin O(0, 0)' },
      { label: { en: 'Read x first, then y', ne: 'पहिले x, अनि y' }, math: '(3, 2): right 3, up 2' },
      { label: { en: 'Four Quadrants', ne: 'चार चतुर्थांश' }, math: 'I(+,+), II(-,+), III(-,-), IV(+,-)' }
    ],
    story: {
      baseState: { px: 3, py: 2 },
      introTeacher: { en: 'Like a treasure map, every point has an address (x, y)!', ne: 'नक्सा जस्तै, समतलको हरेक बिन्दुको ठेगाना (x, y) हुन्छ!' },
      introStudent: { en: 'To plot (3, 2), do I go up 3 first and right 2?', ne: '(3, 2) अंकन गर्न पहिले माथि 3 अनि दायाँ 2 जाने हो?' },
      mistakeStudent: { en: 'Up 3, right 2 ⇒ (2, 3)?', ne: 'माथि 3, दायाँ 2?' },
      fixTeacher: { en: 'Always go ALONG x (left/right) first, then UP/DOWN y! Right 3, Up 2!', ne: 'सधैँ पहिले x-अक्षमा (दायाँ/बायाँ), अनि मात्र y-अक्षमा (माथि/तल) जानुहोस्!' },
      visualExplain: { en: 'Look at the blue point at x = 3, y = 2 in Quadrant I.', ne: 'प्रथम चतुर्थांशमा x = 3, y = 2 भएको निलो बिन्दु हेर्नुहोस्।' },
      formulaExplain: { en: 'First coordinate is x (abscissa), second is y (ordinate).', ne: 'पहिलो अंक x (भुज) र दोस्रो अंक y (कोटि) हो।' },
      exampleLines: ['A(3, 2) → Quadrant I (+, +)', 'B(-2, 3) → Quadrant II (-, +)', 'O(0, 0) → Origin'],
      exampleStudent: { en: 'Walk along the hall (x) before taking the elevator (y)!', ne: 'पहिले तेर्सो x हिँडेर अनि ठाडो y जाने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Move x and y sliders (or click the coordinate grid) to plot (x, y).', ne: 'बिन्दु (x, y) अंकन गर्न स्लाइडर चलाउनुहोस् वा ग्रिडमा थिच्नुहोस्।' },
      initialState: { px: 3, py: 2 },
      controls: [
        { type: 'range', key: 'px', label: { en: 'x', ne: 'x' }, min: -5, max: 5, step: 1 },
        { type: 'range', key: 'py', label: { en: 'y', ne: 'y' }, min: -4, max: 4, step: 1 }
      ],
      formatReadout: (s) => {
        const q = s.px === 0 || s.py === 0 ? 'On Axis' : s.px > 0 && s.py > 0 ? 'Quadrant I' : s.px < 0 && s.py > 0 ? 'Quadrant II' : s.px < 0 ? 'Quadrant III' : 'Quadrant IV';
        return [`Point: (${s.px}, ${s.py})`, `Location: ${q}`];
      },
      onPointer(type, pos, state, dims) {
        if (type !== 'down' || !dims) return;
        const cx = Math.round(dims.width * 0.48);
        const cy = Math.round(dims.height * 0.48);
        const gx = Math.round((pos.x - cx) / 24);
        const gy = Math.round((cy - pos.y) / 24);
        if (gx >= -5 && gx <= 5 && gy >= -4 && gy <= 4) {
          state.px = gx;
          state.py = gy;
        }
      }
    },
    practice: [
      qMcq('cg1-p1', 'In which quadrant does (-3, 4) lie?', '(-3, 4) कुन चतुर्थांशमा पर्छ?', [['Quadrant I', 'प्रथम'], ['Quadrant II', 'द्वितीय'], ['Quadrant III', 'तृतीय'], ['Quadrant IV', 'चतुर्थ']], 1, 'x is negative, y is positive.', 'x ऋणात्मक र y धनात्मक छ।', '(-, +) is Quadrant II.', '(-, +) द्वितीय चतुर्थांश हो।'),
      qNum('cg1-p2', 'What is the x-coordinate (abscissa) of (5, -2)?', '(5, -2) को x-निर्देशाङ्क कति हो?', 5, 'First number in (x, y).', 'पहिलो संख्या।', 'x = 5.', 'x = 5।'),
      qMcq('cg1-p3', 'Coordinates of the Origin are:', 'उद्गम बिन्दुको निर्देशाङ्क के हो?', [['(1, 1)', '(1, 1)'], ['(0, 0)', '(0, 0)'], ['(0, 1)', '(0, 1)'], ['(1, 0)', '(1, 0)']], 1, 'Where x = 0 and y = 0 meet.', 'x=0 र y=0 भेटिने बिन्दु।', '(0, 0).', '(0, 0)।')
    ],
    quiz: [
      qMcq('cg1-q1', 'Where does (4, 0) lie?', '(4, 0) कहाँ पर्छ?', [['x-axis', 'x-अक्षमा'], ['y-axis', 'y-अक्षमा'], ['Quadrant I', 'प्रथम चतुर्थांश'], ['Quadrant IV', 'चतुर्थ चतुर्थांश']], 0, 'y = 0 means on x-axis.', 'y = 0 हुँदा x-अक्षमा पर्छ।', 'On the x-axis.', 'x-अक्षमा पर्छ।'),
      qMcq('cg1-q2', 'Signs in Quadrant III are:', 'तृतीय चतुर्थांशका चिह्न के हुन्?', [['(+, +)', '(+, +)'], ['(-, +)', '(-, +)'], ['(-, -)', '(-, -)'], ['(+, -)', '(+, -)']], 2, 'Left and down.', 'बायाँ र तल।', '(-, -).', '(-, -)।'),
      qNum('cg1-q3', 'Find the ordinate (y-coordinate) of (-4, 7).', '(-4, 7) को y-निर्देशाङ्क कति?', 7, 'Second number in (x, y).', 'दोस्रो संख्या।', '7.', '7।'),
      qMcq('cg1-q4', 'Point (2, -5) lies in:', 'बिन्दु (2, -5) कुनमा पर्छ?', [['Quadrant I', 'प्रथम'], ['Quadrant II', 'द्वितीय'], ['Quadrant III', 'तृतीय'], ['Quadrant IV', 'चतुर्थ']], 3, 'x > 0, y < 0.', 'x > 0, y < 0।', 'Quadrant IV.', 'चतुर्थ चतुर्थांश।'),
      qMcq('cg1-q5', 'Which point lies on the y-axis?', 'कुन बिन्दु y-अक्षमा पर्छ?', [['(3, 0)', '(3, 0)'], ['(0, -4)', '(0, -4)'], ['(2, 2)', '(2, 2)'], ['(-1, 1)', '(-1, 1)']], 1, 'x must be 0.', 'x = 0 हुनुपर्छ।', '(0, -4) has x = 0.', '(0, -4) मा x = 0 छ।')
    ]
  }),

  // Ch 17.2: Distance & Plotting Shapes
  buildTemplatedLesson({
    id: 'coordinate-distance-shapes',
    chapterId: 17,
    title: { en: 'Distance & Shapes on Grid', ne: 'ग्रिडमा दूरी र आकृति' },
    summary: { en: 'Find horizontal/vertical distances between points and form rectangles on the grid.', ne: 'निर्देशाङ्क ग्रिडमा बिन्दु बीचको दूरी र आकृति पत्ता लगाउनुहोस्।' },
    visualType: 'coordGrid',
    keyFormulas: ['Horizontal distance = |x₂ - x₁|', 'Vertical distance = |y₂ - y₁|'],
    formulaSteps: [
      { label: { en: 'Points on same horizontal line', ne: 'तेर्सो रेखाका बिन्दु' }, math: 'From (1, 2) to (5, 2): |5 - 1| = 4' },
      { label: { en: 'Points on same vertical line', ne: 'ठाडो रेखाका बिन्दु' }, math: 'From (2, -1) to (2, 4): |4 - (-1)| = 5' },
      { label: { en: 'Rectangle vertices', ne: 'आयतका शीर्षबिन्दु' }, math: '(0,0), (4,0), (4,3), (0,3)' }
    ],
    story: {
      baseState: { px: 4, py: 3 },
      introTeacher: { en: 'Points sharing the same y-value lie on a horizontal line!', ne: 'उस्तै y-मान भएका बिन्दुहरू एउटै तेर्सो रेखामा पर्छन्!' },
      introStudent: { en: 'What is the distance between (-2, 3) and (4, 3)?', ne: '(-2, 3) र (4, 3) बीचको दूरी कति हुन्छ?' },
      mistakeStudent: { en: 'Is it 4 - 2 = 2?', ne: 'के 4 - 2 = 2 हो?' },
      fixTeacher: { en: 'Include the negative side! 4 - (-2) = 4 + 2 = 6 units!', ne: 'ऋणात्मक भाग पनि गन्नुहोस्! 4 - (-2) = 4 + 2 = 6 एकाइ!' },
      visualExplain: { en: 'Count the grid steps horizontally along y = 3.', ne: 'y = 3 लाइनमा ग्रिड कोठा गन्नुहोस्।' },
      formulaExplain: { en: 'Distance is always |x₂ - x₁| when y matches, or |y₂ - y₁| when x matches.', ne: 'y बराबर हुँदा |x₂ - x₁| र x बराबर हुँदा |y₂ - y₁| दूरी हुन्छ।' },
      exampleLines: ['A(-2, 3), B(4, 3)', 'd = |4 - (-2)| = 6', 'Rectangle (0,0),(4,0),(4,3),(0,3)'],
      exampleStudent: { en: '6 grid units from -2 to +4!', ne: '-2 देखि +4 सम्म ६ एकाइ रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Move point (x, y) to measure its horizontal & vertical distance from O(0, 0).', ne: 'बिन्दु (x, y) सारेर उद्गम बिन्दुदेखिको दूरी हेर्नुहोस्।' },
      initialState: { px: 4, py: 3 },
      controls: [
        { type: 'range', key: 'px', label: { en: 'x', ne: 'x' }, min: -5, max: 5, step: 1 },
        { type: 'range', key: 'py', label: { en: 'y', ne: 'y' }, min: -4, max: 4, step: 1 }
      ],
      formatReadout: (s) => [`From O(0,0) to (${s.px},${s.py})`, `Horiz = ${Math.abs(s.px)}, Vert = ${Math.abs(s.py)}`]
    },
    practice: [
      qNum('cd-p1', 'Find the distance between (1, 4) and (6, 4).', '(1, 4) र (6, 4) बीचको दूरी कति?', 5, '6 - 1.', '6 - 1।', '5 units.', '5 एकाइ।'),
      qNum('cd-p2', 'Find the distance between (-3, 2) and (2, 2).', '(-3, 2) र (2, 2) बीचको दूरी कति?', 5, '2 - (-3).', '2 - (-3)।', '2 + 3 = 5 units.', '5 एकाइ।'),
      qNum('cd-p3', 'Find the area of rectangle with corners (0,0), (5,0), (5,3), (0,3).', '(0,0), (5,0), (5,3), (0,3) आयतको क्षेत्रफल कति?', 15, 'Length 5 × Width 3.', 'लम्बाइ 5 × चौडाइ 3।', '5 × 3 = 15 sq units.', '15 वर्ग एकाइ।')
    ],
    quiz: [
      qNum('cd-q1', 'Distance between (2, 1) and (2, 8) is:', '(2, 1) र (2, 8) बीचको दूरी कति?', 7, '8 - 1.', '8 - 1।', '7 units.', '7 एकाइ।'),
      qNum('cd-q2', 'Distance between (0, -4) and (0, 3) is:', '(0, -4) र (0, 3) बीचको दूरी कति?', 7, '3 - (-4).', '3 - (-4)।', '7 units.', '7 एकाइ।'),
      qMcq('cd-q3', 'Points (1, 5), (3, 5), (7, 5) all lie on a:', '(1, 5), (3, 5), (7, 5) बिन्दुहरू केमा पर्छन्?', [['Vertical line', 'ठाडो रेखा'], ['Horizontal line', 'तेर्सो रेखा'], ['Circle', 'वृत्त'], ['y-axis', 'y-अक्ष']], 1, 'All have y = 5.', 'सबैको y = 5 छ।', 'Horizontal line y = 5.', 'तेर्सो रेखा y = 5 मा।'),
      qNum('cd-q4', 'Fourth corner of rectangle (0,0), (4,0), (4,2) is (0, y). Find y.', '(0,0), (4,0), (4,2) आयतको चौथो कुना (0, y) मा y कति?', 2, 'Height matches (4, 2).', 'उचाइ (4, 2) जति नै।', 'y = 2.', 'y = 2।'),
      qNum('cd-q5', 'Midpoint x-coordinate between (2, 0) and (8, 0) is:', '(2, 0) र (8, 0) को मध्यबिन्दु x कति?', 5, '(2 + 8) ÷ 2.', '(2 + 8) ÷ 2।', '10 ÷ 2 = 5.', '5।')
    ]
  }),

  // Ch 18.1: Symmetry
  buildTemplatedLesson({
    id: 'line-rotational-symmetry',
    chapterId: 18,
    title: { en: 'Line & Rotational Symmetry', ne: 'रेखीय र घूर्णन सममिति' },
    summary: { en: 'Identify lines of symmetry and order of rotational symmetry in regular shapes.', ne: 'नियमित आकृतिहरूमा सममितिको रेखा र घूर्णन क्रम पत्ता लगाउनुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Line of symmetry folds shape into 2 exact halves', 'Regular n-gon has n lines of symmetry'],
    formulaSteps: [
      { label: { en: 'Mirror fold test', ne: 'ऐना/पट्ट्याउने परीक्षण' }, math: 'Left half matches Right half' },
      { label: { en: 'Common shapes', ne: 'सामान्य आकृति' }, math: 'Rectangle: 2, Square: 4, Eq. Triangle: 3' },
      { label: { en: 'Circle symmetry', ne: 'वृत्तको सममिति' }, math: 'Infinite lines of symmetry' },
      { label: { en: 'Rotational order', ne: 'घूर्णन क्रम' }, math: 'Matches within 360° turn' }
    ],
    story: {
      baseState: { mode: 'symmetry', shift: 40 },
      introTeacher: { en: 'Fold a butterfly along its center line — both halves match! That is Line Symmetry!', ne: 'पुतलीलाई बीचबाट पट्ट्याउँदा दुवै भाग मिल्छन् — यही रेखीय सममिति हो!' },
      introStudent: { en: 'How many lines of symmetry does a rectangle have? Is it 4 like a square?', ne: 'आयतमा कति सममितिका रेखा हुन्छन्? के वर्ग जस्तै ४ वटा?' },
      mistakeStudent: { en: 'Maybe diagonals fold a rectangle neatly too?', ne: 'सायद विकर्णमा पट्ट्याउँदा पनि मिल्छ कि?' },
      fixTeacher: { en: 'Try folding a paper rectangle on its diagonal — the corners don’t match! A rectangle has only 2!', ne: 'कागजको आयत विकर्णमा पट्ट्याउँदा कुना मिल्दैन! आयतमा २ वटा मात्र हुन्छन्!' },
      visualExplain: { en: 'The dashed red line is a mirror reflecting left triangle onto right triangle.', ne: 'रातो धर्का ऐना हो जसले बायाँ आकारलाई दायाँतिर परावर्तन गर्छ।' },
      formulaExplain: { en: 'Regular polygons with n sides always have n lines of symmetry.', ne: 'n भुजा भएको समबहुभुजमा n वटै सममितिका रेखा हुन्छन्।' },
      exampleLines: ['Rectangle: 2 lines', 'Square: 4 lines', 'Circle: Infinite lines'],
      exampleStudent: { en: 'Square has 4, rectangle has 2!', ne: 'वर्गमा ४, आयतमा २!' }
    },
    interactiveSpec: {
      instructions: { en: 'Move the mirror distance to see symmetric reflection across the line.', ne: 'सममिति रेखाको दूरी बदलेर परावर्तन हेर्नुहोस्।' },
      initialState: { mode: 'symmetry', shift: 40 },
      controls: [{ type: 'range', key: 'shift', label: { en: 'Distance', ne: 'दूरी' }, min: 10, max: 70, step: 10 }],
      formatReadout: (s) => [`Mirror Distance = ${s.shift}`, 'Left Half ≅ Right Half']
    },
    practice: [
      qNum('sy1-p1', 'How many lines of symmetry does a square have?', 'वर्गमा कतिवटा सममितिका रेखा हुन्छन्?', 4, '2 midlines + 2 diagonals.', '२ मध्यरेखा + २ विकर्ण।', '4 lines of symmetry.', '४ वटा हुन्छन्।'),
      qNum('sy1-p2', 'How many lines of symmetry does a rectangle have?', 'आयतमा कतिवटा सममितिका रेखा हुन्छन्?', 2, 'Horizontal and vertical midlines only.', 'तेर्सो र ठाडो मध्यरेखा मात्र।', '2 lines of symmetry.', '२ वटा हुन्छन्।'),
      qNum('sy1-p3', 'How many lines of symmetry does an equilateral triangle have?', 'समबाहु त्रिभुजमा कतिवटा सममितिका रेखा हुन्छन्?', 3, 'One through each vertex.', 'प्रत्येक शीर्षबिन्दुबाट १-१।', '3 lines of symmetry.', '३ वटा हुन्छन्।')
    ],
    quiz: [
      qNum('sy1-q1', 'Lines of symmetry in a regular pentagon:', 'समपञ्चभुजमा कति सममितिका रेखा हुन्छन्?', 5, 'Regular n-gon has n lines.', 'समबहुभुजमा भुजा जति नै।', '5.', '5।'),
      qMcq('sy1-q2', 'How many lines of symmetry does a circle have?', 'वृत्तमा कतिवटा सममितिका रेखा हुन्छन्?', [['2', '2'], ['4', '4'], ['360', '360'], ['Infinite', 'अनन्त']], 3, 'Every diameter is a line of symmetry.', 'हरेक व्यास सममितिको रेखा हो।', 'Infinite.', 'अनन्त।'),
      qNum('sy1-q3', 'Order of rotational symmetry of a square is:', 'वर्गको घूर्णन सममितिको क्रम कति हो?', 4, 'Matches every 90° turn.', 'हरेक 90° मा मिल्छ।', '360° ÷ 90° = 4.', '4।'),
      qMcq('sy1-q4', 'Which letter has BOTH horizontal and vertical line symmetry?', 'कुन अक्षरमा तेर्सो र ठाडो दुवै सममिति छ?', [['A', 'A'], ['B', 'B'], ['H', 'H'], ['F', 'F']], 2, 'Check folding top-bottom and left-right.', 'माथि-तल र बायाँ-दायाँ दुवै।', 'H has both.', 'H मा दुवै छन्।'),
      qNum('sy1-q5', 'Lines of symmetry of a scalene triangle:', 'विषमबाहु त्रिभुजमा कति सममितिका रेखा हुन्छन्?', 0, 'All 3 sides are different.', 'सबै भुजा फरक छन्।', '0.', '0।')
    ]
  }),

  // Ch 18.2: Tessellation
  buildTemplatedLesson({
    id: 'tessellation-patterns',
    chapterId: 18,
    title: { en: 'Tessellation (Tiling Patterns)', ne: 'टेसेलेसन (टाइल ढाँचा)' },
    summary: { en: 'Learn why shapes tessellate when angles meeting at a vertex sum to 360°.', ne: 'एउटा बिन्दुमा भेटिने कोणहरूको योग 360° हुँदा टेसेलेसन बन्ने नियम सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Tessellation = no gaps, no overlaps', 'Angles at a vertex must sum to 360°'],
    formulaSteps: [
      { label: { en: 'Vertex angle rule', ne: 'शीर्षबिन्दु कोण नियम' }, math: 'Sum at vertex = 360°' },
      { label: { en: 'Squares (90° each)', ne: 'वर्ग (९०° प्रति)' }, math: '4 × 90° = 360° (Tessellates ✓)' },
      { label: { en: 'Eq. Triangles (60°)', ne: 'समबाहु त्रिभुज (६०°)' }, math: '6 × 60° = 360° (Tessellates ✓)' },
      { label: { en: 'Regular Pentagon (108°)', ne: 'समपञ्चभुज (१०८°)' }, math: '360 ÷ 108 ≠ whole (Fails ✗)' }
    ],
    story: {
      baseState: { mode: 'triangle', a1: 60, a2: 60 },
      introTeacher: { en: 'Floor tiles cover a floor with NO gaps and NO overlaps — that is Tessellation!', ne: 'भुइँका टाइलहरू बीचमा खाली नराखी र नखप्टाई मिल्छन् — यही टेसेलेसन हो!' },
      introStudent: { en: 'Can regular pentagons (108°) tile a floor cleanly?', ne: 'के समपञ्चभुज (108°) टाइलहरू बिना खाली ठाउँ मिल्छन्?' },
      mistakeStudent: { en: 'All regular shapes should tile, right?', ne: 'सबै समबहुभुज मिल्नुपर्ने होइन र?' },
      fixTeacher: { en: '360° must divide evenly by the corner angle! 360° ÷ 108° = 3.33 (leaves a 36° gap)!', ne: '360° लाई कुनाको कोणले पूर्ण भाग जानुपर्छ! 360° ÷ 108° = 3.33 (खाली ठाउँ रहन्छ)!' },
      visualExplain: { en: 'Six 60° equilateral triangles meet seamlessly around a point (6 × 60° = 360°).', ne: '६ वटा 60° त्रिभुज एउटा बिन्दुमा मिलेर 360° बनाउँछन्।' },
      formulaExplain: { en: 'Only regular triangles (60°), squares (90°), and hexagons (120°) tessellate alone.', ne: 'समबाहु त्रिभुज, वर्ग र समषड्भुज मात्र एक्लै टेसेलेट हुन्छन्।' },
      exampleLines: ['6 × 60° = 360° ✓', '4 × 90° = 360° ✓', '3 × 120° = 360° ✓'],
      exampleStudent: { en: '360° ÷ angle must be a whole number!', ne: '360° ÷ कोण पूर्ण संख्या हुनुपर्ने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Test corner angle θ to check if 360° divides evenly to tessellate.', ne: 'कुनाको कोण θ राखेर 360° सँग मिल्छ कि जाँच्नुहोस्।' },
      initialState: { mode: 'triangle', a1: 60, a2: 60, tileAngle: 60 },
      controls: [{
        type: 'buttons', key: 'tileAngle', label: { en: 'Tile Angle', ne: 'टाइल कोण' },
        options: [
          { value: 60, label: '60° (Triangle)' },
          { value: 90, label: '90° (Square)' },
          { value: 108, label: '108° (Pentagon)' },
          { value: 120, label: '120° (Hexagon)' }
        ]
      }],
      formatReadout: (s) => {
        const ang = s.tileAngle || 60;
        const ok = 360 % ang === 0;
        return [`Angle = ${ang}°`, ok ? `Tessellates! ${360 / ang} × ${ang}° = 360°` : `Fails! 360 ÷ ${ang} = ${(360 / ang).toFixed(2)}`];
      }
    },
    practice: [
      qNum('ts-p1', 'What must the angles meeting at a tessellation vertex sum to?', 'टेसेलेसनको एक बिन्दुमा भेटिने कोणको योग कति हुनुपर्छ?', 360, 'One complete turn.', 'एक पूर्ण चक्र।', '360°.', '360° हुनुपर्छ।', '°'),
      qNum('ts-p2', 'How many regular hexagons (120° each) meet at one vertex?', 'एक बिन्दुमा कतिवटा समषड्भुज (120°) मिल्छन्?', 3, '360 ÷ 120.', '360 ÷ 120।', '3 × 120° = 360°.', '३ वटा मिल्छन्।'),
      qMcq('ts-p3', 'Which regular polygon CANNOT tessellate on its own?', 'कुन समबहुभुज एक्लै टेसेलेट हुँदैन?', [['Equilateral triangle', 'समबाहु त्रिभुज'], ['Square', 'वर्ग'], ['Regular pentagon', 'समपञ्चभुज'], ['Regular hexagon', 'समषड्भुज']], 2, '108° does not divide 360°.', '108° ले 360° लाई पूरा भाग जाँदैन।', 'Regular pentagon (108°).', 'समपञ्चभुज।')
    ],
    quiz: [
      qNum('ts-q1', 'How many 60° triangles meet at a point in a tessellation?', 'टेसेलेसनमा एक बिन्दुमा कतिवटा 60° त्रिभुज मिल्छन्?', 6, '360 ÷ 60.', '360 ÷ 60।', '6.', '6।'),
      qNum('ts-q2', 'How many squares (90°) meet at one vertex?', 'एक बिन्दुमा कतिवटा वर्ग (90°) मिल्छन्?', 4, '360 ÷ 90.', '360 ÷ 90।', '4.', '4।'),
      qMcq('ts-q3', 'A tessellation must have:', 'टेसेलेसनमा के हुनुपर्छ?', [['Small gaps', 'सानो खाली ठाउँ'], ['Overlapping corners', 'खप्टिएका कुना'], ['No gaps and no overlaps', 'न खाली न खप्टिने'], ['Only circles', 'वृत्त मात्र']], 2, 'Tiles fit edge-to-edge.', 'टाइल पूरै मिल्नुपर्छ।', 'No gaps and no overlaps.', 'खाली र खप्टिने हुनुहुँदैन।'),
      qMcq('ts-q4', 'Honeycomb cells naturally tessellate using:', 'मौरीको चाकामा कुन आकार टेसेलेट हुन्छ?', [['Pentagons', 'पञ्चभुज'], ['Hexagons', 'षड्भुज'], ['Circles', 'वृत्त'], ['Octagons', 'अष्टभुज']], 1, '6-sided 120° cells.', '६ भुजा भएका कोठा।', 'Regular hexagons.', 'समषड्भुज।'),
      qNum('ts-q5', 'Three angles meeting at a vertex are 90°, 90°, and x°. Find x.', 'एक बिन्दुमा 90°, 90° र x° भेटिए x कति?', 180, '360 - 180.', '360 - 180।', 'x = 180°.', '180°।', '°')
    ]
  }),

  // Ch 19.1: Reflection & Translation
  buildTemplatedLesson({
    id: 'reflection-translation',
    chapterId: 19,
    title: { en: 'Reflection & Translation', ne: 'परावर्तन र स्थानान्तरण' },
    summary: { en: 'Reflect points across axes and slide shapes by translation vectors (dx, dy).', ne: 'अक्षमा परावर्तन र (dx, dy) द्वारा आकृतिको स्थानान्तरण सिक्नुहोस्।' },
    visualType: 'polygon',
    keyFormulas: ['Reflect in x-axis: (x, y) → (x, -y)', 'Reflect in y-axis: (x, y) → (-x, y)', 'Translate: (x, y) → (x+a, y+b)'],
    formulaSteps: [
      { label: { en: 'Reflection across y-axis', ne: 'y-अक्षमा परावर्तन' }, math: '(x, y) → (-x, y)' },
      { label: { en: 'Reflection across x-axis', ne: 'x-अक्षमा परावर्तन' }, math: '(x, y) → (x, -y)' },
      { label: { en: 'Translation (slide)', ne: 'स्थानान्तरण (सार्ने)' }, math: '(x, y) → (x + a, y + b)' }
    ],
    story: {
      baseState: { mode: 'transform', shift: 45 },
      introTeacher: { en: 'Reflection flips a shape across a mirror line; Translation slides it without turning!', ne: 'परावर्तनले आकारलाई ऐनामा उल्ट्याउँछ; स्थानान्तरणले नघुमाई सिधै सार्छ!' },
      introStudent: { en: 'When reflecting (3, 2) across the x-axis, does x change sign?', ne: '(3, 2) लाई x-अक्षमा परावर्तन गर्दा के x को चिह्न बदलिन्छ?' },
      mistakeStudent: { en: 'Reflect in x-axis ⇒ (-3, 2)?', ne: 'x-अक्षमा परावर्तन ⇒ (-3, 2)?' },
      fixTeacher: { en: 'Flipping across the horizontal x-axis flips UP to DOWN, so y changes sign: (3, -2)!', ne: 'तेर्सो x-अक्षमा उल्ट्याउँदा माथिबाट तल जान्छ, त्यसैले y को चिह्न बदलिन्छ: (3, -2)!' },
      visualExplain: { en: 'Both original and image stay the exact same size (congruent).', ne: 'मूल र प्रतिबिम्ब आकार दुवै बराबर रहन्छन्।' },
      formulaExplain: { en: 'x-axis reflection negates y; y-axis reflection negates x.', ne: 'x-अक्षमा y बदलिन्छ; y-अक्षमा x बदलिन्छ।' },
      exampleLines: ['(3, 2) in x-axis → (3, -2)', '(3, 2) in y-axis → (-3, 2)', 'Translate (+2, +1) → (5, 3)'],
      exampleStudent: { en: 'Whichever axis is the mirror stays unchanged; the other flips!', ne: 'जुन अक्ष ऐना हो त्यो उही रहन्छ, अर्कोको चिह्न बदलिन्छ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust mirror offset to inspect reflection distance.', ne: 'दूरी बदलेर परावर्तन हेर्नुहोस्।' },
      initialState: { mode: 'transform', shift: 45 },
      controls: [{ type: 'range', key: 'shift', label: { en: 'Shift', ne: 'सराइ' }, min: 15, max: 75, step: 15 }],
      formatReadout: (s) => [`Mirror Distance = ${s.shift}`, '(x, y) → (-x, y)']
    },
    practice: [
      qMcq('tf1-p1', 'Reflect (4, 5) across the x-axis.', '(4, 5) लाई x-अक्षमा परावर्तन गर्नुहोस्।', [['(-4, 5)', '(-4, 5)'], ['(4, -5)', '(4, -5)'], ['(-4, -5)', '(-4, -5)'], ['(5, 4)', '(5, 4)']], 1, 'Negate y-coordinate.', 'y-निर्देशाङ्कको चिह्न बदल्नुहोस्।', '(4, -5).', '(4, -5) हुन्छ।'),
      qMcq('tf1-p2', 'Reflect (4, 5) across the y-axis.', '(4, 5) लाई y-अक्षमा परावर्तन गर्नुहोस्।', [['(-4, 5)', '(-4, 5)'], ['(4, -5)', '(4, -5)'], ['(-4, -5)', '(-4, -5)'], ['(5, 4)', '(5, 4)']], 0, 'Negate x-coordinate.', 'x-निर्देशाङ्कको चिह्न बदल्नुहोस्।', '(-4, 5).', '(-4, 5) हुन्छ।'),
      qMcq('tf1-p3', 'Translate (2, 3) by (+4, -1).', '(2, 3) लाई (+4, -1) ले स्थानान्तरण गर्नुहोस्।', [['(6, 2)', '(6, 2)'], ['(6, 4)', '(6, 4)'], ['(-2, 4)', '(-2, 4)'], ['(8, -3)', '(8, -3)']], 0, 'Add 4 to x and -1 to y.', 'x मा 4 र y मा -1 जोड्नुहोस्।', '(2+4, 3-1) = (6, 2).', '(6, 2) हुन्छ।')
    ],
    quiz: [
      qMcq('tf1-q1', 'Image of (-2, 6) reflected in x-axis is:', '(-2, 6) को x-अक्षमा परावर्तन के हुन्छ?', [['(2, 6)', '(2, 6)'], ['(-2, -6)', '(-2, -6)'], ['(2, -6)', '(2, -6)'], ['(6, -2)', '(6, -2)']], 1, 'Negate y only.', 'y मात्र उल्टाउनुहोस्।', '(-2, -6).', '(-2, -6)।'),
      qMcq('tf1-q2', 'Image of (-3, -4) reflected in y-axis is:', '(-3, -4) को y-अक्षमा परावर्तन के हुन्छ?', [['(3, -4)', '(3, -4)'], ['(-3, 4)', '(-3, 4)'], ['(3, 4)', '(3, 4)'], ['(-4, -3)', '(-4, -3)']], 0, 'Negate x only.', 'x मात्र उल्टाउनुहोस्।', '(3, -4).', '(3, -4)।'),
      qNum('tf1-q3', 'Translate (1, 5) by (+3, +2). Find new x-coordinate.', '(1, 5) लाई (+3, +2) सार्दा नयाँ x कति?', 4, '1 + 3.', '1 + 3।', '4.', '4।'),
      qMcq('tf1-q4', 'Which transformation slides a shape without flipping or turning?', 'नउल्ट्याई र नघुमाई आकार सार्ने क्रिया कुन हो?', [['Reflection', 'परावर्तन'], ['Translation', 'स्थानान्तरण'], ['Rotation', 'घूर्णन'], ['Enlargement', 'विस्तार']], 1, 'Slide.', 'सिधा सार्ने।', 'Translation.', 'स्थानान्तरण।'),
      qMcq('tf1-q5', 'Does reflection change the size of a triangle?', 'के परावर्तनले त्रिभुजको साइज बदल्छ?', [['Yes, doubles it', 'दोब्बर हुन्छ'], ['Yes, halves it', 'आधा हुन्छ'], ['No, size stays identical', 'होइन, उस्तै रहन्छ'], ['Only angles change', 'कोण मात्र बदलिन्छ']], 2, 'Rigid motion preserves size.', 'आकार र साइज बराबर रहन्छ।', 'No, size stays identical.', 'होइन, साइज उस्तै रहन्छ।')
    ]
  }),

  // Ch 19.2: Rotation
  buildTemplatedLesson({
    id: 'rotation-turns',
    chapterId: 19,
    title: { en: 'Rotation (90° & 180°)', ne: 'घूर्णन (९०° र १८०°)' },
    summary: { en: 'Rotate points 90° clockwise, 90° anticlockwise, and 180° around the origin.', ne: 'उद्गम बिन्दु वरिपरि ९०° र १८०° घूर्णन नियम सिक्नुहोस्।' },
    visualType: 'angles',
    keyFormulas: ['180° around O: (x, y) → (-x, -y)', '90° anticlockwise: (x, y) → (-y, x)'],
    formulaSteps: [
      { label: { en: 'Center & Angle of rotation', ne: 'घूर्णन केन्द्र र कोण' }, math: 'Turn about O(0, 0)' },
      { label: { en: '90° Anticlockwise (+90°)', ne: '९०° घडी विपरीत (+90°)' }, math: '(x, y) → (-y, x)' },
      { label: { en: '90° Clockwise (-90°)', ne: '९०° घडी दिशा (-90°)' }, math: '(x, y) → (y, -x)' },
      { label: { en: '180° Half Turn', ne: '१८०° आधा घुमाइ' }, math: '(x, y) → (-x, -y)' }
    ],
    story: {
      baseState: { angleDeg: 90 },
      introTeacher: { en: 'Rotation turns a ray or shape around a fixed center like a clock hand!', ne: 'घूर्णनले घडीको सुई जस्तै निश्चित केन्द्र वरिपरि आकार घुमाउँछ!' },
      introStudent: { en: 'In a 180° turn around (0, 0), is clockwise different from anticlockwise?', ne: '(0, 0) वरिपरि 180° घुमाउँदा घडी दिशा र विपरीत फरक हुन्छन्?' },
      mistakeStudent: { en: 'Clockwise 180° ≠ Anticlockwise 180°?', ne: 'के ती फरक हुन्छन्?' },
      fixTeacher: { en: '180° is a half-turn — both directions land at the EXACT same point (-x, -y)!', ne: '180° भनेको आधा चक्र हो — दुवै दिशाबाट ठ्याक्कै उही बिन्दु (-x, -y) मा पुगिन्छ!' },
      visualExplain: { en: 'Rotating ray OB by 90° makes a quarter turn.', ne: 'किरण OB लाई 90° घुमाउँदा एक चौथाइ चक्र बन्छ।' },
      formulaExplain: { en: 'Swap x and y for 90° turns; negate both for 180°.', ne: '90° मा x र y साटिन्छन्; 180° मा दुवैको चिह्न बदलिन्छ।' },
      exampleLines: ['P(3, 1):', '180° → (-3, -1)', '+90° anticlockwise → (-1, 3)'],
      exampleStudent: { en: 'Half-turn 180° always gives (-x, -y)!', ne: '180° घुमाउँदा सधैँ (-x, -y) आउने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Rotate angle θ to visualize 90° quarter turn and 180° half turn.', ne: '९०° र १८०° घूर्णन हेर्न कोण घुमाउनुहोस्।' },
      initialState: { angleDeg: 90 },
      controls: [{
        type: 'buttons', key: 'angleDeg', label: { en: 'Turn', ne: 'घुमाइ' },
        options: [
          { value: 90, label: '90° Quarter' },
          { value: 180, label: '180° Half' }
        ]
      }],
      formatReadout: (s) => [s.angleDeg === 90 ? '90° (+): (x,y)→(-y,x)' : '180°: (x,y)→(-x,-y)']
    },
    practice: [
      qMcq('rt-p1', 'Rotate (3, 4) by 180° about the origin.', '(3, 4) लाई उद्गम वरिपरि 180° घुमाउनुहोस्।', [['(-3, 4)', '(-3, 4)'], ['(3, -4)', '(3, -4)'], ['(-3, -4)', '(-3, -4)'], ['(4, 3)', '(4, 3)']], 2, '(x, y) → (-x, -y).', '(x, y) → (-x, -y)।', '(-3, -4).', '(-3, -4) हुन्छ।'),
      qMcq('rt-p2', 'Rotate (2, 5) by 90° anticlockwise about origin.', '(2, 5) लाई 90° घडी विपरीत घुमाउनुहोस्।', [['(-5, 2)', '(-5, 2)'], ['(5, -2)', '(5, -2)'], ['(-2, -5)', '(-2, -5)'], ['(2, -5)', '(2, -5)']], 0, '(x, y) → (-y, x).', '(x, y) → (-y, x)।', '(-5, 2).', '(-5, 2) हुन्छ।'),
      qMcq('rt-p3', 'Rotate (2, 5) by 90° clockwise about origin.', '(2, 5) लाई 90° घडी दिशामा घुमाउनुहोस्।', [['(-5, 2)', '(-5, 2)'], ['(5, -2)', '(5, -2)'], ['(-2, 5)', '(-2, 5)'], ['(-5, -2)', '(-5, -2)']], 1, '(x, y) → (y, -x).', '(x, y) → (y, -x)।', '(5, -2).', '(5, -2) हुन्छ।')
    ],
    quiz: [
      qMcq('rt-q1', '180° rotation of (-2, 5) about origin is:', '(-2, 5) को 180° घूर्णन के हुन्छ?', [['(2, -5)', '(2, -5)'], ['(2, 5)', '(2, 5)'], ['(-2, -5)', '(-2, -5)'], ['(5, -2)', '(5, -2)']], 0, 'Negate both coordinates.', 'दुवैको चिह्न बदल्नुहोस्।', '(2, -5).', '(2, -5)।'),
      qNum('rt-q2', 'A full rotation is how many degrees?', 'एक पूरा घूर्णन कति डिग्री हुन्छ?', 360, 'Full circle.', 'पूरा वृत्त।', '360°.', '360°।', '°'),
      qMcq('rt-q3', '90° anticlockwise rotation of (1, 0) is:', '(1, 0) लाई 90° घडी विपरीत घुमाउँदा कहाँ पुग्छ?', [['(0, 1)', '(0, 1)'], ['(0, -1)', '(0, -1)'], ['(-1, 0)', '(-1, 0)'], ['(1, 1)', '(1, 1)']], 0, 'Turns from +x axis to +y axis.', '+x अक्षबाट +y अक्षमा जान्छ।', '(0, 1).', '(0, 1)।'),
      qMcq('rt-q4', 'Rotating 360° brings a point back to:', '360° घुमाउँदा बिन्दु कहाँ आइपुग्छ?', [['Origin', 'उद्गममा'], ['Its original position', 'आफ्नै पुरानो स्थानमा'], ['Opposite quadrant', 'विपरीत चतुर्थांशमा'], ['y-axis', 'y-अक्षमा']], 1, 'Full turn.', 'पूरा फन्को।', 'Original position.', 'आफ्नै पुरानो स्थानमा।'),
      qMcq('rt-q5', 'Does rotation change side lengths of a triangle?', 'के घूर्णनले त्रिभुजका भुजाको लम्बाइ बदल्छ?', [['Yes', 'बदल्छ'], ['No', 'बदल्दैन'], ['Only hypotenuse', 'कर्ण मात्र'], ['Doubles them', 'दोब्बर गर्छ']], 1, 'Rotation is rigid.', 'लम्बाइ बराबर रहन्छ।', 'No.', 'बदल्दैन।')
    ]
  }),

  // Ch 20.1: Bar Graphs
  buildTemplatedLesson({
    id: 'data-bar-graphs',
    chapterId: 20,
    title: { en: 'Frequency Tables & Bar Graphs', ne: 'आवृत्ति तालिका र स्तम्भ चित्र' },
    summary: { en: 'Organize raw data with tally marks and interpret bar graphs accurately.', ne: 'ट्याली चिह्नले तथ्याङ्क व्यवस्थित गरी स्तम्भ चित्र पढ्न र बनाउन सिक्नुहोस्।' },
    visualType: 'dataChart',
    keyFormulas: ['Tally marks group in 5s (|||| crossed)', 'Bar height = Frequency'],
    formulaSteps: [
      { label: { en: 'Tally & Frequency', ne: 'ट्याली र आवृत्ति' }, math: 'Count occurrences of each item' },
      { label: { en: 'Equal bar widths & gaps', ne: 'बराबर चौडाइ र दूरी' }, math: 'Uniform spacing on horizontal axis' },
      { label: { en: 'Read bar height', ne: 'स्तम्भको उचाइ' }, math: 'Height on y-axis = frequency' }
    ],
    story: {
      baseState: { bars: [4, 7, 5, 8], labels: ['Mon', 'Tue', 'Wed', 'Thu'] },
      introTeacher: { en: 'A Bar Graph turns numbers into easy-to-compare vertical bars!', ne: 'स्तम्भ चित्रले संख्याहरूलाई तुलना गर्न सजिलो स्तम्भमा देखाउँछ!' },
      introStudent: { en: 'In a bar graph, can the bars have different widths or touch randomly?', ne: 'के स्तम्भ चित्रमा स्तम्भहरूको चौडाइ फरक-फरक राख्न मिल्छ?' },
      mistakeStudent: { en: 'Make popular bars wider?', ne: 'बढी मान भएको स्तम्भ अलि चौडा बनाउने?' },
      fixTeacher: { en: 'Never! Every bar must have EQUAL width and EQUAL spacing — only the HEIGHT shows the value!', ne: 'होइन! सबै स्तम्भको चौडाइ र दूरी बराबर हुनुपर्छ — उचाइले मात्र मान देखाउँछ!' },
      visualExplain: { en: 'Notice Thursday has the tallest bar (8) and Monday the shortest (4).', ne: 'बिहीबारको स्तम्भ सबैभन्दा अग्लो (8) र सोमबारको सानो (4) छ।' },
      formulaExplain: { en: 'Total frequency is the sum of all bar heights.', ne: 'कुल आवृत्ति सबै स्तम्भका मानको योग हो।' },
      exampleLines: ['Mon=4, Tue=7, Wed=5, Thu=8', 'Total = 4+7+5+8 = 24', 'Highest = Thu (8)'],
      exampleStudent: { en: 'Equal widths, clear scale, and height shows frequency!', ne: 'समान चौडाइ र उचाइले आवृत्ति देखाउने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust bar heights to see live bar graph & sum updates.', ne: 'स्तम्भको मान बदलेर कुल योग हेर्नुहोस्।' },
      initialState: { bars: [4, 7, 5, 8], labels: ['Mon', 'Tue', 'Wed', 'Thu'], barA: 4, barB: 7 },
      controls: [
        { type: 'range', key: 'barA', label: { en: 'Mon', ne: 'सोम' }, min: 1, max: 10, step: 1 },
        { type: 'range', key: 'barB', label: { en: 'Tue', ne: 'मंगल' }, min: 1, max: 10, step: 1 }
      ],
      formatReadout: (s) => {
        s.bars = [s.barA ?? 4, s.barB ?? 7, 5, 8];
        return [`Mon=${s.bars[0]}, Tue=${s.bars[1]}`, `Total = ${s.bars.reduce((a, b) => a + b, 0)}`];
      }
    },
    practice: [
      qNum('bg-p1', 'Bars show values 4, 7, 5, 8. What is the total frequency?', 'स्तम्भका मान 4, 7, 5, 8 छन्। कुल आवृत्ति कति?', 24, 'Add 4 + 7 + 5 + 8.', 'सबै जोड्नुहोस्।', '4 + 7 + 5 + 8 = 24.', '24 हुन्छ।'),
      qNum('bg-p2', 'In the data 4, 7, 5, 8, what is the range (max - min)?', '4, 7, 5, 8 को विस्तार (Range = अधिकतम - न्यूनतम) कति?', 4, '8 - 4.', '8 - 4।', '8 - 4 = 4.', '4 हुन्छ।'),
      qMcq('bg-p3', 'In a bar graph, all bars must have equal:', 'स्तम्भ चित्रमा सबै स्तम्भको के बराबर हुनुपर्छ?', [['Height', 'उचाइ'], ['Width', 'चौडाइ'], ['Color', 'रङ'], ['Label', 'नाम']], 1, 'Only height varies with data.', 'उचाइ मात्र फरक हुन्छ।', 'Equal width.', 'चौडाइ बराबर हुनुपर्छ।')
    ],
    quiz: [
      qNum('bg-q1', 'One full tally bundle (|||| with slash) equals:', 'एक पूरा ट्याली बन्डल बराबर कति हुन्छ?', 5, '4 vertical + 1 diagonal.', '४ ठाडो + १ छड्के।', '5.', '5।'),
      qNum('bg-q2', 'Bars have heights 10, 15, 20. Total count is:', 'स्तम्भ उचाइ 10, 15, 20 भए कुल कति?', 45, '10 + 15 + 20.', '10 + 15 + 20।', '45.', '45।'),
      qNum('bg-q3', 'Difference between highest (18) and lowest (6) bar is:', 'सबैभन्दा ठूलो (18) र सानो (6) बीचको अन्तर कति?', 12, '18 - 6.', '18 - 6।', '12.', '12।'),
      qMcq('bg-q4', 'Which value represents the frequency on a vertical bar graph?', 'ठाडो स्तम्भ चित्रमा आवृत्ति केले देखाउँछ?', [['Bar width', 'चौडाइ'], ['Bar height', 'उचाइ'], ['Gap size', 'दूरी'], ['Title', 'शीर्षक']], 1, 'Vertical axis.', 'ठाडो अक्ष।', 'Bar height.', 'स्तम्भको उचाइ।'),
      qNum('bg-q5', 'How many tally bundles + singles represent 13?', '13 जनाउन कतिवटा पूरा 5 को बन्डल चाहिन्छ?', 2, '13 = 5 + 5 + 3.', '13 = 5 + 5 + 3।', '2 full bundles (plus 3 singles).', '२ पूरा बन्डल।')
    ]
  }),

  // Ch 20.2: Mean, Median & Mode
  buildTemplatedLesson({
    id: 'data-mean-median-mode',
    chapterId: 20,
    title: { en: 'Mean, Median & Mode', ne: 'मध्यक, मध्यिका र रीत (Mean, Median, Mode)' },
    summary: { en: 'Compute Mean (average), Median (middle sorted value), and Mode (most frequent).', ne: 'तथ्याङ्कको मध्यक (Mean), मध्यिका (Median) र रीत (Mode) निकाल्नुहोस्।' },
    visualType: 'dataChart',
    keyFormulas: ['Mean = Sum of values ÷ Count', 'Median = Middle after sorting,  Mode = Most frequent'],
    formulaSteps: [
      { label: { en: 'Arithmetic Mean (Average)', ne: 'मध्यक (औसत)' }, math: 'Mean = (Σx) / n' },
      { label: { en: 'Median (sort first!)', ne: 'मध्यिका (क्रम मिलाएर बीचको)' }, math: 'Sort: 2, 4, 5, 7, 7 ⇒ Median = 5' },
      { label: { en: 'Mode (most common)', ne: 'रीत (सबैभन्दा धेरै दोहोरिने)' }, math: '7 appears twice ⇒ Mode = 7' }
    ],
    story: {
      baseState: { bars: [2, 4, 5, 7], labels: ['A', 'B', 'C', 'D'] },
      introTeacher: { en: 'Mean, Median, and Mode summarize a dataset with one representative number!', ne: 'मध्यक, मध्यिका र रीतले पूरै तथ्याङ्कलाई एक मुख्य संख्यामा देखाउँछन्!' },
      introStudent: { en: 'For 7, 2, 5, 4, 9 — is the Median just the middle number 5?', ne: '7, 2, 5, 4, 9 को मध्यिका के सिधै बीचको 5 हो?' },
      mistakeStudent: { en: 'What about 9, 2, 7, 4, 5 — middle is 7?', ne: 'के 9, 2, 7, 4, 5 मा बीचको 7 हो?' },
      fixTeacher: { en: 'Always SORT first! Sorted: 2, 4, 5, 7, 9 ⇒ Median is 5, NOT 7!', ne: 'सधैँ पहिले क्रममा मिलाउनुहोस्! 2, 4, 5, 7, 9 ⇒ मध्यिका 5 हो, 7 होइन!' },
      visualExplain: { en: 'Mean levels out all bars to the exact same average height.', ne: 'मध्यकले सबै स्तम्भको बराबर औसत उचाइ दिन्छ।' },
      formulaExplain: { en: 'Mean = Sum ÷ n; Median = middle sorted; Mode = most repeated.', ne: 'मध्यक = योग ÷ संख्या; मध्यिका = क्रमपछिको बीचको; रीत = धेरै आउने।' },
      exampleLines: ['Data: 2, 4, 5, 7, 7', 'Mean = 25 ÷ 5 = 5', 'Median = 5, Mode = 7'],
      exampleStudent: { en: 'Never forget to sort before finding Median!', ne: 'मध्यिका निकाल्दा पहिले क्रममा मिलाउन नबिर्सने!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust bars to observe live Sum and Mean.', ne: 'मान बदलेर योग र मध्यक (Mean) हेर्नुहोस्।' },
      initialState: { bars: [4, 6, 8, 6], labels: ['x₁', 'x₂', 'x₃', 'x₄'], barA: 4, barB: 8 },
      controls: [
        { type: 'range', key: 'barA', label: { en: 'x₁', ne: 'x₁' }, min: 2, max: 10, step: 2 },
        { type: 'range', key: 'barB', label: { en: 'x₂', ne: 'x₂' }, min: 2, max: 10, step: 2 }
      ],
      formatReadout: (s) => {
        s.bars = [s.barA ?? 4, s.barB ?? 8, 6, 6];
        const sum = s.bars.reduce((a, b) => a + b, 0);
        return [`Sum = ${sum}, Count = 4`, `Mean = ${(sum / 4).toFixed(1)}`];
      }
    },
    practice: [
      qNum('mm-p1', 'Find the Mean of 4, 6, 8, 10.', '4, 6, 8, 10 को मध्यक (Mean) कति?', 7, 'Sum ÷ 4.', 'योग ÷ 4।', '(4+6+8+10) ÷ 4 = 28 ÷ 4 = 7.', '7 हुन्छ।'),
      qNum('mm-p2', 'Find the Median of 9, 3, 7, 1, 5.', '9, 3, 7, 1, 5 को मध्यिका (Median) कति?', 5, 'Sort first: 1, 3, 5, 7, 9.', 'पहिले मिलाउनुहोस्: 1, 3, 5, 7, 9।', 'Middle value is 5.', 'बीचको मान 5 हुन्छ।'),
      qNum('mm-p3', 'Find the Mode of 2, 5, 3, 5, 8, 5, 1.', '2, 5, 3, 5, 8, 5, 1 को रीत (Mode) कति?', 5, 'Most frequent number.', 'सबैभन्दा धेरै दोहोरिएको संख्या।', '5 appears 3 times ⇒ Mode = 5.', '5 तीनपटक आएकाले Mode = 5।')
    ],
    quiz: [
      qNum('mm-q1', 'Mean of 10, 20, 30 is:', '10, 20, 30 को मध्यक कति?', 20, '60 ÷ 3.', '60 ÷ 3।', '20.', '20।'),
      qNum('mm-q2', 'Median of 12, 4, 8 is:', '12, 4, 8 को मध्यिका कति?', 8, 'Sort: 4, 8, 12.', 'क्रम: 4, 8, 12।', '8.', '8।'),
      qNum('mm-q3', 'Mode of 4, 6, 4, 9, 4, 2 is:', '4, 6, 4, 9, 4, 2 को रीत कति?', 4, 'Count repeats.', 'दोहोरिएको गन्नुहोस्।', '4.', '4।'),
      qNum('mm-q4', 'The Mean of 5 numbers is 6. What is their Sum?', '५ संख्याको मध्यक 6 भए तिनीहरूको योग कति?', 30, 'Sum = Mean × n.', 'योग = मध्यक × संख्या।', '6 × 5 = 30.', '30।'),
      qMcq('mm-q5', 'Before finding Median, you MUST:', 'मध्यिका निकाल्नुअघि के गर्नैपर्छ?', [['Multiply all numbers', 'सबै गुणन'], ['Sort the data in order', 'बढ्दो वा घट्दो क्रममा मिलाउने'], ['Find Mode first', 'पहिले रीत निकाल्ने'], ['Subtract smallest from largest', 'ठूलोबाट सानो घटाउने']], 1, 'Order matters for middle.', 'बीचको निकाल्न क्रम चाहिन्छ।', 'Sort the data first.', 'पहिले क्रममा मिलाउनुपर्छ।')
    ]
  }),

  // Ch 21.1: Probability Experiments
  buildTemplatedLesson({
    id: 'probability-experiments',
    chapterId: 21,
    title: { en: 'Events & Likelihood', ne: 'घटना र सम्भावनाका प्रकार' },
    summary: { en: 'Classify impossible, unlikely, equally likely, likely, and certain events.', ne: 'असम्भव, कम सम्भाव्य, समान सम्भाव्य र निश्चित घटना छुट्याउनुहोस्।' },
    visualType: 'dataChart',
    keyFormulas: ['Impossible: P = 0  |  Certain: P = 1', 'All probabilities lie from 0 to 1'],
    formulaSteps: [
      { label: { en: 'Sample space (S)', ne: 'सम्भाव्य समूह (S)' }, math: 'Coin: {H, T},  Die: {1,2,3,4,5,6}' },
      { label: { en: 'Impossible event', ne: 'असम्भव घटना' }, math: 'Rolling 7 on a die: P = 0' },
      { label: { en: 'Certain event', ne: 'निश्चित घटना' }, math: 'Rolling ≤ 6 on a die: P = 1' }
    ],
    story: {
      baseState: { mode: 'prob', favorable: 3, total: 6 },
      introTeacher: { en: 'Probability measures how likely an event is — from 0 (Impossible) to 1 (Certain)!', ne: 'सम्भाव्यताले कुनै घटना हुने सम्भावना 0 (असम्भव) देखि 1 (निश्चित) सम्म नाप्छ!' },
      introStudent: { en: 'Can a probability ever be 1.5 or 120%?', ne: 'के सम्भाव्यता 1.5 वा 120% हुन सक्छ?' },
      mistakeStudent: { en: 'If something is super likely, P = 2?', ne: 'यदि पक्का जस्तै छ भने के P = 2 हुन्छ?' },
      fixTeacher: { en: 'Never! Even 100% certain is at most P = 1. Probability is always between 0 and 1!', ne: 'कहिल्यै होइन! १००% निश्चित भए पनि P = 1 मात्र हुन्छ। सम्भाव्यता सधैँ 0 र 1 बीचमा हुन्छ!' },
      visualExplain: { en: 'Out of 6 equal wheel slices, shading 3 gives 3/6 = 0.5 (equally likely).', ne: '६ बराबर भागमध्ये ३ भाग छाया पार्दा 3/6 = 0.5 (आधा सम्भावना) हुन्छ।' },
      formulaExplain: { en: '0 ≤ P(E) ≤ 1 always.', ne: 'सधैँ 0 ≤ P(E) ≤ 1 हुन्छ।' },
      exampleLines: ['Die S = {1,2,3,4,5,6}', 'Rolling 7 → Impossible (0)', 'Rolling 1–6 → Certain (1)'],
      exampleStudent: { en: 'Probability never goes below 0 or above 1!', ne: 'सम्भाव्यता 0 भन्दा सानो र 1 भन्दा ठूलो हुँदैन!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust favorable slices out of total slices to see event likelihood.', ne: 'अनुकूल र कुल भाग बदलेर सम्भावना हेर्नुहोस्।' },
      initialState: { mode: 'prob', favorable: 3, total: 6 },
      controls: [
        { type: 'range', key: 'favorable', label: { en: 'Favorable', ne: 'अनुकूल' }, min: 0, max: 6, step: 1 },
        { type: 'range', key: 'total', label: { en: 'Total', ne: 'कुल' }, min: 2, max: 8, step: 1 }
      ],
      formatReadout: (s) => {
        const fav = Math.min(s.favorable, s.total);
        const p = fav / s.total;
        const tag = p === 0 ? 'Impossible' : p === 1 ? 'Certain' : p === 0.5 ? 'Even Chance' : p > 0.5 ? 'Likely' : 'Unlikely';
        return [`P(E) = ${fav}/${s.total} = ${p.toFixed(2)}`, `Event: ${tag}`];
      }
    },
    practice: [
      qMcq('pb1-p1', 'Rolling a 9 on a standard 6-sided die is:', 'साधारण ६-पाते पासामा 9 आउनु कस्तो घटना हो?', [['Certain', 'निश्चित'], ['Likely', 'सम्भाव्य'], ['Impossible', 'असम्भव'], ['Even', 'बराबर']], 2, 'Die only has 1 to 6.', 'पासामा 1 देखि 6 मात्र हुन्छ।', 'Impossible (P = 0).', 'असम्भव घटना हो।'),
      qMcq('pb1-p2', 'Tossing a fair coin and getting Heads is:', 'निष्पक्ष सिक्का उफार्दा हेड आउनु:', [['Impossible', 'असम्भव'], ['Equally likely (1/2)', 'समान सम्भाव्य (1/2)'], ['Certain', 'निश्चित'], ['P = 2', 'P = 2']], 1, '2 equal outcomes: H or T.', 'H वा T दुई बराबर सम्भावना।', 'Equally likely (50%).', 'समान सम्भाव्य (1/2)।'),
      qNum('pb1-p3', 'How many total outcomes are in the sample space of a fair die?', 'पासा फाल्दा कुल कति सम्भाव्य नतिजा हुन्छन्?', 6, 'Faces 1 to 6.', '1 देखि 6 सम्म।', '6 outcomes.', '६ नतिजा हुन्छन्।')
    ],
    quiz: [
      qNum('pb1-q1', 'Probability of an impossible event is:', 'असम्भव घटनाको सम्भाव्यता कति हुन्छ?', 0, 'Zero chance.', 'शून्य सम्भावना।', '0.', '0।'),
      qNum('pb1-q2', 'Probability of a certain event is:', 'निश्चित घटनाको सम्भाव्यता कति हुन्छ?', 1, '100% = 1.', '१००% = 1।', '1.', '1।'),
      qMcq('pb1-q3', 'Which number CANNOT be a probability?', 'कुन संख्या सम्भाव्यता हुन सक्दैन?', [['0', '0'], ['0.5', '0.5'], ['1', '1'], ['1.4', '1.4']], 3, 'Must be ≤ 1.', '1 भन्दा सानो वा बराबर हुनुपर्छ।', '1.4 > 1 cannot be a probability.', '1.4 > 1 सम्भाव्यता हुन सक्दैन।'),
      qMcq('pb1-q4', 'Sun rising tomorrow is a ___ event.', 'भोलि सूर्य उदाउनु कस्तो घटना हो?', [['Impossible', 'असम्भव'], ['Certain', 'निश्चित'], ['Unlikely', 'असम्भाव्य'], ['Zero', 'शून्य']], 1, 'Sure to happen.', 'पक्का हुने।', 'Certain.', 'निश्चित।'),
      qNum('pb1-q5', 'How many outcomes when tossing 1 coin?', '१ सिक्का उफार्दा कति नतिजा सम्भव छन्?', 2, 'Head or Tail.', 'हेड वा टेल।', '2.', '2।')
    ]
  }),

  // Ch 21.2: Calculating Probability
  buildTemplatedLesson({
    id: 'probability-scale',
    chapterId: 21,
    title: { en: 'Calculating Probability P(E)', ne: 'सम्भाव्यता गणना P(E)' },
    summary: { en: 'Calculate exact probability P(E) = n(E) / n(S) for coins, dice, and colored marbles.', ne: 'P(E) = n(E) / n(S) सूत्र प्रयोग गरी सिक्का, पासा र गुच्चाको सम्भाव्यता निकाल्नुहोस्।' },
    visualType: 'dataChart',
    keyFormulas: ['P(E) = n(E) / n(S)', 'P(not E) = 1 - P(E)'],
    formulaSteps: [
      { label: { en: 'Count favorable n(E)', ne: 'अनुकूल संख्या n(E)' }, math: 'Even on die: {2, 4, 6} ⇒ n(E) = 3' },
      { label: { en: 'Count total n(S)', ne: 'कुल संख्या n(S)' }, math: 'All faces: {1..6} ⇒ n(S) = 6' },
      { label: { en: 'Divide n(E) by n(S)', ne: 'अनुपात निकाल्ने' }, math: 'P(even) = 3/6 = 1/2 = 0.5' },
      { label: { en: 'Complement rule', ne: 'पूरक नियम' }, math: 'P(not E) = 1 - P(E)' }
    ],
    story: {
      baseState: { mode: 'prob', favorable: 2, total: 5 },
      introTeacher: { en: 'A bag has 2 red and 3 blue marbles. What is the probability of picking red?', ne: 'झोलामा २ रातो र ३ निलो गुच्चा छन्। रातो आउने सम्भाव्यता कति?' },
      introStudent: { en: 'Is it 2/3 because there are 2 red and 3 blue?', ne: '२ रातो र ३ निलो भएकाले के 2/3 हो?' },
      mistakeStudent: { en: '2 red ÷ 3 blue = 2/3?', ne: '2 ÷ 3 = 2/3?' },
      fixTeacher: { en: 'Always divide by the TOTAL marbles! 2 + 3 = 5 total, so P(red) = 2/5!', ne: 'सधैँ कुल गुच्चा संख्याले भाग गर्नुहोस्! 2 + 3 = 5 कुल, त्यसैले P(रातो) = 2/5!' },
      visualExplain: { en: '2 out of 5 equal parts are shaded for red.', ne: '५ बराबर भागमध्ये २ भाग रातोका लागि छ।' },
      formulaExplain: { en: 'P(E) = favorable outcomes ÷ total possible outcomes.', ne: 'P(E) = अनुकूल नतिजा ÷ कुल सम्भाव्य नतिजा।' },
      exampleLines: ['2 red + 3 blue = 5 total', 'P(red) = 2/5 = 0.4', 'P(not red) = 1 - 2/5 = 3/5'],
      exampleStudent: { en: 'Denominator is ALWAYS the total n(S) = 5!', ne: 'हरमा सधैँ कुल संख्या n(S) = 5 आउने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Set favorable count n(E) and total n(S) to compute P(E) and P(not E).', ne: 'n(E) र n(S) सेट गरेर P(E) र P(not E) हेर्नुहोस्।' },
      initialState: { mode: 'prob', favorable: 2, total: 5 },
      controls: [
        { type: 'range', key: 'favorable', label: { en: 'n(E)', ne: 'n(E)' }, min: 0, max: 6, step: 1 },
        { type: 'range', key: 'total', label: { en: 'n(S)', ne: 'n(S)' }, min: 2, max: 8, step: 1 }
      ],
      formatReadout: (s) => {
        const fav = Math.min(s.favorable, s.total);
        return [`P(E) = ${fav}/${s.total}`, `P(not E) = ${s.total - fav}/${s.total}`];
      }
    },
    practice: [
      qMcq('pb2-p1', 'Bag has 3 red and 7 green balls. Find P(red).', 'झोलामा ३ रातो र ७ हरियो बल छन्। P(रातो) कति?', [['3/7', '3/7'], ['3/10', '3/10'], ['7/10', '7/10'], ['1/3', '1/3']], 1, 'Total = 3 + 7 = 10.', 'कुल = 3 + 7 = 10।', 'P(red) = 3/10.', '3/10 हुन्छ।'),
      qNum('pb2-p2', 'A fair 6-sided die is rolled. What is P(even) as a decimal?', 'निष्पक्ष पासा फाल्दा जोर संख्या आउने सम्भाव्यता दशमलवमा कति?', 0.5, 'Even = {2, 4, 6} ⇒ 3/6.', 'जोर = {2, 4, 6} ⇒ 3/6।', '3/6 = 0.5.', '0.5 हुन्छ।'),
      qNum('pb2-p3', 'If P(rain) = 0.3, find P(no rain).', 'पानी पर्ने सम्भाव्यता 0.3 भए नपर्ने सम्भाव्यता कति?', 0.7, '1 - 0.3.', '1 - 0.3।', '1 - 0.3 = 0.7.', '0.7 हुन्छ।')
    ],
    quiz: [
      qMcq('pb2-q1', 'Rolling a 5 on a fair 6-sided die has probability:', 'निष्पक्ष पासामा 5 आउने सम्भाव्यता कति?', [['1/5', '1/5'], ['1/6', '1/6'], ['5/6', '5/6'], ['1/2', '1/2']], 1, 'One 5 out of 6 faces.', '६ पातामध्ये एक।', '1/6.', '1/6।'),
      qMcq('pb2-q2', 'Box has 4 blue and 6 yellow pens. Find P(blue).', 'बाकसमा ४ निलो र ६ पहेँलो कलम छन्। P(निलो) कति?', [['4/6', '4/6'], ['2/5', '2/5'], ['3/5', '3/5'], ['1/4', '1/4']], 1, 'Total = 10; 4/10 simplified.', 'कुल = 10; 4/10 को सरल रूप।', '4/10 = 2/5.', '2/5।'),
      qNum('pb2-q3', 'If P(win) = 0.65, find P(lose).', 'जित्ने सम्भाव्यता 0.65 भए हार्ने सम्भाव्यता कति?', 0.35, '1 - 0.65.', '1 - 0.65।', '0.35.', '0.35।'),
      qNum('pb2-q4', '10 cards numbered 1 to 10. Find P(multiple of 5) as a decimal.', '1 देखि 10 सम्मका कार्डमा 5 को गुणज आउने सम्भाव्यता कति?', 0.2, 'Multiples of 5: {5, 10} ⇒ 2/10.', '5 का गुणज {5, 10} ⇒ 2/10।', '2/10 = 0.2.', '0.2।'),
      qMcq('pb2-q5', 'Formula for probability P(E) is:', 'सम्भाव्यता P(E) को सूत्र कुन हो?', [['n(S) / n(E)', 'n(S) / n(E)'], ['n(E) / n(S)', 'n(E) / n(S)'], ['n(E) × n(S)', 'n(E) × n(S)'], ['n(E) + n(S)', 'n(E) + n(S)']], 1, 'Favorable divided by total.', 'अनुकूल ÷ कुल।', 'n(E) / n(S).', 'n(E) / n(S) हो।')
    ]
  })
];
