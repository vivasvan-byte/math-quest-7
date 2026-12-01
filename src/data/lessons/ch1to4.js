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

export const CH1_TO_4_LESSONS = [
  // Ch 1.1: Sets Intro
  buildTemplatedLesson({
    id: 'sets-intro',
    chapterId: 1,
    title: { en: 'Sets & Representation', ne: 'समूह र प्रस्तुति' },
    summary: { en: 'Learn well-defined sets, listing method, set-builder form, and Venn diagrams.', ne: 'सुपरिभाषित समूह, सूची विधि र भेन चित्र सिक्नुहोस्।' },
    visualType: 'venn',
    keyFormulas: ['A = {1, 2, 3}  ⇒  n(A) = 3', '∈ means "belongs to",  ∉ means "not in"'],
    formulaSteps: [
      { label: { en: 'Well-defined collection', ne: 'सुपरिभाषित संग्रह' }, math: 'A = {2, 4, 6, 8}' },
      { label: { en: 'Listing / Roster method', ne: 'सूची विधि' }, math: 'B = {a, e, i, o, u}' },
      { label: { en: 'Cardinal number', ne: 'सदस्य संख्या' }, math: 'n(A) = 4,  n(B) = 5' },
      { label: { en: 'Set-builder form', ne: 'नियम विधि' }, math: '{x : x is even, x ≤ 8}' }
    ],
    story: {
      baseState: { mode: 'intro' },
      introTeacher: { en: 'A Set is a well-defined collection of distinct objects, like vowels {a,e,i,o,u}.', ne: 'समूह भनेको निश्चित वस्तुहरूको स्पष्ट संग्रह हो, जस्तै {a,e,i,o,u}।' },
      introStudent: { en: 'Can "my favorite tall trees" be a set?', ne: 'के "मनपर्ने अग्ला रूखहरू" समूह बन्छ?' },
      mistakeStudent: { en: 'Wait, everyone disagrees on what "tall" means!', ne: 'तर "अग्लो" को अर्थ व्यक्तिपिच्छे फरक हुन्छ!' },
      fixTeacher: { en: 'Right! "Tall" is not well-defined, so it is NOT a set. Numbers < 5 IS a set!', ne: 'सही! "अग्लो" अस्पष्ट छ, त्यसैले समूह होइन। 5 भन्दा साना संख्या स्पष्ट समूह हो!' },
      visualExplain: { en: 'In a Venn diagram, elements inside circle A belong to set A.', ne: 'भेन चित्रमा वृत्त A भित्रका सदस्यहरू समूह A का हुन्।' },
      formulaExplain: { en: 'Write elements inside curly braces { } separated by commas.', ne: 'सदस्यहरूलाई { } भित्र अल्पविरामले छुट्याएर लेखिन्छ।' },
      exampleLines: ['V = {a, e, i, o, u}', 'a ∈ V,   b ∉ V', 'n(V) = 5'],
      exampleStudent: { en: 'So n(V) = 5 because there are 5 vowels!', ne: '५ वटा स्वर भएकाले n(V) = 5 हुन्छ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Switch Venn regions to see Set A, Union, Intersection, and Difference.', ne: 'समूह हेर्न तलका बटनहरू थिच्नुहोस्।' },
      initialState: { mode: 'intro' },
      controls: [{
        type: 'buttons', key: 'mode', label: { en: 'View', ne: 'हेर्नुहोस्' },
        options: [
          { value: 'intro', label: 'A & B' },
          { value: 'union', label: 'A ∪ B' },
          { value: 'inter', label: 'A ∩ B' },
          { value: 'diff', label: 'A - B' }
        ]
      }],
      formatReadout: (s) => [`Mode: ${s.mode}`, 'A = {1, 2, 3}', 'B = {3, 4, 5}']
    },
    practice: [
      qNum('s1-p1', 'If A = {2, 4, 6, 8, 10}, what is n(A)?', 'यदि A = {2, 4, 6, 8, 10} भए n(A) कति हुन्छ?', 5, 'Count the distinct elements in A.', 'A भित्रका सदस्य गन्नुहोस्।', 'A has 5 elements: 2, 4, 6, 8, 10.', 'A मा ५ सदस्य छन्।'),
      qMcq('s1-p2', 'Which collection is a well-defined set?', 'कुन संग्रह सुपरिभाषित समूह हो?', [['Good players', 'राम्रा खेलाडी'], ['Days of the week', 'हप्ताका बारहरू'], ['Pretty flowers', 'सुन्दर फूलहरू'], ['Easy subjects', 'सजिला विषय']], 1, 'Everyone agrees on the 7 days of the week.', 'हप्ताका ७ बार सबैका लागि समान छन्।', 'Days of the week are exact and well-defined.', 'हप्ताका बार निश्चित छन्।'),
      qMcq('s1-p3', 'For V = {a, e, i, o, u}, which is true?', 'V = {a, e, i, o, u} को लागि कुन सत्य छ?', [['b ∈ V', 'b ∈ V'], ['e ∈ V', 'e ∈ V'], ['a ∉ V', 'a ∉ V'], ['n(V) = 4', 'n(V) = 4']], 1, 'Check if e is inside V.', 'e समूह V भित्र छ कि जाँच्नुहोस्।', 'e is an element of V, so e ∈ V.', 'e समूह V को सदस्य हो।')
    ],
    quiz: [
      qMcq('s1-q1', 'Which brackets represent a set?', 'समूह लेख्न कुन कोष्ठक प्रयोग गरिन्छ?', [['( )', '( )'], ['[ ]', '[ ]'], ['{ }', '{ }'], ['< >', '< >']], 2, 'Sets use curly braces.', 'मझौला कोष्ठक प्रयोग हुन्छ।', 'Sets are enclosed in curly braces { }.', 'समूहलाई { } भित्र लेखिन्छ।'),
      qNum('s1-q2', 'Find n(P) if P = {1, 3, 5, 7}.', 'P = {1, 3, 5, 7} भए n(P) कति?', 4, 'Count the elements inside P.', 'सदस्य संख्या गन्नुहोस्।', 'P has 4 elements.', 'P मा ४ सदस्य छन्।'),
      qMcq('s1-q3', 'What is the cardinality of an empty set ∅?', 'खाली समूह ∅ को सदस्य संख्या कति हुन्छ?', [['1', '1'], ['0', '0'], ['2', '2'], ['Infinite', 'अनन्त']], 1, 'Empty means no elements.', 'खाली भन्नाले सदस्य नभएको।', 'An empty set has 0 elements.', 'खाली समूहमा 0 सदस्य हुन्छन्।'),
      qMcq('s1-q4', 'Listing form of {x : x ∈ N, x < 4} is:', '{x : x ∈ N, x < 4} को सूची रूप कुन हो?', [['{1, 2, 3, 4}', '{1, 2, 3, 4}'], ['{0, 1, 2, 3}', '{0, 1, 2, 3}'], ['{1, 2, 3}', '{1, 2, 3}'], ['{4, 5}', '{4, 5}']], 2, 'Natural numbers N start at 1 and must be < 4.', 'प्राकृतिक संख्या 1 बाट सुरु हुन्छ र 4 भन्दा सानो हुनुपर्छ।', 'Natural numbers less than 4 are {1, 2, 3}.', '4 भन्दा साना प्राकृतिक संख्या {1, 2, 3} हुन्।'),
      qMcq('s1-q5', 'Which symbol means "does not belong to"?', '"सदस्य होइन" बुझाउने चिह्न कुन हो?', [['∈', '∈'], ['∉', '∉'], ['⊂', '⊂'], ['∪', '∪']], 1, 'Look for ∈ with a slash.', '∈ काटिएको चिह्न हेर्नुहोस्।', '∉ means "does not belong to".', '∉ ले सदस्य होइन भन्ने जनाउँछ।')
    ]
  }),

  // Ch 1.2: Set Operations
  buildTemplatedLesson({
    id: 'sets-operations',
    chapterId: 1,
    title: { en: 'Subset, Union & Intersection', ne: 'उपसमूह, संयोजन र प्रतिच्छेदन' },
    summary: { en: 'Combine sets with Union (∪), find common elements with Intersection (∩), and explore Subsets.', ne: 'संयोजन (∪), प्रतिच्छेदन (∩) र उपसमूह (⊂) सिक्नुहोस्।' },
    visualType: 'venn',
    keyFormulas: ['Union: A ∪ B (all in A or B)', 'Intersection: A ∩ B (common to both)'],
    formulaSteps: [
      { label: { en: 'Given two sets', ne: 'दिइएका दुई समूह' }, math: 'A = {1, 2, 3}, B = {3, 4, 5}' },
      { label: { en: 'Union (combine without repeats)', ne: 'संयोजन (A ∪ B)' }, math: 'A ∪ B = {1, 2, 3, 4, 5}' },
      { label: { en: 'Intersection (shared only)', ne: 'प्रतिच्छेदन (A ∩ B)' }, math: 'A ∩ B = {3}' },
      { label: { en: 'Difference (in A, not in B)', ne: 'अन्तर (A - B)' }, math: 'A - B = {1, 2}' }
    ],
    story: {
      baseState: { mode: 'union' },
      demoState: { mode: 'inter' },
      introTeacher: { en: 'Union A ∪ B puts all elements of A and B together!', ne: 'संयोजन A ∪ B ले A र B का सबै सदस्य एकै ठाउँमा राख्छ!' },
      introStudent: { en: 'Since 3 is in both A and B, do I write 3 twice?', ne: '3 दुवैमा छ, के दुईपटक लेख्ने?' },
      mistakeStudent: { en: 'Maybe {1, 2, 3, 3, 4, 5}?', ne: 'सायद {1, 2, 3, 3, 4, 5} हो?' },
      fixTeacher: { en: 'No! Never repeat elements in a set. Write 3 once: {1, 2, 3, 4, 5}.', ne: 'होइन! समूहमा एउटै सदस्य दोहोरिँदैन। 3 एकपटक मात्र लेख्नुहोस्।' },
      visualExplain: { en: 'The overlapping middle of the Venn diagram is Intersection A ∩ B = {3}.', ne: 'भेन चित्रको खप्टिएको बीचको भाग प्रतिच्छेदन A ∩ B = {3} हो।' },
      formulaExplain: { en: '∪ means Union (all), ∩ means Intersection (common).', ne: '∪ भन्नाले सबै र ∩ भन्नाले साझा सदस्य।' },
      exampleLines: ['A={1,2,3}, B={3,4,5}', 'A ∪ B = {1,2,3,4,5}', 'A ∩ B = {3}'],
      exampleStudent: { en: 'Common element 3 is in A ∩ B!', ne: 'साझा सदस्य 3 नै A ∩ B हो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Click Union, Intersection, or Difference to highlight Venn regions.', ne: 'भेन चित्रमा क्षेत्र हेर्न बटन थिच्नुहोस्।' },
      initialState: { mode: 'union' },
      controls: [{
        type: 'buttons', key: 'mode', label: { en: 'Operation', ne: 'क्रिया' },
        options: [
          { value: 'union', label: 'A ∪ B' },
          { value: 'inter', label: 'A ∩ B' },
          { value: 'diff', label: 'A - B' }
        ]
      }],
      formatReadout: (s) => [s.mode === 'union' ? 'A ∪ B = {1,2,3,4,5}' : s.mode === 'inter' ? 'A ∩ B = {3}' : 'A - B = {1,2}']
    },
    practice: [
      qMcq('s2-p1', 'If A = {1, 2} and B = {2, 3}, find A ∪ B.', 'A = {1, 2} र B = {2, 3} भए A ∪ B के हुन्छ?', [['{2}', '{2}'], ['{1, 2, 3}', '{1, 2, 3}'], ['{1, 3}', '{1, 3}'], ['{1, 2, 2, 3}', '{1, 2, 2, 3}']], 1, 'Combine without repeating 2.', '2 नदोहोर्‍याई सबै जोड्नुहोस्।', 'A ∪ B = {1, 2, 3}.', 'A ∪ B = {1, 2, 3} हुन्छ।'),
      qMcq('s2-p2', 'If A = {1, 2, 3} and B = {2, 3, 4}, find A ∩ B.', 'A = {1, 2, 3} र B = {2, 3, 4} भए A ∩ B के हुन्छ?', [['{1, 4}', '{1, 4}'], ['{2, 3}', '{2, 3}'], ['{1, 2, 3, 4}', '{1, 2, 3, 4}'], ['{1}', '{1}']], 1, 'Pick elements present in BOTH sets.', 'दुवै समूहमा भएका साझा सदस्य छान्नुहोस्।', 'Both contain 2 and 3, so A ∩ B = {2, 3}.', 'दुवैमा 2 र 3 साझा छन्।'),
      qNum('s2-p3', 'How many elements are in A - B if A = {1, 2, 3, 4} and B = {3, 4, 5}?', 'A = {1, 2, 3, 4} र B = {3, 4, 5} भए A - B मा कति सदस्य हुन्छन्?', 2, 'Remove elements of B from A.', 'A बाट B का सदस्य हटाउनुहोस्।', 'A - B = {1, 2}, which has 2 elements.', 'A - B = {1, 2} मा २ सदस्य छन्।')
    ],
    quiz: [
      qMcq('s2-q1', 'Which symbol stands for Intersection?', 'प्रतिच्छेदन (Intersection) जनाउने चिह्न कुन हो?', [['∪', '∪'], ['∩', '∩'], ['∈', '∈'], ['∅', '∅']], 1, 'It looks like an upside-down U.', 'उल्टो U जस्तो चिह्न।', '∩ represents intersection.', '∩ ले प्रतिच्छेदन जनाउँछ।'),
      qMcq('s2-q2', 'If X = {a, b} and Y = {c, d}, what is X ∩ Y?', 'X = {a, b} र Y = {c, d} भए X ∩ Y के हुन्छ?', [['{a, b, c, d}', '{a, b, c, d}'], ['∅', '∅'], ['{a}', '{a}'], ['{c}', '{c}']], 1, 'Are there any common elements?', 'के कुनै साझा सदस्य छ?', 'No common elements, so X ∩ Y = ∅.', 'कुनै साझा सदस्य नभएकाले ∅ हुन्छ।'),
      qMcq('s2-q3', 'If P = {1, 2} and Q = {1, 2, 3, 4}, then P is a ___ of Q.', 'P = {1, 2} र Q = {1, 2, 3, 4} भए P लाई Q को के भनिन्छ?', [['Subset (P ⊂ Q)', 'उपसमूह (P ⊂ Q)'], ['Union', 'संयोजन'], ['Empty set', 'खाली समूह'], ['Disjoint set', 'असंयुक्त समूह']], 0, 'Every element of P is inside Q.', 'P का सबै सदस्य Q भित्र छन्।', 'P ⊂ Q because all elements of P belong to Q.', 'P का सबै सदस्य Q मा भएकाले P ⊂ Q हो।'),
      qNum('s2-q4', 'If A = {5, 6, 7} and B = {7, 8}, find n(A ∪ B).', 'A = {5, 6, 7} र B = {7, 8} भए n(A ∪ B) कति हुन्छ?', 4, 'List A ∪ B first without repeats.', 'पहिले A ∪ B निकाल्नुहोस्।', 'A ∪ B = {5, 6, 7, 8}, so n = 4.', 'A ∪ B = {5, 6, 7, 8} भएकाले 4 हुन्छ।'),
      qMcq('s2-q5', 'For A = {1, 2, 3} and B = {2, 3, 4}, find B - A.', 'A = {1, 2, 3} र B = {2, 3, 4} भए B - A कति हुन्छ?', [['{1}', '{1}'], ['{4}', '{4}'], ['{2, 3}', '{2, 3}'], ['{1, 4}', '{1, 4}']], 1, 'Keep elements in B that are NOT in A.', 'B मा भएका तर A मा नभएका सदस्य छान्नुहोस्।', 'Removing {2, 3} from B leaves {4}.', 'B बाट {2, 3} हटाउँदा {4} बाँकी रहन्छ।')
    ]
  }),

  // Ch 2.1: Integers & Number Line
  buildTemplatedLesson({
    id: 'integers-numberline',
    chapterId: 2,
    title: { en: 'Integers & Number Line', ne: 'पूर्णांक र संख्या रेखा' },
    summary: { en: 'Understand positive, negative integers and zero on a number line.', ne: 'धनात्मक, ऋणात्मक पूर्णांक र शून्य संख्या रेखामा सिक्नुहोस्।' },
    visualType: 'numberline',
    keyFormulas: ['Integers Z = {..., -2, -1, 0, 1, 2, ...}', 'Moving right = greater, Moving left = smaller'],
    formulaSteps: [
      { label: { en: 'Zero separates + and -', ne: 'शून्य बीचमा हुन्छ' }, math: '..., -3, -2, -1, 0, +1, +2, +3, ...' },
      { label: { en: 'Comparing negative numbers', ne: 'ऋणात्मक तुलना' }, math: '-2 > -5  (right is greater)' },
      { label: { en: 'Opposite / Additive inverse', ne: 'विपरीत संख्या' }, math: 'Opposite of +4 is -4' },
      { label: { en: 'Absolute value', ne: 'निरपेक्ष मान' }, math: '|-5| = 5' }
    ],
    story: {
      baseState: { start: 0, jump: -3 },
      demoState: { start: -5, jump: 3 },
      introTeacher: { en: 'Temperatures below 0°C use negative integers like -3°C!', ne: '0°C भन्दा कम तापक्रम देखाउन -3°C जस्ता ऋणात्मक पूर्णांक चाहिन्छ!' },
      introStudent: { en: 'Which is warmer: -2°C or -5°C?', ne: '-2°C र -5°C मध्ये कुन बढी न्यानो हो?' },
      mistakeStudent: { en: '5 is bigger than 2, so is -5 bigger than -2?', ne: '5 ठूलो भएकाले के -5 पनि -2 भन्दा ठूलो हो?' },
      fixTeacher: { en: 'On the number line, -2 is to the RIGHT of -5, so -2 > -5!', ne: 'संख्या रेखामा -2 चाहिँ -5 को दायाँतिर पर्छ, त्यसैले -2 > -5 हुन्छ!' },
      visualExplain: { en: 'Every step right increases value; every step left decreases value.', ne: 'दायाँ जाँदा मान बढ्छ र बायाँ जाँदा घट्छ।' },
      formulaExplain: { en: 'Absolute value |a| is the distance from 0, always ≥ 0.', ne: 'निरपेक्ष मान |a| भनेको 0 देखिको दूरी हो।' },
      exampleLines: ['Compare -5 and -2:', '-2 is right of -5', 'So -2 > -5', '|-5| = 5'],
      exampleStudent: { en: 'Got it! -2°C is warmer than -5°C!', ne: 'बुझेँ! -2°C चाहिँ -5°C भन्दा न्यानो रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust Start and Jump sliders to walk along the number line.', ne: 'संख्या रेखामा हिँड्न सुरु र छलाङ स्लाइडर चलाउनुहोस्।' },
      initialState: { start: -2, jump: 5 },
      controls: [
        { type: 'range', key: 'start', label: { en: 'Start', ne: 'सुरु' }, min: -5, max: 5, step: 1 },
        { type: 'range', key: 'jump', label: { en: 'Jump', ne: 'छलाङ' }, min: -5, max: 5, step: 1 }
      ],
      formatReadout: (s) => [`Start: ${s.start}`, `Jump: ${s.jump}`, `End: ${s.start + s.jump}`]
    },
    practice: [
      qMcq('z1-p1', 'Which integer is greater: -3 or -7?', '-3 र -7 मध्ये कुन पूर्णांक ठूलो हो?', [['-7', '-7'], ['-3', '-3'], ['Equal', 'बराबर'], ['Cannot tell', 'भन्न सकिँदैन']], 1, 'Check which is further right on the number line.', 'संख्या रेखामा दायाँतिर कुन छ हेर्नुहोस्।', '-3 is to the right of -7, so -3 > -7.', '-3 संख्या -7 को दायाँतिर पर्छ।'),
      qNum('z1-p2', 'What is the absolute value |-8|?', '|-8| को निरपेक्ष मान कति हुन्छ?', 8, 'Distance from 0 is always positive.', '0 देखिको दूरी सधैँ धनात्मक हुन्छ।', '|-8| = 8 because -8 is 8 units from 0.', '-8 र 0 बीच 8 एकाइ दूरी छ।'),
      qNum('z1-p3', 'What is the additive inverse (opposite) of +6?', '+6 को विपरीत पूर्णांक कति हुन्छ?', -6, 'Change the sign.', 'चिह्न उल्टाउनुहोस्।', 'Opposite of +6 is -6.', '+6 को विपरीत -6 हो।')
    ],
    quiz: [
      qMcq('z1-q1', 'Arrange in ascending order: -4, 2, -1, 0', 'बढ्दो क्रममा मिलाउनुहोस्: -4, 2, -1, 0', [['-1, -4, 0, 2', '-1, -4, 0, 2'], ['-4, -1, 0, 2', '-4, -1, 0, 2'], ['2, 0, -1, -4', '2, 0, -1, -4'], ['0, -1, -4, 2', '0, -1, -4, 2']], 1, 'Smallest is furthest left.', 'सबैभन्दा सानो सबैभन्दा बायाँ हुन्छ।', '-4 < -1 < 0 < 2.', '-4 < -1 < 0 < 2 सही क्रम हो।'),
      qNum('z1-q2', 'Calculate |-12| - |4|.', '|-12| - |4| कति हुन्छ?', 8, 'Evaluate each absolute value first.', 'पहिले दुवैको निरपेक्ष मान निकाल्नुहोस्।', '12 - 4 = 8.', '12 - 4 = 8 हुन्छ।'),
      qMcq('z1-q3', 'Which integer is neither positive nor negative?', 'कुन पूर्णांक न धनात्मक हो न ऋणात्मक?', [['1', '1'], ['-1', '-1'], ['0', '0'], ['10', '10']], 2, 'It sits right at the center.', 'यो ठ्याक्कै बीचमा हुन्छ।', '0 is neither positive nor negative.', '0 न धनात्मक हो न ऋणात्मक।'),
      qNum('z1-q4', 'If you start at -2 and move 6 steps right, where do you land?', '-2 बाट ६ पाइला दायाँ जाँदा कहाँ पुगिन्छ?', 4, 'Add +6 to -2.', '-2 मा +6 जोड्नुहोस्।', '-2 + 6 = 4.', '-2 + 6 = 4 हुन्छ।'),
      qMcq('z1-q5', 'Which number represents 15 m below sea level?', 'समुद्र सतहभन्दा 15 m तललाई केले जनाउँछ?', [['+15', '+15'], ['-15', '-15'], ['0', '0'], ['150', '150']], 1, 'Below sea level is negative.', 'तलको दूरी ऋणात्मक हुन्छ।', '-15 represents 15 m below sea level.', '-15 ले 15 m तल जनाउँछ।')
    ]
  }),

  // Ch 2.2: Integer Operations
  buildTemplatedLesson({
    id: 'integers-operations',
    chapterId: 2,
    title: { en: 'Integer Addition & Subtraction', ne: 'पूर्णांकको जोड र घटाउ' },
    summary: { en: 'Add and subtract positive and negative integers using jumps on a number line.', ne: 'संख्या रेखा प्रयोग गरी पूर्णांकको जोड र घटाउ सिक्नुहोस्।' },
    visualType: 'numberline',
    keyFormulas: ['(+a) + (-b) = a - b', 'a - (-b) = a + b'],
    formulaSteps: [
      { label: { en: 'Adding positive moves right', ne: 'धनात्मक जोड्दा दायाँ' }, math: '-3 + 5 = +2' },
      { label: { en: 'Adding negative moves left', ne: 'ऋणात्मक जोड्दा बायाँ' }, math: '2 + (-6) = -4' },
      { label: { en: 'Subtracting a negative', ne: 'ऋणात्मक घटाउँदा जोड' }, math: '3 - (-4) = 3 + 4 = 7' },
      { label: { en: 'Multiplication sign rule', ne: 'गुणन चिह्न नियम' }, math: '(-) × (-) = (+),  (+) × (-) = (-)' }
    ],
    story: {
      baseState: { start: 3, jump: -5 },
      demoState: { start: -2, jump: 6 },
      introTeacher: { en: 'Adding a negative number moves LEFT; subtracting a negative moves RIGHT!', ne: 'ऋणात्मक जोड्दा बायाँ र ऋणात्मक घटाउँदा दायाँ गइन्छ!' },
      introStudent: { en: 'Wait, how can 3 - (-2) become 5?', ne: '3 - (-2) कसरी 5 बन्छ?' },
      mistakeStudent: { en: 'Is 3 - (-2) equal to 1?', ne: 'के 3 - (-2) बराबर 1 हो?' },
      fixTeacher: { en: 'Two minus signs in a row (- -) turn into (+): 3 - (-2) = 3 + 2 = 5!', ne: 'दुईवटा घटाउ चिह्न सँगै (- -) आए जोड (+) बन्छ: 3 + 2 = 5!' },
      visualExplain: { en: 'Watch the green jump arc on the number line.', ne: 'संख्या रेखामा हरियो छलाङ हेर्नुहोस्।' },
      formulaExplain: { en: 'Same signs add; opposite signs subtract and keep the larger magnitude sign.', ne: 'समान चिह्न जोडिन्छन्; फरक चिह्न घट्छन् र ठूलो संख्याको चिह्न रहन्छ।' },
      exampleLines: ['(-4) + 7 = +3', '3 - (-2) = 3 + 2 = 5', '(-3) × (-2) = +6'],
      exampleStudent: { en: 'So (-4) + 7 = 3!', ne: 'त्यसो भए (-4) + 7 = 3 हुँदो रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Pick a start number and an integer jump (+ or -) to compute a + b.', ne: 'a र b मिलाएर पूर्णांक जोड जाँच्नुहोस्।' },
      initialState: { start: -3, jump: 7 },
      controls: [
        { type: 'range', key: 'start', label: { en: 'a', ne: 'a' }, min: -6, max: 6, step: 1 },
        { type: 'range', key: 'jump', label: { en: 'b', ne: 'b' }, min: -6, max: 6, step: 1 }
      ],
      formatReadout: (s) => [`${s.start} + (${s.jump}) = ${s.start + s.jump}`, `Rule: jump ${s.jump >= 0 ? 'right' : 'left'}`]
    },
    practice: [
      qNum('z2-p1', 'Evaluate: (-5) + 9', 'मान निकाल्नुहोस्: (-5) + 9', 4, 'Start at -5 and move 9 right.', '-5 बाट ९ दायाँ जानुहोस्।', '-5 + 9 = 4.', '-5 + 9 = 4 हुन्छ।'),
      qNum('z2-p2', 'Evaluate: 4 - (-3)', 'मान निकाल्नुहोस्: 4 - (-3)', 7, 'Subtracting -3 is adding +3.', '-3 घटाउनु भनेको +3 जोड्नु हो।', '4 - (-3) = 4 + 3 = 7.', '4 + 3 = 7 हुन्छ।'),
      qNum('z2-p3', 'Evaluate: (-4) × (-3)', 'मान निकाल्नुहोस्: (-4) × (-3)', 12, 'Negative × Negative = Positive.', '(-) × (-) = (+) हुन्छ।', '(-4) × (-3) = +12.', '(-4) × (-3) = 12 हुन्छ।')
    ],
    quiz: [
      qNum('z2-q1', 'Compute: (-7) + (-3)', 'मान निकाल्नुहोस्: (-7) + (-3)', -10, 'Both negative: add and keep minus sign.', 'दुवै ऋणात्मक छन्, जोडेर - राख्नुहोस्।', '-7 + (-3) = -10.', '-7 + (-3) = -10 हुन्छ।'),
      qNum('z2-q2', 'Compute: 5 - 11', 'मान निकाल्नुहोस्: 5 - 11', -6, 'Move 11 left from 5.', '5 बाट ११ बायाँ जानुहोस्।', '5 - 11 = -6.', '5 - 11 = -6 हुन्छ।'),
      qNum('z2-q3', 'Compute: (-2) - (-8)', 'मान निकाल्नुहोस्: (-2) - (-8)', 6, 'Turn -(-8) into +8.', '-(-8) लाई +8 बनाउनुहोस्।', '-2 + 8 = 6.', '-2 + 8 = 6 हुन्छ।'),
      qNum('z2-q4', 'Compute: (-6) × 3', 'मान निकाल्नुहोस्: (-6) × 3', -18, 'Negative × Positive = Negative.', '(-) × (+) = (-) हुन्छ।', '(-6) × 3 = -18.', '(-6) × 3 = -18 हुन्छ।'),
      qNum('z2-q5', 'Compute: (-24) ÷ (-4)', 'मान निकाल्नुहोस्: (-24) ÷ (-4)', 6, 'Negative ÷ Negative = Positive.', '(-) ÷ (-) = (+) हुन्छ।', '(-24) ÷ (-4) = +6.', '(-24) ÷ (-4) = 6 हुन्छ।')
    ]
  }),

  // Ch 3.1: Fractions
  buildTemplatedLesson({
    id: 'fractions-operations',
    chapterId: 3,
    title: { en: 'Fractions & Operations', ne: 'भिन्न र क्रियाहरू' },
    summary: { en: 'Visualize equivalent fractions and add or multiply fractions accurately.', ne: 'समतुल्य भिन्न र भिन्नको जोड-गुणन सिक्नुहोस्।' },
    visualType: 'fractions',
    keyFormulas: ['a/b = (a×k)/(b×k)', 'a/c + b/c = (a+b)/c'],
    formulaSteps: [
      { label: { en: 'Numerator / Denominator', ne: 'अंश र हर' }, math: '3/4  (3 shaded of 4 parts)' },
      { label: { en: 'Equivalent fraction', ne: 'समतुल्य भिन्न' }, math: '3/4 = 6/8' },
      { label: { en: 'Add with common denominator', ne: 'समान हरमा जोड' }, math: '1/4 + 2/4 = 3/4' },
      { label: { en: 'Multiply fractions', ne: 'भिन्न गुणन' }, math: '(2/3) × (3/5) = 6/15 = 2/5' }
    ],
    story: {
      baseState: { num: 3, den: 4 },
      demoState: { num: 2, den: 3 },
      introTeacher: { en: 'A fraction 3/4 means 3 equal parts out of 4!', ne: 'भिन्न 3/4 भन्नाले ४ बराबर भागमध्ये ३ भाग हो!' },
      introStudent: { en: 'To add 1/2 + 1/3, can I add top and bottom to get 2/5?', ne: '1/2 + 1/3 जोड्दा के माथि-तल जोडेर 2/5 हुन्छ?' },
      mistakeStudent: { en: '1+1=2 and 2+3=5 ⇒ 2/5?', ne: '1+1=2 अनि 2+3=5 ⇒ 2/5?' },
      fixTeacher: { en: 'Careful! Make denominators equal first: 1/2 = 3/6 and 1/3 = 2/6, so sum = 5/6!', ne: 'सावधान! पहिले हर समान बनाउनुहोस्: 3/6 + 2/6 = 5/6!' },
      visualExplain: { en: 'Notice 3/4 and 6/8 cover the exact same length on the fraction bar!', ne: 'भिन्न पट्टीमा 3/4 र 6/8 ले बराबर भाग ढाक्छन्!' },
      formulaExplain: { en: 'For multiplication, multiply numerators together and denominators together.', ne: 'गुणनमा अंश×अंश र हर×हर गरिन्छ।' },
      exampleLines: ['1/2 + 1/3', '= 3/6 + 2/6', '= 5/6'],
      exampleStudent: { en: 'Same denominator 6 makes adding super easy!', ne: 'हर 6 समान भएपछि जोड्न सजिलो भयो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change Numerator and Denominator to see equivalent fraction bars.', ne: 'अंश र हर फेरेर समतुल्य भिन्न हेर्नुहोस्।' },
      initialState: { num: 3, den: 4 },
      controls: [
        { type: 'range', key: 'num', label: { en: 'Numerator', ne: 'अंश' }, min: 1, max: 8, step: 1 },
        { type: 'range', key: 'den', label: { en: 'Denominator', ne: 'हर' }, min: 2, max: 8, step: 1 }
      ],
      formatReadout: (s) => {
        const n = Math.min(s.num, s.den);
        return [`Fraction: ${n}/${s.den}`, `Equivalent: ${n * 2}/${s.den * 2}`];
      }
    },
    practice: [
      qMcq('f1-p1', 'What is 1/4 + 2/4?', '1/4 + 2/4 कति हुन्छ?', [['3/8', '3/8'], ['3/4', '3/4'], ['2/16', '2/16'], ['1/2', '1/2']], 1, 'Denominators are already equal (4).', 'हर पहिले नै समान 4 छ।', '1/4 + 2/4 = (1+2)/4 = 3/4.', '1/4 + 2/4 = 3/4 हुन्छ।'),
      qMcq('f1-p2', 'Which fraction is equivalent to 2/3?', '2/3 को समतुल्य भिन्न कुन हो?', [['4/5', '4/5'], ['4/6', '4/6'], ['3/2', '3/2'], ['2/6', '2/6']], 1, 'Multiply top and bottom by 2.', 'अंश र हर दुवैलाई 2 ले गुणन गर्नुहोस्।', '(2×2)/(3×2) = 4/6.', '(2×2)/(3×2) = 4/6 हुन्छ।'),
      qMcq('f1-p3', 'Simplify: (2/5) × (5/6)', 'सरल गर्नुहोस्: (2/5) × (5/6)', [['1/3', '1/3'], ['7/11', '7/11'], ['10/11', '10/11'], ['2/6', '2/6']], 0, 'Multiply numerators and denominators, then simplify.', 'गुणन गरेर सरल रूप बनाउनुहोस्।', '10/30 simplifies to 1/3.', '10/30 को सरल रूप 1/3 हो।')
    ],
    quiz: [
      qMcq('f1-q1', 'Add: 1/2 + 1/4', 'जोड्नुहोस्: 1/2 + 1/4', [['2/6', '2/6'], ['3/4', '3/4'], ['1/6', '1/6'], ['2/4', '2/4']], 1, 'Convert 1/2 to 2/4.', '1/2 लाई 2/4 बनाउनुहोस्।', '2/4 + 1/4 = 3/4.', '2/4 + 1/4 = 3/4 हुन्छ।'),
      qMcq('f1-q2', 'Subtract: 5/6 - 1/3', 'घटाउनुहोस्: 5/6 - 1/3', [['4/3', '4/3'], ['1/2', '1/2'], ['4/6', '4/6'], ['1/6', '1/6']], 1, 'Write 1/3 as 2/6.', '1/3 लाई 2/6 लेख्नुहोस्।', '5/6 - 2/6 = 3/6 = 1/2.', '5/6 - 2/6 = 3/6 = 1/2 हुन्छ।'),
      qMcq('f1-q3', 'Multiply: 3/4 × 8', 'गुणन गर्नुहोस्: 3/4 × 8', [['24/32', '24/32'], ['6', '6'], ['11/4', '11/4'], ['4', '4']], 1, '3 × 8 ÷ 4.', '3 × 8 लाई 4 ले भाग गर्नुहोस्।', '24 ÷ 4 = 6.', '24 ÷ 4 = 6 हुन्छ।'),
      qMcq('f1-q4', 'Divide: (3/5) ÷ (3/10)', 'भाग गर्नुहोस्: (3/5) ÷ (3/10)', [['2', '2'], ['9/50', '9/50'], ['1/2', '1/2'], ['5', '5']], 0, 'Multiply by the reciprocal 10/3.', 'उल्टो 10/3 ले गुणन गर्नुहोस्।', '(3/5) × (10/3) = 30/15 = 2.', '30/15 = 2 हुन्छ।'),
      qMcq('f1-q5', 'Simplest form of 12/18 is:', '12/18 को सरल रूप कुन हो?', [['6/9', '6/9'], ['2/3', '2/3'], ['3/4', '3/4'], ['4/6', '4/6']], 1, 'Divide both by HCF 6.', 'दुवैलाई 6 ले भाग गर्नुहोस्।', '12÷6 = 2, 18÷6 = 3 ⇒ 2/3.', '12/18 = 2/3 हुन्छ।')
    ]
  }),

  // Ch 3.2: Decimals
  buildTemplatedLesson({
    id: 'decimals-conversion',
    chapterId: 3,
    title: { en: 'Decimals & Conversions', ne: 'दशमलव र रूपान्तरण' },
    summary: { en: 'Convert fractions to decimals, decimals to fractions, and compare decimal place values.', ne: 'भिन्नलाई दशमलव र दशमलवलाई भिन्नमा रूपान्तरण गर्नुहोस्।' },
    visualType: 'fractions',
    keyFormulas: ['0.5 = 5/10 = 1/2', '0.25 = 25/100 = 1/4'],
    formulaSteps: [
      { label: { en: 'Tenths place', ne: 'दशांश स्थान' }, math: '0.1 = 1/10' },
      { label: { en: 'Hundredths place', ne: 'शतांश स्थान' }, math: '0.25 = 25/100 = 1/4' },
      { label: { en: 'Fraction to Decimal', ne: 'भिन्नबाट दशमलव' }, math: '3/4 = 3 ÷ 4 = 0.75' },
      { label: { en: 'Align decimal points to add', ne: 'दशमलव बिन्दु मिलाएर जोड' }, math: '1.25 + 0.50 = 1.75' }
    ],
    story: {
      baseState: { num: 1, den: 4 },
      demoState: { num: 3, den: 4 },
      introTeacher: { en: 'Decimals are fractions whose denominators are 10, 100, or 1000!', ne: 'दशमलव भनेका हर 10, 100 वा 1000 भएका भिन्न हुन्!' },
      introStudent: { en: 'Which is larger: 0.5 or 0.25?', ne: '0.5 र 0.25 मध्ये कुन ठूलो हो?' },
      mistakeStudent: { en: '25 is bigger than 5, so is 0.25 bigger than 0.5?', ne: '25 ठूलो भएकाले के 0.25 ठूलो हो?' },
      fixTeacher: { en: 'Look at tenths first: 0.5 = 0.50 (50 hundredths) > 0.25 (25 hundredths)!', ne: 'पहिले दशांश हेर्नुहोस्: 0.5 = 0.50 > 0.25 हुन्छ!' },
      visualExplain: { en: '3/4 of a bar equals 0.75 of the whole!', ne: 'पट्टीको 3/4 भाग पूराको 0.75 बराबर हुन्छ!' },
      formulaExplain: { en: 'Count decimal digits to choose 10, 100, or 1000 in the denominator.', ne: 'दशमलवपछिका अंक गनेर 10, 100 वा 1000 राखिन्छ।' },
      exampleLines: ['0.75 = 75/100 = 3/4', '3/5 = 6/10 = 0.6', '1.4 + 0.35 = 1.75'],
      exampleStudent: { en: 'Adding a zero makes 0.50 easy to compare with 0.25!', ne: 'पछाडि शून्य थप्दा 0.50 र 0.25 तुलना गर्न सजिलो भयो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust numerator & denominator to read the live decimal value.', ne: 'दशमलव मान हेर्न अंश र हर सार्नुहोस्।' },
      initialState: { num: 3, den: 5 },
      controls: [
        { type: 'range', key: 'num', label: { en: 'Numerator', ne: 'अंश' }, min: 1, max: 10, step: 1 },
        { type: 'range', key: 'den', label: { en: 'Denominator', ne: 'हर' }, min: 2, max: 10, step: 1 }
      ],
      formatReadout: (s) => {
        const n = Math.min(s.num, s.den);
        return [`Fraction: ${n}/${s.den}`, `Decimal: ${(n / s.den).toFixed(2)}`];
      }
    },
    practice: [
      qNum('d1-p1', 'Convert 3/4 to a decimal.', '3/4 लाई दशमलवमा लेख्नुहोस्।', 0.75, 'Divide 3 by 4.', '3 लाई 4 ले भाग गर्नुहोस्।', '3 ÷ 4 = 0.75.', '3 ÷ 4 = 0.75 हुन्छ।'),
      qMcq('d1-p2', 'Which is greater: 0.6 or 0.45?', '0.6 र 0.45 मध्ये कुन ठूलो हो?', [['0.45', '0.45'], ['0.6', '0.6'], ['Equal', 'बराबर'], ['0.06', '0.06']], 1, 'Write 0.6 as 0.60.', '0.6 लाई 0.60 मान्नुहोस्।', '0.60 > 0.45.', '0.60 > 0.45 हुन्छ।'),
      qNum('d1-p3', 'Calculate: 2.5 + 1.25', 'जोड्नुहोस्: 2.5 + 1.25', 3.75, 'Line up the decimal points: 2.50 + 1.25.', 'दशमलव मिलाएर 2.50 + 1.25 जोड्नुहोस्।', '2.50 + 1.25 = 3.75.', '2.50 + 1.25 = 3.75 हुन्छ।')
    ],
    quiz: [
      qNum('d1-q1', 'Write 1/2 as a decimal.', '1/2 लाई दशमलवमा लेख्नुहोस्।', 0.5, '1 ÷ 2 = ?', '1 ÷ 2 = ?', '1/2 = 5/10 = 0.5.', '1/2 = 0.5 हुन्छ।'),
      qMcq('d1-q2', 'Convert 0.25 into simplest fraction.', '0.25 को सरल भिन्न रूप कुन हो?', [['25/10', '25/10'], ['1/4', '1/4'], ['1/5', '1/5'], ['2/5', '2/5']], 1, '25/100 simplified.', '25/100 लाई सरल गर्नुहोस्।', '25/100 = 1/4.', '25/100 = 1/4 हुन्छ।'),
      qNum('d1-q3', 'Multiply: 0.4 × 5', 'गुणन गर्नुहोस्: 0.4 × 5', 2, '4 × 5 = 20, one decimal place.', '4 × 5 = 20, १ दशमलव स्थान।', '0.4 × 5 = 2.0 = 2.', '0.4 × 5 = 2 हुन्छ।'),
      qNum('d1-q4', 'Subtract: 5.0 - 1.75', 'घटाउनुहोस्: 5.0 - 1.75', 3.25, 'Write 5.00 - 1.75.', '5.00 बाट 1.75 घटाउनुहोस्।', '5.00 - 1.75 = 3.25.', '5.00 - 1.75 = 3.25 हुन्छ।'),
      qNum('d1-q5', 'Convert 2/5 to a decimal.', '2/5 लाई दशमलवमा बदल्नुहोस्।', 0.4, 'Multiply top and bottom by 2 to get tenths.', 'दुवैलाई 2 ले गुणन गरी 4/10 बनाउनुहोस्।', '2/5 = 4/10 = 0.4.', '2/5 = 0.4 हुन्छ।')
    ]
  }),

  // Ch 4.1: Ratio
  buildTemplatedLesson({
    id: 'ratio-basics',
    chapterId: 4,
    title: { en: 'Ratio & Simplification', ne: 'अनुपात र सरलीकरण' },
    summary: { en: 'Compare two quantities of the same unit using a:b and simplify ratios.', ne: 'समान एकाइ भएका दुई राशिको तुलना अनुपात (a:b) मा गर्न सिक्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['Ratio a : b = a / b', 'Divide both terms by HCF to simplify'],
    formulaSteps: [
      { label: { en: 'Same units required', ne: 'समान एकाइ अनिवार्य' }, math: '1 m : 50 cm = 100 cm : 50 cm' },
      { label: { en: 'Write as a:b', ne: 'a:b रूपमा लेख्ने' }, math: '12 : 8' },
      { label: { en: 'Divide by HCF (4)', ne: 'म.स. (4) ले भाग' }, math: '12÷4 : 8÷4 = 3 : 2' },
      { label: { en: 'Order matters!', ne: 'क्रम महत्वपूर्ण छ!' }, math: '3 : 2 ≠ 2 : 3' }
    ],
    story: {
      baseState: { a: 3, b: 2, unitVal: 5, labelA: 'Red Paint (3)', labelB: 'White Paint (2)' },
      introTeacher: { en: 'Mixing 3 cups red and 2 cups white paint gives a 3 : 2 ratio!', ne: '३ कप रातो र २ कप सेतो रङ मिसाउँदा अनुपात 3 : 2 बन्छ!' },
      introStudent: { en: 'What is the ratio of 1 m to 50 cm? Is it 1 : 50?', ne: '1 m र 50 cm को अनुपात के 1 : 50 हो?' },
      mistakeStudent: { en: 'I kept 1 and 50 directly: 1 : 50!', ne: 'मैले सिधै 1 : 50 लेखेँ!' },
      fixTeacher: { en: 'First convert to the SAME unit! 1 m = 100 cm, so 100 : 50 = 2 : 1!', ne: 'पहिले समान एकाइ बनाउनुहोस्! 1 m = 100 cm, त्यसैले 100 : 50 = 2 : 1!' },
      visualExplain: { en: 'Each equal block in the bar model holds the same unit value.', ne: 'प्रत्येक कोठामा बराबर मान हुन्छ।' },
      formulaExplain: { en: 'Simplify ratios just like fractions by dividing both parts by their HCF.', ne: 'अंश र हर जस्तै दुवै भागलाई म.स. ले भाग गरेर सरल बनाइन्छ।' },
      exampleLines: ['12 boys, 8 girls', 'Ratio = 12 : 8', 'Divide by 4 ⇒ 3 : 2'],
      exampleStudent: { en: '3 boys for every 2 girls!', ne: 'हरेक ३ केटामा २ केटी!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust Part A, Part B, and Block Value to scale the ratio.', ne: 'अनुपात र मान बदल्न स्लाइडर चलाउनुहोस्।' },
      initialState: { a: 3, b: 2, unitVal: 10 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'A parts', ne: 'भाग A' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'b', label: { en: 'B parts', ne: 'भाग B' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: 'Per block', ne: 'प्रति कोठा' }, min: 2, max: 20, step: 2 }
      ],
      formatReadout: (s) => [`Ratio = ${s.a} : ${s.b}`, `Values = ${s.a * s.unitVal} : ${s.b * s.unitVal}`]
    },
    practice: [
      qMcq('r1-p1', 'Simplify the ratio 15 : 20.', 'अनुपात 15 : 20 लाई सरल बनाउनुहोस्।', [['3 : 4', '3 : 4'], ['5 : 4', '5 : 4'], ['3 : 5', '3 : 5'], ['1 : 2', '1 : 2']], 0, 'Divide both by 5.', 'दुवैलाई 5 ले भाग गर्नुहोस्।', '15÷5 : 20÷5 = 3 : 4.', '15:20 = 3:4 हुन्छ।'),
      qMcq('r1-p2', 'Find the ratio of 2 km to 500 m.', '2 km र 500 m को अनुपात कति हुन्छ?', [['2 : 500', '2 : 500'], ['4 : 1', '4 : 1'], ['1 : 4', '1 : 4'], ['2 : 5', '2 : 5']], 1, 'Convert 2 km = 2000 m first.', 'पहिले 2 km = 2000 m बनाउनुहोस्।', '2000 : 500 = 4 : 1.', '2000 : 500 = 4 : 1 हुन्छ।'),
      qNum('r1-p3', 'Divide Rs 50 in the ratio 2 : 3. What is the smaller share?', 'रु 50 लाई 2 : 3 मा बाँड्दा सानो भाग कति हुन्छ?', 20, 'Total parts = 2 + 3 = 5. Each part = 50 ÷ 5.', 'जम्मा भाग = 5, १ भाग = 50 ÷ 5 = 10।', '1 part = 10, so smaller share = 2 × 10 = 20.', 'सानो भाग = 2 × 10 = 20 हुन्छ।')
    ],
    quiz: [
      qMcq('r1-q1', 'Simplest form of 18 : 24 is:', '18 : 24 को सरल रूप कुन हो?', [['9 : 12', '9 : 12'], ['3 : 4', '3 : 4'], ['4 : 3', '4 : 3'], ['2 : 3', '2 : 3']], 1, 'Divide both by 6.', 'दुवैलाई 6 ले भाग गर्नुहोस्।', '18÷6 : 24÷6 = 3 : 4.', '18:24 = 3:4 हुन्छ।'),
      qMcq('r1-q2', 'Ratio of 30 minutes to 1 hour is:', '30 मिनेट र 1 घण्टाको अनुपात कति हो?', [['30 : 1', '30 : 1'], ['1 : 2', '1 : 2'], ['2 : 1', '2 : 1'], ['1 : 30', '1 : 30']], 1, '1 hour = 60 minutes.', '1 घण्टा = 60 मिनेट हुन्छ।', '30 : 60 = 1 : 2.', '30 : 60 = 1 : 2 हुन्छ।'),
      qNum('r1-q3', 'If A : B = 3 : 5 and A = 12, find B.', 'यदि A : B = 3 : 5 र A = 12 भए B कति हुन्छ?', 20, '3 parts = 12 ⇒ 1 part = 4.', '३ भाग = 12 ⇒ १ भाग = 4।', 'B = 5 × 4 = 20.', 'B = 5 × 4 = 20 हुन्छ।'),
      qNum('r1-q4', 'In a class of 30 students, 18 are girls. Find the number of boys.', '30 विद्यार्थीमध्ये 18 छात्रा भए छात्र संख्या कति?', 12, 'Subtract 18 from 30.', '30 बाट 18 घटाउनुहोस्।', 'Boys = 30 - 18 = 12.', 'छात्र = 30 - 18 = 12 हुन्छन्।'),
      qMcq('r1-q5', 'Equivalent ratio to 4 : 5 is:', '4 : 5 को समतुल्य अनुपात कुन हो?', [['8 : 10', '8 : 10'], ['5 : 4', '5 : 4'], ['6 : 7', '6 : 7'], ['12 : 10', '12 : 10']], 0, 'Multiply both by 2.', 'दुवैलाई 2 ले गुणन गर्नुहोस्।', '4×2 : 5×2 = 8 : 10.', '8 : 10 समतुल्य अनुपात हो।')
    ]
  }),

  // Ch 4.2: Proportion
  buildTemplatedLesson({
    id: 'proportion-rule',
    chapterId: 4,
    title: { en: 'Proportion (a : b :: c : d)', ne: 'समानुपात (a : b :: c : d)' },
    summary: { en: 'Identify proportions and solve missing terms using product of extremes = product of means.', ne: 'अन्तिम पदको गुणनफल = मध्य पदको गुणनफल नियमले समानुपात हल गर्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['a : b = c : d  ⇒  a × d = b × c', 'Product of Extremes = Product of Means'],
    formulaSteps: [
      { label: { en: 'Equal ratios form proportion', ne: 'बराबर अनुपात नै समानुपात' }, math: '2 : 3 :: 4 : 6' },
      { label: { en: 'Extremes (outer) & Means (inner)', ne: 'बाहिरी र भित्री पद' }, math: 'Extremes: 2, 6  |  Means: 3, 4' },
      { label: { en: 'Cross product check', ne: 'गुणनफल जाँच' }, math: '2 × 6 = 12  and  3 × 4 = 12' },
      { label: { en: 'Find missing term x', ne: 'अज्ञात पद x निकाल्ने' }, math: '2 : 5 :: x : 15 ⇒ 5x = 30 ⇒ x = 6' }
    ],
    story: {
      baseState: { a: 2, b: 3, unitVal: 10, labelA: '2 : 3', labelB: '4 : 6' },
      introTeacher: { en: 'When two ratios are equal, like 2:3 and 4:6, they are in Proportion!', ne: 'जब दुई अनुपात बराबर हुन्छन् (2:3 र 4:6), तब समानुपात बन्छ!' },
      introStudent: { en: 'How do I check quickly if 2, 3, 4, 6 are in proportion?', ne: '2, 3, 4, 6 समानुपातमा छन् कि छैनन् कसरी छिटो जाँच्ने?' },
      mistakeStudent: { en: 'Do I multiply 2×3 and 4×6?', ne: 'के 2×3 र 4×6 गुणन गर्ने?' },
      fixTeacher: { en: 'Multiply OUTER terms (2×6 = 12) and INNER terms (3×4 = 12). They match!', ne: 'बाहिरी (2×6 = 12) र भित्री (3×4 = 12) गुणन गर्नुहोस्। दुवै 12 भए मिल्यो!' },
      visualExplain: { en: 'Both bars scale by the exact same multiplier!', ne: 'दुवै पट्टी एउटै गुणकले बढेका छन्!' },
      formulaExplain: { en: 'Extremes product a×d always equals Means product b×c.', ne: 'समानुपातमा सधैँ a×d = b×c हुन्छ।' },
      exampleLines: ['3 : 4 :: x : 16', '4 × x = 3 × 16 = 48', 'x = 48 ÷ 4 = 12'],
      exampleStudent: { en: 'So x = 12 because 3:4 equals 12:16!', ne: 'त्यसैले x = 12 रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Scale block value to verify equivalent proportional ratios.', ne: 'समानुपातिक अनुपात हेर्न मान बदल्नुहोस्।' },
      initialState: { a: 2, b: 3, unitVal: 6 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'a', ne: 'a' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'b', label: { en: 'b', ne: 'b' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: 'Scale k', ne: 'गुणक k' }, min: 2, max: 12, step: 2 }
      ],
      formatReadout: (s) => [`${s.a}:${s.b} :: ${s.a * s.unitVal}:${s.b * s.unitVal}`, `${s.a * s.b * s.unitVal} = ${s.b * s.a * s.unitVal}`]
    },
    practice: [
      qNum('pr-p1', 'Find x if 2 : 5 :: x : 20.', '2 : 5 :: x : 20 भए x को मान कति?', 8, '5 × x = 2 × 20.', '5 × x = 2 × 20 गर्नुहोस्।', '5x = 40 ⇒ x = 8.', '5x = 40 ⇒ x = 8 हुन्छ।'),
      qMcq('pr-p2', 'Are 3, 6, 4, 8 in proportion?', 'के 3, 6, 4, 8 समानुपातमा छन्?', [['Yes', 'छन्'], ['No', 'छैनन्'], ['Only 3 and 6', '3 र 6 मात्र'], ['Cannot tell', 'थाहा छैन']], 0, 'Compare 3×8 and 6×4.', '3×8 र 6×4 तुलना गर्नुहोस्।', '3×8 = 24 and 6×4 = 24, so Yes.', 'दुवै गुणनफल 24 भएकाले समानुपातमा छन्।'),
      qNum('pr-p3', 'Find x if 4 : x :: 8 : 14.', '4 : x :: 8 : 14 भए x कति?', 7, '8 × x = 4 × 14.', '8 × x = 4 × 14 गर्नुहोस्।', '8x = 56 ⇒ x = 7.', '8x = 56 ⇒ x = 7 हुन्छ।')
    ],
    quiz: [
      qMcq('pr-q1', 'In a : b :: c : d, which terms are the means?', 'a : b :: c : d मा मध्य पद (means) कुन हुन्?', [['a and d', 'a र d'], ['b and c', 'b र c'], ['a and b', 'a र b'], ['c and d', 'c र d']], 1, 'Inner terms are means.', 'भित्री पद मध्य पद हुन्।', 'b and c are the inner (mean) terms.', 'b र c भित्री पद हुन्।'),
      qNum('pr-q2', 'Find x: 3 : 7 :: 6 : x', 'x पत्ता लगाउनुहोस्: 3 : 7 :: 6 : x', 14, '3 × x = 7 × 6.', '3 × x = 7 × 6।', '3x = 42 ⇒ x = 14.', 'x = 14 हुन्छ।'),
      qNum('pr-q3', 'Find x: x : 4 :: 9 : 12', 'x पत्ता लगाउनुहोस्: x : 4 :: 9 : 12', 3, '12x = 36.', '12x = 36।', 'x = 36 ÷ 12 = 3.', 'x = 3 हुन्छ।'),
      qMcq('pr-q4', 'Which set of numbers is NOT in proportion?', 'कुन संख्या समूह समानुपातमा छैन?', [['1, 2, 4, 8', '1, 2, 4, 8'], ['2, 3, 6, 9', '2, 3, 6, 9'], ['2, 4, 5, 12', '2, 4, 5, 12'], ['5, 10, 3, 6', '5, 10, 3, 6']], 2, 'Check a×d = b×c.', 'a×d = b×c जाँच्नुहोस्।', '2×12 = 24 ≠ 4×5 = 20.', '2×12 = 24 ≠ 20 भएकाले होइन।'),
      qNum('pr-q5', 'If 5 pens cost Rs 40, how much do 8 pens cost (at same proportion)?', '5 कलमको मूल्य रु 40 भए 8 कलमको कति पर्छ?', 64, '5 : 40 :: 8 : x.', '5 : 40 :: 8 : x।', '1 pen = 8, so 8 pens = 64.', '१ कलम = 8, ८ कलम = 64।')
    ]
  })
];
