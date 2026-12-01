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

export const CH5_TO_9_LESSONS = [
  // Ch 5.1: Percentage
  buildTemplatedLesson({
    id: 'percentage-basics',
    chapterId: 5,
    title: { en: 'Percentage & Conversions', ne: 'प्रतिशत र रूपान्तरण' },
    summary: { en: 'Understand percent ("out of 100") and convert between fractions, decimals, and percentages.', ne: 'प्रतिशत (सयमा कति) र भिन्न-दशमलव-प्रतिशत रूपान्तरण सिक्नुहोस्।' },
    visualType: 'fractions',
    keyFormulas: ['x% = x / 100', 'Fraction to %: multiply by 100%'],
    formulaSteps: [
      { label: { en: 'Meaning of %', ne: '% को अर्थ' }, math: '25% = 25/100 = 1/4' },
      { label: { en: 'Fraction to %', ne: 'भिन्नबाट प्रतिशत' }, math: '3/4 × 100% = 75%' },
      { label: { en: 'Decimal to %', ne: 'दशमलवबाट प्रतिशत' }, math: '0.6 × 100% = 60%' },
      { label: { en: '% of a quantity', ne: 'राशिको प्रतिशत' }, math: '20% of 50 = (20/100)×50 = 10' }
    ],
    story: {
      baseState: { num: 3, den: 4 },
      introTeacher: { en: 'Percent means "per hundred"! Scoring 18 out of 20 is what percent?', ne: 'प्रतिशत भनेको प्रति १०० हो! 20 मा 18 ल्याउँदा कति प्रतिशत हुन्छ?' },
      introStudent: { en: 'Is 18 out of 20 just 18%?', ne: 'के 20 मा 18 भनेको 18% हो?' },
      mistakeStudent: { en: 'I got 18 marks, so 18%?', ne: 'मैले 18 ल्याएँ, त्यसैले 18%?' },
      fixTeacher: { en: 'No! 18 is out of 20, not 100. Multiply (18/20) × 100% = 90%!', ne: 'होइन! 18 त 20 मा हो। (18/20) × 100% = 90% हुन्छ!' },
      visualExplain: { en: 'Think of 3/4 as 75 out of 100 parts shaded!', ne: '3/4 भन्नाले १०० भागमध्ये ७५ भाग हो!' },
      formulaExplain: { en: 'Multiply by 100 to enter %; divide by 100 to remove %.', ne: '% बनाउन 100 ले गुणन र हटाउन 100 ले भाग गरिन्छ।' },
      exampleLines: ['18 / 20 × 100%', '= 18 × 5 = 90%', '20% of 50 = 10'],
      exampleStudent: { en: '90%! That sounds much better than 18%!', ne: '90%! यो त 18% भन्दा धेरै राम्रो हो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change parts and total to see the live percentage.', ne: 'प्रतिशत हेर्न अंश र कुल भाग मिलाउनुहोस्।' },
      initialState: { num: 3, den: 5 },
      controls: [
        { type: 'range', key: 'num', label: { en: 'Parts', ne: 'भाग' }, min: 1, max: 10, step: 1 },
        { type: 'range', key: 'den', label: { en: 'Total', ne: 'कुल' }, min: 2, max: 10, step: 1 }
      ],
      formatReadout: (s) => {
        const n = Math.min(s.num, s.den);
        return [`Fraction: ${n}/${s.den}`, `Percent: ${((n / s.den) * 100).toFixed(1)}%`];
      }
    },
    practice: [
      qNum('pc-p1', 'Convert 3/5 into a percentage (number only).', '3/5 लाई प्रतिशतमा बदल्नुहोस् (अंक मात्र)।', 60, 'Multiply 3/5 by 100.', '3/5 लाई 100 ले गुणन गर्नुहोस्।', '(3/5) × 100% = 60%.', '(3/5) × 100% = 60% हुन्छ।', '%'),
      qNum('pc-p2', 'Find 25% of 80.', '80 को 25% कति हुन्छ?', 20, '25% = 25/100 = 1/4.', '25% भन्नाले 1/4 हो।', '(25/100) × 80 = 20.', '80 ÷ 4 = 20 हुन्छ।'),
      qMcq('pc-p3', 'Convert 40% into a simplest fraction.', '40% को सरल भिन्न रूप कुन हो?', [['4/10', '4/10'], ['2/5', '2/5'], ['1/4', '1/4'], ['40/10', '40/10']], 1, '40/100 simplified.', '40/100 लाई सरल बनाउनुहोस्।', '40/100 = 2/5.', '40/100 = 2/5 हुन्छ।')
    ],
    quiz: [
      qNum('pc-q1', 'Convert 0.75 into percentage.', '0.75 लाई प्रतिशतमा बदल्नुहोस्।', 75, 'Multiply by 100.', '100 ले गुणन गर्नुहोस्।', '0.75 × 100% = 75%.', '0.75 × 100% = 75%।', '%'),
      qNum('pc-q2', 'Find 10% of 250.', '250 को 10% कति हुन्छ?', 25, 'Divide 250 by 10.', '250 लाई 10 ले भाग गर्नुहोस्।', '(10/100) × 250 = 25.', '250 को 10% = 25।'),
      qNum('pc-q3', 'Sita scored 15 out of 25. What is her percentage?', 'सीताले 25 मा 15 ल्याइन्। कति प्रतिशत भयो?', 60, '(15/25) × 100.', '(15/25) × 100।', '15 × 4 = 60%.', '15 × 4 = 60%।', '%'),
      qMcq('pc-q4', 'Which is equal to 50%?', '50% सँग बराबर कुन हो?', [['0.05', '0.05'], ['1/2', '1/2'], ['1/5', '1/5'], ['5', '5']], 1, '50/100 = ?', '50/100 = ?', '50/100 = 1/2.', '50/100 = 1/2।'),
      qNum('pc-q5', 'If 20% of x is 12, find x.', 'x को 20% बराबर 12 भए x कति?', 60, '20% = 1/5, so x/5 = 12.', '20% = 1/5 भएकाले x = 12 × 5।', 'x = 12 × 5 = 60.', 'x = 12 × 5 = 60 हुन्छ।')
    ]
  }),

  // Ch 5.2: Profit & Loss
  buildTemplatedLesson({
    id: 'profit-loss',
    chapterId: 5,
    title: { en: 'Profit & Loss', ne: 'नाफा र नोक्सान' },
    summary: { en: 'Calculate Profit, Loss, Profit%, and Loss% using Cost Price (CP) and Selling Price (SP).', ne: 'क्रय मूल्य (CP) र विक्रय मूल्य (SP) बाट नाफा, नोक्सान र प्रतिशत निकाल्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['Profit = SP - CP (if SP > CP)', 'Profit% = (Profit / CP) × 100%'],
    formulaSteps: [
      { label: { en: 'Profit when SP > CP', ne: 'SP > CP हुँदा नाफा' }, math: 'Profit = SP - CP' },
      { label: { en: 'Loss when CP > SP', ne: 'CP > SP हुँदा नोक्सान' }, math: 'Loss = CP - SP' },
      { label: { en: 'Profit % (always on CP)', ne: 'नाफा % (सधैँ CP मा)' }, math: 'P% = (P / CP) × 100%' },
      { label: { en: 'Loss % (always on CP)', ne: 'नोक्सान % (सधैँ CP मा)' }, math: 'L% = (L / CP) × 100%' }
    ],
    story: {
      baseState: { a: 4, b: 5, unitVal: 20, labelA: 'CP = Rs 80', labelB: 'SP = Rs 100' },
      introTeacher: { en: 'A shopkeeper buys a bag for Rs 80 (CP) and sells it for Rs 100 (SP).', ne: 'पसलेले रु 80 (CP) मा किनेको झोला रु 100 (SP) मा बेच्छ।' },
      introStudent: { en: 'Profit is Rs 20! Is Profit% calculated on CP (80) or SP (100)?', ne: 'नाफा रु 20 भयो! नाफा % चाहिँ CP (80) मा कि SP (100) मा निकाल्ने?' },
      mistakeStudent: { en: 'Is 20 out of 100 equal to 20%?', ne: 'के 100 मा 20 भएकाले 20% हो?' },
      fixTeacher: { en: 'Always divide by Cost Price (CP)! (20 / 80) × 100% = 25%!', ne: 'सधैँ क्रय मूल्य (CP) ले भाग गर्नुपर्छ! (20 / 80) × 100% = 25%!' },
      visualExplain: { en: 'Compare CP bar and SP bar: the extra block is Profit!', ne: 'CP र SP को पट्टी तुलना गर्नुहोस्: अतिरिक्त भाग नाफा हो!' },
      formulaExplain: { en: 'Both Profit% and Loss% always have CP in the denominator.', ne: 'नाफा% र नोक्सान% दुवैको हरमा सधैँ CP हुन्छ।' },
      exampleLines: ['CP = 80, SP = 100', 'Profit = 100 - 80 = 20', 'P% = (20/80)×100 = 25%'],
      exampleStudent: { en: 'Profit% is 25%, not 20%!', ne: 'नाफा प्रतिशत 25% पो हुँदो रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust CP and SP units to compute Profit or Loss and %.', ne: 'CP र SP मिलाएर नाफा/नोक्सान हेर्नुहोस्।' },
      initialState: { a: 4, b: 5, unitVal: 20 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'CP (×20)', ne: 'CP (×20)' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'b', label: { en: 'SP (×20)', ne: 'SP (×20)' }, min: 1, max: 6, step: 1 }
      ],
      formatReadout: (s) => {
        const cp = s.a * s.unitVal;
        const sp = s.b * s.unitVal;
        const diff = sp - cp;
        const pct = ((Math.abs(diff) / cp) * 100).toFixed(1);
        return [`CP = Rs ${cp}, SP = Rs ${sp}`, diff >= 0 ? `Profit = Rs ${diff} (${pct}%)` : `Loss = Rs ${-diff} (${pct}%)`];
      }
    },
    practice: [
      qNum('pl-p1', 'CP = Rs 200, SP = Rs 250. Find Profit (in Rs).', 'CP = रु 200, SP = रु 250 भए नाफा कति?', 50, 'Profit = SP - CP.', 'नाफा = SP - CP।', '250 - 200 = Rs 50.', '250 - 200 = रु 50।', 'Rs'),
      qNum('pl-p2', 'CP = Rs 200, Profit = Rs 50. Find Profit %.', 'CP = रु 200, नाफा = रु 50 भए नाफा % कति?', 25, '(Profit / CP) × 100.', '(नाफा / CP) × 100।', '(50 / 200) × 100 = 25%.', '(50 / 200) × 100 = 25%।', '%'),
      qNum('pl-p3', 'CP = Rs 100, SP = Rs 85. Find Loss %.', 'CP = रु 100, SP = रु 85 भए नोक्सान % कति?', 15, 'Loss = 100 - 85 = 15 on CP 100.', 'नोक्सान = 100 - 85 = 15।', '(15 / 100) × 100 = 15%.', '15% नोक्सान हुन्छ।', '%')
    ],
    quiz: [
      qMcq('pl-q1', 'When CP > SP, the seller has a:', 'CP > SP हुँदा के हुन्छ?', [['Profit', 'नाफा'], ['Loss', 'नोक्सान'], ['Equal', 'बराबर'], ['Interest', 'ब्याज']], 1, 'Bought for more than sold.', 'बेचेको भन्दा किनेको मोल धेरै।', 'When CP > SP, there is a Loss.', 'CP > SP हुँदा नोक्सान हुन्छ।'),
      qNum('pl-q2', 'A pen bought for Rs 40 is sold for Rs 50. Find Profit %.', 'रु 40 मा किनेको कलम रु 50 मा बेच्दा नाफा % कति?', 25, 'Profit = 10, CP = 40.', 'नाफा = 10, CP = 40।', '(10/40) × 100 = 25%.', '(10/40) × 100 = 25%।', '%'),
      qNum('pl-q3', 'CP = Rs 500, Loss = Rs 50. Find SP.', 'CP = रु 500, नोक्सान = रु 50 भए SP कति?', 450, 'SP = CP - Loss.', 'SP = CP - नोक्सान।', '500 - 50 = Rs 450.', '500 - 50 = रु 450।', 'Rs'),
      qNum('pl-q4', 'CP = Rs 80, Profit = 10%. Find Selling Price.', 'CP = रु 80, नाफा = 10% भए SP कति?', 88, '10% of 80 = 8.', '80 को 10% = 8।', 'SP = 80 + 8 = Rs 88.', 'SP = 80 + 8 = रु 88।', 'Rs'),
      qMcq('pl-q5', 'Profit% is always calculated on:', 'नाफा प्रतिशत सधैँ केमा निकालिन्छ?', [['Selling Price', 'विक्रय मूल्य'], ['Cost Price', 'क्रय मूल्य'], ['Discount', 'छुट'], ['Tax', 'कर']], 1, 'Base price paid by buyer.', 'किनेको मूल्य (CP) मा।', 'Profit% = (Profit / CP) × 100%.', 'नाफा % सधैँ क्रय मूल्यमा निकालिन्छ।')
    ]
  }),

  // Ch 6.1: Direct Unitary Method
  buildTemplatedLesson({
    id: 'unitary-direct',
    chapterId: 6,
    title: { en: 'Direct Unitary Method', ne: 'प्रत्यक्ष ऐकिक नियम' },
    summary: { en: 'Find the value of 1 unit first, then multiply to find the value of many units.', ne: 'पहिले १ एकाइको मान पत्ता लगाई धेरै एकाइको मान निकाल्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['Value of 1 unit = Total Value ÷ Quantity', 'Value of n units = (Value of 1 unit) × n'],
    formulaSteps: [
      { label: { en: 'Given cost of many', ne: 'धेरै वस्तुको मूल्य' }, math: '4 books cost Rs 120' },
      { label: { en: 'Divide to find 1 unit', ne: '१ वस्तुको मूल्य (भाग)' }, math: '1 book = 120 ÷ 4 = Rs 30' },
      { label: { en: 'Multiply for n units', ne: 'n वस्तुको मूल्य (गुणन)' }, math: '7 books = 30 × 7 = Rs 210' }
    ],
    story: {
      baseState: { a: 4, b: 6, unitVal: 30, labelA: '4 Books = 120', labelB: '6 Books = 180' },
      introTeacher: { en: 'If 4 notebooks cost Rs 120, what do 7 notebooks cost?', ne: '४ वटा कापीको मूल्य रु 120 पर्छ भने ७ वटा कापीको कति पर्छ?' },
      introStudent: { en: 'Should I find the cost of 1 notebook first?', ne: 'के पहिले १ कापीको मूल्य निकाल्ने?' },
      mistakeStudent: { en: 'Or should I multiply 120 × 7 directly?', ne: 'कि सिधै 120 × 7 गुणन गर्ने?' },
      fixTeacher: { en: 'Find 1 unit first! 120 ÷ 4 = Rs 30 per notebook, then 30 × 7 = Rs 210!', ne: 'पहिले १ कापीको निकाल्नुहोस्! 120 ÷ 4 = 30, अनि 30 × 7 = रु 210!' },
      visualExplain: { en: 'Each block represents 1 notebook costing Rs 30.', ne: 'हरेक कोठाले रु 30 पर्ने १ कापी जनाउँछ।' },
      formulaExplain: { en: 'Unitary = "based on 1 unit": Divide first, then Multiply.', ne: 'ऐकिक = १ एकाइबाट: पहिले भाग, अनि गुणन।' },
      exampleLines: ['4 books = Rs 120', '1 book = 120 ÷ 4 = 30', '7 books = 30 × 7 = 210'],
      exampleStudent: { en: '1 unit = Rs 30, so 7 units = Rs 210!', ne: '१ को रु 30 भएकाले ७ को रु 210 भयो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Change given quantity, target quantity, and price per unit.', ne: 'संख्या र प्रति एकाइ मूल्य मिलाउनुहोस्।' },
      initialState: { a: 3, b: 5, unitVal: 20 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'Known qty', ne: 'ज्ञात संख्या' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'b', label: { en: 'Find qty', ne: 'निकाल्ने संख्या' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: '1-unit cost', ne: '१ एकाइ मूल्य' }, min: 5, max: 40, step: 5 }
      ],
      formatReadout: (s) => [`${s.a} units = Rs ${s.a * s.unitVal}`, `1 unit = Rs ${s.unitVal}`, `${s.b} units = Rs ${s.b * s.unitVal}`]
    },
    practice: [
      qNum('u1-p1', '6 pens cost Rs 90. Find the cost of 1 pen.', '6 कलमको रु 90 पर्छ भने १ कलमको कति पर्छ?', 15, 'Divide 90 by 6.', '90 लाई 6 ले भाग गर्नुहोस्।', '90 ÷ 6 = Rs 15.', '90 ÷ 6 = रु 15।', 'Rs'),
      qNum('u1-p2', '5 kg of apples cost Rs 500. How much do 8 kg cost?', '5 kg स्याउको रु 500 पर्छ भने 8 kg को कति पर्छ?', 800, '1 kg = 500 ÷ 5 = 100.', '1 kg = 100, 8 kg = 100 × 8।', '1 kg = 100 ⇒ 8 kg = Rs 800.', '8 kg = रु 800।', 'Rs'),
      qNum('u1-p3', 'A car travels 120 km in 2 hours. How far does it travel in 5 hours?', 'कारले 2 घण्टामा 120 km गुड्छ भने 5 घण्टामा कति km गुड्छ?', 300, 'In 1 hour = 120 ÷ 2 = 60 km.', '१ घण्टामा 60 km गुड्छ।', '60 × 5 = 300 km.', '60 × 5 = 300 km।', 'km')
    ],
    quiz: [
      qNum('u1-q1', 'If 4 erasers cost Rs 20, what do 9 erasers cost?', '4 इरेजरको रु 20 परे 9 इरेजरको कति?', 45, '1 eraser = 5.', '१ इरेजर = 5।', '5 × 9 = Rs 45.', '5 × 9 = रु 45।', 'Rs'),
      qNum('u1-q2', 'A bus covers 180 km in 3 hours. Find distance in 1 hour.', 'बसले 3 घण्टामा 180 km तय गर्छ। १ घण्टामा कति?', 60, '180 ÷ 3.', '180 ÷ 3।', '180 ÷ 3 = 60 km.', '60 km।', 'km'),
      qNum('u1-q3', 'If 12 oranges cost Rs 144, find cost of 5 oranges.', '12 सुन्तलाको रु 144 परे 5 सुन्तलाको कति?', 60, '1 orange = 144 ÷ 12 = 12.', '१ सुन्तला = 12।', '12 × 5 = Rs 60.', '12 × 5 = रु 60।', 'Rs'),
      qNum('u1-q4', '8 workers earn Rs 4000. How much does 1 worker earn?', '8 कामदारले रु 4000 कमाउँछन्। १ ले कति कमाउँछ?', 500, '4000 ÷ 8.', '4000 ÷ 8।', '4000 ÷ 8 = Rs 500.', 'रु 500।', 'Rs'),
      qNum('u1-q5', 'Cost of 7 m cloth is Rs 350. Cost of 10 m cloth is:', '7 m कपडाको रु 350 परे 10 m को कति?', 500, '1 m = 50.', '1 m = 50।', '50 × 10 = Rs 500.', 'रु 500।', 'Rs')
    ]
  }),

  // Ch 6.2: Indirect / Time & Work Unitary
  buildTemplatedLesson({
    id: 'unitary-time-work',
    chapterId: 6,
    title: { en: 'Indirect Variation (Time & Work)', ne: 'अप्रत्यक्ष विचरण (समय र काम)' },
    summary: { en: 'Solve worker-days problems where more workers take fewer days.', ne: 'बढी कामदारले कम दिन लगाउने समय र कामका समस्या हल गर्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['More workers ⇒ Fewer days (Indirect)', 'Workers₁ × Days₁ = Workers₂ × Days₂'],
    formulaSteps: [
      { label: { en: 'Find total work in man-days', ne: 'कुल काम (कामदार × दिन)' }, math: '4 workers × 6 days = 24 man-days' },
      { label: { en: 'Divide by new workers', ne: 'नयाँ कामदारले भाग' }, math: 'For 8 workers: 24 ÷ 8 = 3 days' },
      { label: { en: 'General rule', ne: 'सामान्य सूत्र' }, math: 'W₁ × D₁ = W₂ × D₂' }
    ],
    story: {
      baseState: { a: 4, b: 2, unitVal: 6, labelA: '4 Workers (6d)', labelB: '8 Workers (3d)' },
      introTeacher: { en: '4 painters finish a wall in 6 days. How many days will 8 painters take?', ne: '४ जना रङरोगन गर्नेले ६ दिनमा काम सक्छन् भने ८ जनाले कति दिनमा सक्छन्?' },
      introStudent: { en: 'Double the workers... so does it take double the days (12 days)?', ne: 'कामदार दोब्बर भए दिन पनि दोब्बर (१२ दिन) लाग्छ कि?' },
      mistakeStudent: { en: 'More workers = 12 days?', ne: 'धेरै कामदार = १२ दिन?' },
      fixTeacher: { en: 'Think! More helpers finish FASTER, not slower! 4×6 = 24 work units; 24 ÷ 8 = 3 days!', ne: 'सोच्नुहोस्! धेरै कामदार भए काम छिटो सकिन्छ! 4×6 = 24 काम ÷ 8 = 3 दिन!' },
      visualExplain: { en: 'Total work stays 24 man-days regardless of team size.', ne: 'कुल काम सधैँ २४ काम-दिन नै रहन्छ।' },
      formulaExplain: { en: 'In indirect variation, multiply first (1 worker takes longer), then divide!', ne: 'अप्रत्यक्ष सम्बन्धमा पहिले गुणन (१ जनालाई धेरै दिन), अनि भाग!' },
      exampleLines: ['4 workers → 6 days', '1 worker → 4×6 = 24 days', '8 workers → 24÷8 = 3 days'],
      exampleStudent: { en: 'Double the workers cuts the time in half: 3 days!', ne: 'कामदार दोब्बर हुँदा समय आधा (३ दिन) भयो!' }
    },
    interactiveSpec: {
      instructions: { en: 'Set initial workers and days, then see days needed for 1 or new workers.', ne: 'कामदार र दिन अनुसार कुल काम हेर्नुहोस्।' },
      initialState: { a: 4, b: 6, unitVal: 6 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'Workers₁', ne: 'कामदार₁' }, min: 2, max: 6, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: 'Days₁', ne: 'दिन₁' }, min: 2, max: 12, step: 2 },
        { type: 'range', key: 'b', label: { en: 'Workers₂', ne: 'कामदार₂' }, min: 1, max: 6, step: 1 }
      ],
      formatReadout: (s) => [`Work = ${s.a * s.unitVal} man-days`, `Days₂ = ${((s.a * s.unitVal) / s.b).toFixed(1)} days`]
    },
    practice: [
      qNum('u2-p1', '3 workers finish a job in 8 days. How many days would 1 worker take?', '3 कामदारले 8 दिनमा गर्ने काम 1 कामदारले कति दिनमा गर्छ?', 24, '1 worker takes 3 × 8 days.', '१ कामदारलाई 3 × 8 दिन लाग्छ।', '3 × 8 = 24 days.', '3 × 8 = 24 दिन।'),
      qNum('u2-p2', '6 workers dig a trench in 4 days. How many days will 8 workers take?', '6 कामदारले 4 दिनमा खनेको खाल्डो 8 कामदारले कति दिनमा खन्छन्?', 3, 'Total = 6 × 4 = 24 man-days.', 'कुल काम = 24। 24 ÷ 8।', '24 ÷ 8 = 3 days.', '24 ÷ 8 = 3 दिन।'),
      qMcq('u2-p3', 'If speed doubles for the same trip, the travel time:', 'समान दूरीमा गति दोब्बर भए समय के हुन्छ?', [['Doubles', 'दोब्बर हुन्छ'], ['Halves', 'आधा हुन्छ'], ['Stays same', 'उही रहन्छ'], ['Becomes zero', 'शून्य हुन्छ']], 1, 'Speed and time vary inversely.', 'गति र समय उल्टो सम्बन्धमा हुन्छन्।', 'Faster speed takes half the time.', 'गति दोब्बर हुँदा समय आधा लाग्छ।')
    ],
    quiz: [
      qNum('u2-q1', '5 people finish a task in 6 days. How many days for 10 people?', '5 जनाले 6 दिनमा गर्ने काम 10 जनाले कति दिनमा गर्छन्?', 3, '5×6 = 10×d.', '5×6 = 10×d।', '30 ÷ 10 = 3 days.', '30 ÷ 10 = 3 दिन।'),
      qNum('u2-q2', '12 cows eat grass in 10 days. How many days for 6 cows?', '12 गाईलाई 10 दिन पुग्ने घाँस 6 गाईलाई कति दिन पुग्छ?', 20, '12×10 = 120.', '12×10 = 120।', '120 ÷ 6 = 20 days.', '120 ÷ 6 = 20 दिन।'),
      qNum('u2-q3', 'A car at 40 km/h takes 3 hours. At 60 km/h, how many hours?', '40 km/h मा 3 घण्टा लाग्ने बाटो 60 km/h मा कति घण्टा?', 2, 'Distance = 40 × 3 = 120 km.', 'दूरी = 120 km।', '120 ÷ 60 = 2 hours.', '2 घण्टा।'),
      qNum('u2-q4', '4 taps fill a tank in 9 hours. How many hours for 6 taps?', '4 धाराले 9 घण्टामा भर्ने ट्याङ्की 6 धाराले कति घण्टामा भर्छ?', 6, '4 × 9 = 36.', '4 × 9 = 36।', '36 ÷ 6 = 6 hours.', '36 ÷ 6 = 6 घण्टा।'),
      qMcq('u2-q5', 'Which pair shows indirect variation?', 'कुन जोडी अप्रत्यक्ष विचरण हो?', [['Books & total cost', 'कापी र मूल्य'], ['Workers & days to finish', 'कामदार र दिन'], ['Hours & distance at fixed speed', 'समय र दूरी'], ['Side & perimeter of square', 'वर्गको भुजा र परिधि']], 1, 'More of one causes less of the other.', 'एउटा बढ्दा अर्को घट्ने।', 'More workers take fewer days.', 'बढी कामदारले कम दिन लगाउँछन्।')
    ]
  }),

  // Ch 7.1: Simple Interest Formula
  buildTemplatedLesson({
    id: 'simple-interest-formula',
    chapterId: 7,
    title: { en: 'Simple Interest (I = PTR/100)', ne: 'साधारण ब्याज (I = PTR/100)' },
    summary: { en: 'Learn Principal (P), Time (T), Rate (R%) and calculate Simple Interest.', ne: 'साँवा (P), समय (T) र ब्याजदर (R%) बाट साधारण ब्याज निकाल्न सिक्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['I = (P × T × R) / 100', 'P = Principal, T = Years, R = Rate % per year'],
    formulaSteps: [
      { label: { en: 'Identify P, T, R', ne: 'P, T, R पहिचान' }, math: 'P = 1000, T = 2 yrs, R = 10%' },
      { label: { en: 'Interest per year', ne: '१ वर्षको ब्याज' }, math: '10% of 1000 = Rs 100' },
      { label: { en: 'Multiply by T years', ne: 'T वर्षको ब्याज' }, math: 'I = 100 × 2 = Rs 200' },
      { label: { en: 'Combined formula', ne: 'ब्याज सूत्र' }, math: 'I = (P × T × R) / 100' }
    ],
    story: {
      baseState: { a: 5, b: 1, unitVal: 200, labelA: 'Principal P=1000', labelB: 'Interest I=200' },
      introTeacher: { en: 'If you deposit Rs 1000 in a bank at 10% per year for 2 years, you earn Interest!', ne: 'बैंकमा रु 1000 वार्षिक 10% दरले २ वर्ष राख्दा ब्याज पाइन्छ!' },
      introStudent: { en: 'Is the interest Rs 100 for 2 years?', ne: 'के २ वर्षको ब्याज जम्मा रु 100 मात्र हो?' },
      mistakeStudent: { en: '10% of 1000 is 100, so I = 100?', ne: '1000 को 10% त 100 हो, के यही उत्तर हो?' },
      fixTeacher: { en: 'Rs 100 is for 1 year! For 2 years, multiply by T = 2 ⇒ Rs 200!', ne: 'रु 100 त १ वर्षको मात्र हो! २ वर्षको लागि T = 2 ले गुणन गर्दा रु 200 हुन्छ!' },
      visualExplain: { en: 'Interest is the extra bar earned on top of Principal P.', ne: 'ब्याज भनेको साँवा P माथि थपिने अतिरिक्त रकम हो।' },
      formulaExplain: { en: 'I = (P × T × R) / 100 works for any P, T (years), and R (%).', ne: 'कुनै पनि P, T र R का लागि I = (P × T × R) / 100 लागू हुन्छ।' },
      exampleLines: ['P=1000, T=2, R=10', 'I = (1000×2×10)/100', 'I = Rs 200'],
      exampleStudent: { en: 'Rs 100 per year × 2 years = Rs 200!', ne: 'प्रति वर्ष रु 100 × २ वर्ष = रु 200!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust Principal, Time, and Rate to calculate Simple Interest.', ne: 'साँवा, समय र दर बदलेर ब्याज हेर्नुहोस्।' },
      initialState: { a: 5, b: 2, unitVal: 100 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'P (×200)', ne: 'P (×200)' }, min: 1, max: 6, step: 1 },
        { type: 'range', key: 'b', label: { en: 'Time T (yrs)', ne: 'समय T' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: 'Rate R (%)', ne: 'दर R (%)' }, min: 5, max: 15, step: 5 }
      ],
      formatReadout: (s) => {
        const P = s.a * 200;
        const T = s.b;
        const R = s.unitVal;
        const I = (P * T * R) / 100;
        return [`P=${P}, T=${T}y, R=${R}%`, `I = (${P}×${T}×${R})/100 = Rs ${I}`];
      }
    },
    practice: [
      qNum('si-p1', 'Find Simple Interest on P = Rs 500 for T = 2 years at R = 10%.', 'P = रु 500, T = 2 वर्ष, R = 10% भए साधारण ब्याज कति?', 100, 'I = (500 × 2 × 10) / 100.', 'I = (500 × 2 × 10) / 100।', 'I = 10000 / 100 = Rs 100.', 'ब्याज = रु 100।', 'Rs'),
      qNum('si-p2', 'Find Simple Interest on P = Rs 1000 for T = 3 years at R = 5%.', 'P = रु 1000, T = 3 वर्ष, R = 5% भए ब्याज कति?', 150, '(1000 × 3 × 5) / 100.', '(1000 × 3 × 5) / 100।', 'I = Rs 150.', 'ब्याज = रु 150।', 'Rs'),
      qMcq('si-p3', 'In I = PTR / 100, what does P stand for?', 'I = PTR / 100 मा P ले के जनाउँछ?', [['Profit', 'नाफा'], ['Principal', 'साँवा'], ['Percent', 'प्रतिशत'], ['Perimeter', 'परिधि']], 1, 'Initial money deposited or borrowed.', 'सुरुको रकम।', 'P stands for Principal.', 'P भन्नाले साँवा (Principal) हो।')
    ],
    quiz: [
      qNum('si-q1', 'P = Rs 400, T = 3 yrs, R = 5%. Find Simple Interest.', 'P = रु 400, T = 3 वर्ष, R = 5% भए ब्याज कति?', 60, '(400 × 3 × 5) / 100.', '(400 × 3 × 5) / 100।', 'I = Rs 60.', 'ब्याज = रु 60।', 'Rs'),
      qNum('si-q2', 'P = Rs 2000, T = 1 yr, R = 8%. Find Simple Interest.', 'P = रु 2000, T = 1 वर्ष, R = 8% भए ब्याज कति?', 160, '(2000 × 1 × 8) / 100.', '(2000 × 1 × 8) / 100।', 'I = Rs 160.', 'ब्याज = रु 160।', 'Rs'),
      qNum('si-q3', 'P = Rs 800, T = 2.5 yrs, R = 10%. Find Simple Interest.', 'P = रु 800, T = 2.5 वर्ष, R = 10% भए ब्याज कति?', 200, '(800 × 2.5 × 10) / 100.', '(800 × 2.5 × 10) / 100।', 'I = Rs 200.', 'ब्याज = रु 200।', 'Rs'),
      qMcq('si-q4', 'Time T in I = PTR/100 is measured in:', 'I = PTR/100 मा समय T कुन एकाइमा हुन्छ?', [['Days', 'दिन'], ['Months', 'महिना'], ['Years', 'वर्ष'], ['Hours', 'घण्टा']], 2, 'Rate is "per annum" (per year).', 'दर वार्षिक हुने भएकाले।', 'T must be in years.', 'T वर्षमा हुनुपर्छ।'),
      qNum('si-q5', 'What is the Simple Interest on Rs 600 at 5% for 4 years?', 'रु 600 को 5% दरले 4 वर्षको ब्याज कति?', 120, '(600 × 4 × 5) / 100.', '(600 × 4 × 5) / 100।', 'I = Rs 120.', 'ब्याज = रु 120।', 'Rs')
    ]
  }),

  // Ch 7.2: Amount & Finding P, T, R
  buildTemplatedLesson({
    id: 'simple-interest-amount',
    chapterId: 7,
    title: { en: 'Amount & Finding P, T, or R', ne: 'मिश्रधन र P, T, R पत्ता लगाउने' },
    summary: { en: 'Calculate total Amount (A = P + I) and rearrange the formula to find Rate, Time, or Principal.', ne: 'मिश्रधन (A = P + I) र साँवा, समय वा दर निकाल्न सिक्नुहोस्।' },
    visualType: 'ratioBar',
    keyFormulas: ['Amount A = P + I', 'R = (100×I)/(P×T),  T = (100×I)/(P×R)'],
    formulaSteps: [
      { label: { en: 'Total Amount formula', ne: 'मिश्रधन सूत्र' }, math: 'A = P + I' },
      { label: { en: 'Find Interest from A & P', ne: 'A र P बाट ब्याज' }, math: 'I = A - P' },
      { label: { en: 'Find Rate R%', ne: 'दर R% निकाल्ने' }, math: 'R = (100 × I) / (P × T)' },
      { label: { en: 'Find Time T', ne: 'समय T निकाल्ने' }, math: 'T = (100 × I) / (P × R)' }
    ],
    story: {
      baseState: { a: 5, b: 1, unitVal: 100, labelA: 'P = 500', labelB: 'I = 100' },
      introTeacher: { en: 'When returning a loan, you pay back Principal PLUS Interest — called Amount (A)!', ne: 'ऋण फिर्ता गर्दा साँवा र ब्याज दुवै जोडेर तिर्नुपर्छ — त्यसलाई मिश्रधन (A) भनिन्छ!' },
      introStudent: { en: 'If P = 500 and A = 600, what is the Interest?', ne: 'यदि P = 500 र A = 600 भए ब्याज कति हुन्छ?' },
      mistakeStudent: { en: 'Should I add 500 + 600 = 1100?', ne: 'के 500 + 600 = 1100 जोड्ने?' },
      fixTeacher: { en: 'No! A already includes P! Subtract: I = A - P = 600 - 500 = 100!', ne: 'होइन! A भित्र P पहिले नै छ! I = A - P = 600 - 500 = 100!' },
      visualExplain: { en: 'Total Amount is the sum of Principal bar + Interest bar.', ne: 'मिश्रधन भन्नाले साँवा र ब्याज पट्टीको योग हो।' },
      formulaExplain: { en: 'To find R, T, or P, put 100 × I on top and the other two on the bottom.', ne: 'R, T वा P निकाल्न 100 × I लाई बाँकी दुईको गुणनफलले भाग गर्नुहोस्।' },
      exampleLines: ['P=500, I=100, T=2', 'A = 500 + 100 = 600', 'R = (100×100)/(500×2) = 10%'],
      exampleStudent: { en: 'Amount is Rs 600 and Rate is 10%!', ne: 'मिश्रधन रु 600 र दर 10% रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust P, I, and T to see Amount A and implied Rate R%.', ne: 'P, I र T बदलेर मिश्रधन A र दर R% हेर्नुहोस्।' },
      initialState: { a: 5, b: 2, unitVal: 100 },
      controls: [
        { type: 'range', key: 'a', label: { en: 'P (×100)', ne: 'P (×100)' }, min: 2, max: 10, step: 1 },
        { type: 'range', key: 'unitVal', label: { en: 'Interest I', ne: 'ब्याज I' }, min: 50, max: 300, step: 50 },
        { type: 'range', key: 'b', label: { en: 'Time T', ne: 'समय T' }, min: 1, max: 5, step: 1 }
      ],
      formatReadout: (s) => {
        const P = s.a * 100;
        const I = s.unitVal;
        const R = ((100 * I) / (P * s.b)).toFixed(1);
        return [`Amount A = ${P} + ${I} = Rs ${P + I}`, `Rate R = ${R}%`];
      }
    },
    practice: [
      qNum('sa-p1', 'If P = Rs 700 and I = Rs 140, find Amount A.', 'P = रु 700 र I = रु 140 भए मिश्रधन A कति?', 840, 'A = P + I.', 'A = P + I।', 'A = 700 + 140 = Rs 840.', 'A = 700 + 140 = रु 840।', 'Rs'),
      qNum('sa-p2', 'If Amount A = Rs 920 and Principal P = Rs 800, find Interest I.', 'A = रु 920 र P = रु 800 भए ब्याज I कति?', 120, 'I = A - P.', 'I = A - P।', 'I = 920 - 800 = Rs 120.', 'I = रु 120।', 'Rs'),
      qNum('sa-p3', 'Find Rate R% if P = Rs 500, I = Rs 100, T = 2 years.', 'P = 500, I = 100, T = 2 वर्ष भए दर R% कति?', 10, 'R = (100 × I) / (P × T).', 'R = (100 × I) / (P × T)।', 'R = 10000 / 1000 = 10%.', 'R = 10%।', '%')
    ],
    quiz: [
      qNum('sa-q1', 'P = Rs 1200, I = Rs 240. Find Amount A.', 'P = रु 1200, I = रु 240 भए मिश्रधन A कति?', 1440, 'Add P and I.', 'P र I जोड्नुहोस्।', '1200 + 240 = Rs 1440.', 'रु 1440।', 'Rs'),
      qNum('sa-q2', 'Find Time T if P = Rs 1000, I = Rs 150, R = 5%.', 'P = 1000, I = 150, R = 5% भए समय T कति वर्ष?', 3, 'T = (100 × I) / (P × R).', 'T = (100 × I) / (P × R)।', '15000 / 5000 = 3 years.', '3 वर्ष।', 'yrs'),
      qNum('sa-q3', 'Find Principal P if I = Rs 120, T = 3 yrs, R = 8%.', 'I = 120, T = 3 वर्ष, R = 8% भए साँवा P कति?', 500, 'P = (100 × I) / (T × R).', 'P = (100 × I) / (T × R)।', '12000 / 24 = Rs 500.', 'रु 500।', 'Rs'),
      qNum('sa-q4', 'If A = Rs 650 and I = Rs 50, find P.', 'A = रु 650 र I = रु 50 भए साँवा P कति?', 600, 'P = A - I.', 'P = A - I।', '650 - 50 = Rs 600.', 'रु 600।', 'Rs'),
      qMcq('sa-q5', 'Which formula correctly gives Rate R?', 'दर R निकाल्ने सही सूत्र कुन हो?', [['(P×T)/(100×I)', '(P×T)/(100×I)'], ['(100×I)/(P×T)', '(100×I)/(P×T)'], ['P + I', 'P + I'], ['(P×T×I)/100', '(P×T×I)/100']], 1, 'Multiply I by 100 and divide by P×T.', '100×I लाई P×T ले भाग गर्ने।', 'R = (100 × I) / (P × T).', 'R = (100 × I) / (P × T) सही सूत्र हो।')
    ]
  }),

  // Ch 8.1: Algebraic Terms
  buildTemplatedLesson({
    id: 'algebra-terms',
    chapterId: 8,
    title: { en: 'Terms, Coefficients & Like Terms', ne: 'पद, गुणांक र सजातीय पद' },
    summary: { en: 'Identify variables, constants, coefficients, and group like vs unlike algebraic terms.', ne: 'चल, अचर, गुणांक र सजातीय तथा विजातीय पद चिन्नुहोस्।' },
    visualType: 'algebraTiles',
    keyFormulas: ['In 5x: 5 = coefficient, x = variable', 'Like terms have identical variables & powers'],
    formulaSteps: [
      { label: { en: 'Parts of a term', ne: 'पदका भागहरू' }, math: '3x + 5  (3 = coeff, x = var, 5 = const)' },
      { label: { en: 'Like terms (same variable power)', ne: 'सजातीय पद' }, math: '2x and 5x  |  3y² and -y²' },
      { label: { en: 'Unlike terms', ne: 'विजातीय पद' }, math: '2x and 2y  |  x and x²' },
      { label: { en: 'Evaluate an expression', ne: 'मान निकाल्ने' }, math: 'If x=4, 2x+3 = 2(4)+3 = 11' }
    ],
    story: {
      baseState: { xCoef: 2, constVal: 3, xVal: 4 },
      introTeacher: { en: 'In 2x + 3, x is a variable box, 2 is its coefficient, and 3 is a constant!', ne: '2x + 3 मा x चल हो, 2 गुणांक हो र 3 अचर पद हो!' },
      introStudent: { en: 'Are 3x and 3x² like terms because both have 3 and x?', ne: 'के 3x र 3x² मा दुवैमा 3 र x भएकाले सजातीय पद हुन्?' },
      mistakeStudent: { en: '3x + 3x² = 6x²?', ne: 'के 3x + 3x² = 6x² हुन्छ?' },
      fixTeacher: { en: 'No! Like terms must have the EXACT same variable AND power! x and x² are unlike!', ne: 'होइन! सजातीय हुन चल र घाताङ्क दुवै उस्तै हुनुपर्छ! x र x² विजातीय हुन्!' },
      visualExplain: { en: 'Blue x-tiles cannot merge with yellow 1-tiles.', ne: 'निलो x-टाइल र पहेँलो 1-टाइल आपसमा मिल्दैनन्।' },
      formulaExplain: { en: 'To evaluate an expression, replace the variable with its number.', ne: 'अभिव्यक्तिको मान निकाल्न चलको ठाउँमा दिइएको संख्या राखिन्छ।' },
      exampleLines: ['2x + 3 + 4x', '= (2x + 4x) + 3', '= 6x + 3'],
      exampleStudent: { en: 'Only like terms 2x and 4x combine to make 6x!', ne: 'सजातीय पद 2x र 4x मात्र मिलेर 6x बन्छ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Adjust coefficient, constant, and x value to evaluate ax + b.', ne: 'गुणांक, अचर र x को मान बदलेर मूल्याङ्कन गर्नुहोस्।' },
      initialState: { xCoef: 2, constVal: 3, xVal: 4 },
      controls: [
        { type: 'range', key: 'xCoef', label: { en: 'Coeff a', ne: 'गुणांक a' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'constVal', label: { en: 'Const b', ne: 'अचर b' }, min: -4, max: 5, step: 1 },
        { type: 'range', key: 'xVal', label: { en: 'x value', ne: 'x को मान' }, min: 1, max: 6, step: 1 }
      ],
      formatReadout: (s) => [`${s.xCoef}x ${s.constVal >= 0 ? '+ ' + s.constVal : '- ' + Math.abs(s.constVal)}`, `At x=${s.xVal}: ${s.xCoef * s.xVal + s.constVal}`]
    },
    practice: [
      qNum('al1-p1', 'What is the coefficient of y in 7y - 4?', '7y - 4 मा y को गुणांक कति हो?', 7, 'The number multiplying y.', 'y सँग गुणन भएको संख्या।', '7 multiplies y, so the coefficient is 7.', 'y सँग 7 गुणन भएकाले गुणांक 7 हो।'),
      qMcq('al1-p2', 'Which pair consists of LIKE terms?', 'कुन जोडी सजातीय पद हो?', [['3x, 3y', '3x, 3y'], ['4a, -2a', '4a, -2a'], ['2x, 2x²', '2x, 2x²'], ['5, 5m', '5, 5m']], 1, 'Same variable and same exponent.', 'समान चल र समान घाताङ्क।', '4a and -2a both have variable a¹.', '4a र -2a दुवैमा a छ।'),
      qNum('al1-p3', 'Evaluate 3x + 2 when x = 5.', 'x = 5 हुँदा 3x + 2 को मान कति हुन्छ?', 17, 'Substitute x = 5: 3(5) + 2.', 'x को ठाउँमा 5 राख्नुहोस्।', '3 × 5 + 2 = 15 + 2 = 17.', '15 + 2 = 17 हुन्छ।')
    ],
    quiz: [
      qNum('al1-q1', 'How many terms are in 4x + 3y - 9?', '4x + 3y - 9 मा कतिवटा पद छन्?', 3, 'Terms are separated by + or -.', '+ वा - ले पद छुट्याउँछन्।', 'The 3 terms are 4x, 3y, and -9.', 'यसमा ३ पद छन्।'),
      qMcq('al1-q2', 'An expression with two terms is called a:', 'दुई पद भएको अभिव्यक्तिलाई के भनिन्छ?', [['Monomial', 'एकपदीय'], ['Binomial', 'द्विपदीय'], ['Trinomial', 'त्रिपदीय'], ['Constant', 'अचर']], 1, 'Bi means two.', 'द्वि भन्नाले दुई।', 'Two terms = Binomial.', 'दुई पद = द्विपदीय (Binomial)।'),
      qNum('al1-q3', 'Evaluate 2a - b when a = 6 and b = 4.', 'a = 6 र b = 4 हुँदा 2a - b कति?', 8, '2(6) - 4.', '2(6) - 4।', '12 - 4 = 8.', '12 - 4 = 8।'),
      qMcq('al1-q4', 'Combine like terms: 5m + 2n + 3m', 'सजातीय पद जोड्नुहोस्: 5m + 2n + 3m', [['10mn', '10mn'], ['8m + 2n', '8m + 2n'], ['8m² + 2n', '8m² + 2n'], ['5m + 5n', '5m + 5n']], 1, 'Add 5m + 3m only.', '5m र 3m मात्र जोड्नुहोस्।', '5m + 3m = 8m, so 8m + 2n.', '8m + 2n हुन्छ।'),
      qNum('al1-q5', 'What is the constant term in 6x² - 3x + 11?', '6x² - 3x + 11 मा अचर पद कुन हो?', 11, 'Term without any variable.', 'चल नभएको पद।', '11 has no variable.', '11 अचर पद हो।')
    ]
  }),

  // Ch 8.2: Add/Sub Expressions
  buildTemplatedLesson({
    id: 'algebra-add-sub',
    chapterId: 8,
    title: { en: 'Adding & Subtracting Expressions', ne: 'बीजगणितीय जोड र घटाउ' },
    summary: { en: 'Add and subtract algebraic expressions by aligning like terms and flipping signs on subtraction.', ne: 'सजातीय पद मिलाएर बीजगणितीय अभिव्यक्तिको जोड र घटाउ गर्नुहोस्।' },
    visualType: 'algebraTiles',
    keyFormulas: ['(3x + 2) + (2x + 5) = 5x + 7', 'Subtracting flips every sign inside ( )'],
    formulaSteps: [
      { label: { en: 'Group like terms', ne: 'सजातीय पद समूह' }, math: '(3x+2)+(2x+5) = (3x+2x)+(2+5)' },
      { label: { en: 'Combine coefficients', ne: 'गुणांक जोड्ने' }, math: '= 5x + 7' },
      { label: { en: 'Subtraction distributes -1', ne: 'घटाउमा चिह्न बदलिन्छ' }, math: '(5x+4) - (2x+1) = 5x+4 - 2x - 1' },
      { label: { en: 'Simplify', ne: 'सरल रूप' }, math: '= 3x + 3' }
    ],
    story: {
      baseState: { xCoef: 3, constVal: 4, xVal: 2 },
      introTeacher: { en: 'To add (3x + 2) and (2x + 5), combine x-terms with x-terms and numbers with numbers.', ne: '(3x + 2) र (2x + 5) जोड्दा x सँग x र संख्या सँग संख्या जोडिन्छ।' },
      introStudent: { en: 'What about subtracting (2x + 1) from (5x + 4)?', ne: '(5x + 4) बाट (2x + 1) कसरी घटाउने?' },
      mistakeStudent: { en: 'Is it 5x + 4 - 2x + 1 = 3x + 5?', ne: 'के 5x + 4 - 2x + 1 = 3x + 5 हुन्छ?' },
      fixTeacher: { en: 'Watch the minus sign! -(2x + 1) becomes -2x - 1, so 4 - 1 = 3 ⇒ 3x + 3!', ne: 'माइनस चिह्न हेर्नुहोस्! -(2x + 1) भनेको -2x - 1 हो, त्यसैले 3x + 3!' },
      visualExplain: { en: 'Positive and negative tiles cancel in pairs.', ne: 'धनात्मक र ऋणात्मक टाइल जोडीमा काटिन्छन्।' },
      formulaExplain: { en: 'Always distribute the minus sign to every term inside the subtracted brackets.', ne: 'घटाउँदा कोष्ठकभित्रका सबै पदको चिह्न उल्टिन्छ।' },
      exampleLines: ['(5x + 4) - (2x + 1)', '= 5x + 4 - 2x - 1', '= 3x + 3'],
      exampleStudent: { en: 'Aha! Flip ALL signs after the minus!', ne: 'अहा! माइनसपछिका सबै चिह्न उल्ट्याउनुपर्ने रहेछ!' }
    },
    interactiveSpec: {
      instructions: { en: 'Explore combining x-tiles and unit tiles.', ne: 'x र एकाइ टाइल जोडेर हेर्नुहोस्।' },
      initialState: { xCoef: 3, constVal: 3, xVal: 2 },
      controls: [
        { type: 'range', key: 'xCoef', label: { en: 'Net x', ne: 'जम्मा x' }, min: 1, max: 5, step: 1 },
        { type: 'range', key: 'constVal', label: { en: 'Net const', ne: 'जम्मा अचर' }, min: -4, max: 5, step: 1 }
      ],
      formatReadout: (s) => [`Result: ${s.xCoef}x ${s.constVal >= 0 ? '+ ' + s.constVal : '- ' + Math.abs(s.constVal)}`]
    },
    practice: [
      qMcq('al2-p1', 'Add: (4x + 3) + (2x + 5)', 'जोड्नुहोस्: (4x + 3) + (2x + 5)', [['6x + 8', '6x + 8'], ['6x + 2', '6x + 2'], ['14x', '14x'], ['2x + 8', '2x + 8']], 0, '4x+2x and 3+5.', '4x+2x र 3+5।', '6x + 8.', '6x + 8 हुन्छ।'),
      qMcq('al2-p2', 'Subtract: (6a + 7) - (2a + 3)', 'घटाउनुहोस्: (6a + 7) - (2a + 3)', [['4a + 10', '4a + 10'], ['4a + 4', '4a + 4'], ['8a + 4', '8a + 4'], ['4a - 4', '4a - 4']], 1, '6a - 2a and 7 - 3.', '6a - 2a र 7 - 3।', '4a + 4.', '4a + 4 हुन्छ।'),
      qMcq('al2-p3', 'Simplify: (3x - 2) + (x + 6)', 'सरल गर्नुहोस्: (3x - 2) + (x + 6)', [['4x + 4', '4x + 4'], ['4x - 8', '4x - 8'], ['2x + 4', '2x + 4'], ['4x + 8', '4x + 8']], 0, '3x + 1x = 4x, -2 + 6 = +4.', '3x + 1x = 4x, -2 + 6 = +4।', '4x + 4.', '4x + 4 हुन्छ।')
    ],
    quiz: [
      qMcq('al2-q1', 'Sum of (5x + 1) and (3x - 4) is:', '(5x + 1) र (3x - 4) को योग कति हो?', [['8x - 3', '8x - 3'], ['8x + 5', '8x + 5'], ['2x - 3', '2x - 3'], ['8x + 3', '8x + 3']], 0, '5x+3x = 8x, 1-4 = -3.', '5x+3x = 8x, 1-4 = -3।', '8x - 3.', '8x - 3 हुन्छ।'),
      qMcq('al2-q2', 'Subtract (x - 3) from (4x + 2):', '(4x + 2) बाट (x - 3) घटाउनुहोस्:', [['3x - 1', '3x - 1'], ['3x + 5', '3x + 5'], ['5x - 1', '5x - 1'], ['3x + 1', '3x + 1']], 1, '-(x - 3) = -x + 3.', '-(x - 3) = -x + 3 हुन्छ।', '4x - x + 2 + 3 = 3x + 5.', '3x + 5 हुन्छ।'),
      qNum('al2-q3', 'In (7y + 5) - (3y + 2), what is the coefficient of y?', '(7y + 5) - (3y + 2) मा y को गुणांक कति हुन्छ?', 4, '7y - 3y.', '7y - 3y।', '4y + 3, so coefficient is 4.', 'गुणांक 4 हुन्छ।'),
      qMcq('al2-q4', 'Perimeter of a triangle with sides x, x+1, x+2 is:', 'भुजा x, x+1, x+2 भएको त्रिभुजको परिधि कति?', [['3x + 3', '3x + 3'], ['x³ + 3', 'x³ + 3'], ['3x + 2', '3x + 2'], ['6x', '6x']], 0, 'Add all three sides.', 'तीनवटै भुजा जोड्नुहोस्।', 'x + x+1 + x+2 = 3x + 3.', '3x + 3 हुन्छ।'),
      qMcq('al2-q5', 'Simplify: -(2a - 5)', 'सरल गर्नुहोस्: -(2a - 5)', [['-2a - 5', '-2a - 5'], ['-2a + 5', '-2a + 5'], ['2a + 5', '2a + 5'], ['2a - 5', '2a - 5']], 1, 'Flip both signs.', 'दुवै पदको चिह्न बदल्नुहोस्।', '-2a + 5.', '-2a + 5 हुन्छ।')
    ]
  }),

  // Ch 9.1: Indices Basics
  buildTemplatedLesson({
    id: 'indices-basics',
    chapterId: 9,
    title: { en: 'Base, Exponent & Expanded Form', ne: 'आधार, घाताङ्क र विस्तारित रूप' },
    summary: { en: 'Write repeated multiplication using base and exponent (aⁿ) and evaluate powers.', ne: 'दोहोरिएको गुणनलाई आधार र घाताङ्क (aⁿ) मा लेख्न सिक्नुहोस्।' },
    visualType: 'algebraTiles',
    keyFormulas: ['aⁿ = a × a × ... × a (n times)', 'a = base,  n = exponent (index)'],
    formulaSteps: [
      { label: { en: 'Repeated multiplication', ne: 'दोहोरिएको गुणन' }, math: '2 × 2 × 2 = 2³' },
      { label: { en: 'Identify base & index', ne: 'आधार र घाताङ्क' }, math: 'In 2³: base = 2, index = 3' },
      { label: { en: 'Evaluate power', ne: 'मान निकाल्ने' }, math: '2³ = 2 × 2 × 2 = 8' },
      { label: { en: 'Square & Cube', ne: 'वर्ग र घन' }, math: '3² = 9,   3³ = 27' }
    ],
    story: {
      baseState: { xCoef: 3, constVal: 0, xVal: 2 },
      introTeacher: { en: 'Exponents are a shortcut for repeated multiplication: 2 × 2 × 2 = 2³!', ne: 'घाताङ्क दोहोरिएको गुणन लेख्ने छोटो तरिका हो: 2 × 2 × 2 = 2³!' },
      introStudent: { en: 'Does 2³ equal 2 × 3 = 6?', ne: 'के 2³ बराबर 2 × 3 = 6 हुन्छ?' },
      mistakeStudent: { en: '2 × 3 = 6?', ne: '2 × 3 = 6?' },
      fixTeacher: { en: 'Watch out! 2³ means multiply 2 by itself 3 times: 2 × 2 × 2 = 8!', ne: 'होसियार! 2³ भन्नाले 2 लाई ३ पटक गुणन गर्ने हो: 2 × 2 × 2 = 8!' },
      visualExplain: { en: '3 copies of factor 2 multiplied together give 8.', ne: '2 लाई ३ पटक गुणन गर्दा 8 हुन्छ।' },
      formulaExplain: { en: 'Base is the repeated factor; exponent tells how many times.', ne: 'आधार दोहोरिने संख्या हो; घाताङ्क कति पटक गुणन गर्ने भन्ने हो।' },
      exampleLines: ['3⁴ = 3 × 3 × 3 × 3', '= 81', '5² = 5 × 5 = 25'],
      exampleStudent: { en: '2³ = 8 and 3² = 9! Never multiply base × exponent!', ne: '2³ = 8 र 3² = 9! आधार र घाताङ्क सिधै गुणन गर्नु हुँदैन!' }
    },
    interactiveSpec: {
      instructions: { en: 'Pick base and exponent to compute aⁿ.', ne: 'आधार र घाताङ्क छानेर aⁿ को मान हेर्नुहोस्।' },
      initialState: { xCoef: 3, constVal: 0, xVal: 2 },
      controls: [
        { type: 'range', key: 'xVal', label: { en: 'Base a', ne: 'आधार a' }, min: 2, max: 5, step: 1 },
        { type: 'range', key: 'xCoef', label: { en: 'Power n', ne: 'घाताङ्क n' }, min: 1, max: 4, step: 1 }
      ],
      formatReadout: (s) => [`${s.xVal}^${s.xCoef} = ${Math.pow(s.xVal, s.xCoef)}`, `Base=${s.xVal}, Index=${s.xCoef}`]
    },
    practice: [
      qNum('in1-p1', 'Evaluate: 2⁴', 'मान निकाल्नुहोस्: 2⁴', 16, '2 × 2 × 2 × 2.', '2 × 2 × 2 × 2।', '2 × 2 × 2 × 2 = 16.', '2⁴ = 16 हुन्छ।'),
      qNum('in1-p2', 'In 5³, what is the base?', '5³ मा आधार (base) कति हो?', 5, 'The bottom number is the base.', 'तलको संख्या आधार हो।', 'Base = 5, exponent = 3.', 'आधार = 5 हो।'),
      qNum('in1-p3', 'Evaluate: 3³ - 2²', 'मान निकाल्नुहोस्: 3³ - 2²', 23, '27 - 4.', '27 - 4।', '27 - 4 = 23.', '27 - 4 = 23 हुन्छ।')
    ],
    quiz: [
      qNum('in1-q1', 'Evaluate: 4²', 'मान निकाल्नुहोस्: 4²', 16, '4 × 4.', '4 × 4।', '4 × 4 = 16.', '16 हुन्छ।'),
      qNum('in1-q2', 'Evaluate: 10³', 'मान निकाल्नुहोस्: 10³', 1000, '10 × 10 × 10.', '10 × 10 × 10।', '10³ = 1000.', '1000 हुन्छ।'),
      qMcq('in1-q3', 'Index form of 7 × 7 × 7 × 7 is:', '7 × 7 × 7 × 7 को घाताङ्क रूप कुन हो?', [['7×4', '7×4'], ['4⁷', '4⁷'], ['7⁴', '7⁴'], ['28', '28']], 2, 'Base is 7, repeated 4 times.', 'आधार 7, ४ पटक दोहोरिएको।', '7⁴.', '7⁴ हो।'),
      qNum('in1-q4', 'Evaluate: (-2)²', 'मान निकाल्नुहोस्: (-2)²', 4, '(-2) × (-2).', '(-2) × (-2)।', '(-2) × (-2) = +4.', '+4 हुन्छ।'),
      qNum('in1-q5', 'Evaluate: 5¹', 'मान निकाल्नुहोस्: 5¹', 5, 'Any number to power 1 is itself.', 'घाताङ्क 1 हुँदा त्यही संख्या हुन्छ।', '5¹ = 5.', '5¹ = 5 हुन्छ।')
    ]
  }),

  // Ch 9.2: Laws of Indices
  buildTemplatedLesson({
    id: 'indices-laws',
    chapterId: 9,
    title: { en: 'Laws of Indices', ne: 'घाताङ्कका नियमहरू' },
    summary: { en: 'Apply product, quotient, power, and zero exponent laws accurately.', ne: 'गुणन, भाग, घात र शून्य घाताङ्कका नियम प्रयोग गर्नुहोस्।' },
    visualType: 'algebraTiles',
    keyFormulas: ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ,   a⁰ = 1'],
    formulaSteps: [
      { label: { en: 'Product law (same base)', ne: 'गुणन नियम (समान आधार)' }, math: '2³ × 2² = 2³⁺² = 2⁵' },
      { label: { en: 'Quotient law', ne: 'भाग नियम' }, math: '5⁶ ÷ 5² = 5⁶⁻² = 5⁴' },
      { label: { en: 'Power of a power', ne: 'घातको घात नियम' }, math: '(3²)³ = 3²ˣ³ = 3⁶' },
      { label: { en: 'Zero exponent', ne: 'शून्य घाताङ्क' }, math: 'a⁰ = 1  (for a ≠ 0)' }
    ],
    story: {
      baseState: { xCoef: 4, constVal: 0, xVal: 2 },
      introTeacher: { en: 'With the same base, multiplying powers ADDS exponents: 2³ × 2² = 2⁵!', ne: 'समान आधार हुँदा गुणनमा घाताङ्क जोडिन्छ: 2³ × 2² = 2⁵!' },
      introStudent: { en: 'Wait, what is 7⁰? Is anything to power 0 equal to 0?', ne: '7⁰ कति हुन्छ? के घाताङ्क 0 हुँदा उत्तर 0 हुन्छ?' },
      mistakeStudent: { en: '7⁰ = 0?', ne: '7⁰ = 0?' },
      fixTeacher: { en: 'Since 7² ÷ 7² = 1 and also = 7²⁻² = 7⁰, any nonzero number to power 0 is 1!', ne: '7² ÷ 7² = 1 र 7²⁻² = 7⁰ हुने भएकाले शून्यबाहेक कुनै पनि संख्याको घात 0 बराबर 1 हुन्छ!' },
      visualExplain: { en: 'Write out factors to see why exponents add and subtract.', ne: 'गुणनखण्ड लेखेर घाताङ्क कसरी जोडिन्छ/घट्छ हेर्नुहोस्।' },
      formulaExplain: { en: 'Multiply ⇒ add powers; Divide ⇒ subtract powers; Power of power ⇒ multiply powers.', ne: 'गुणन ⇒ जोड; भाग ⇒ घटाउ; घातको घात ⇒ गुणन।' },
      exampleLines: ['2³ × 2² = 2⁵ = 32', '2⁵ ÷ 2² = 2³ = 8', '9⁰ = 1'],
      exampleStudent: { en: '7⁰ = 1, not 0! That makes total sense now!', ne: '7⁰ = 1 पो हुँदो रहेछ, 0 होइन!' }
    },
    interactiveSpec: {
      instructions: { en: 'Explore Product Law 2ᵐ × 2ⁿ = 2ᵐ⁺ⁿ.', ne: 'गुणन नियम 2ᵐ × 2ⁿ = 2ᵐ⁺ⁿ जाँच्नुहोस्।' },
      initialState: { xCoef: 2, constVal: 3, xVal: 2 },
      controls: [
        { type: 'range', key: 'xCoef', label: { en: 'm', ne: 'm' }, min: 1, max: 4, step: 1 },
        { type: 'range', key: 'constVal', label: { en: 'n', ne: 'n' }, min: 0, max: 4, step: 1 }
      ],
      formatReadout: (s) => {
        const m = s.xCoef;
        const n = Math.max(0, s.constVal);
        return [`2^${m} × 2^${n} = 2^(${m}+${n}) = 2^${m + n}`, `Value = ${Math.pow(2, m + n)}`];
      }
    },
    practice: [
      qNum('in2-p1', 'If 3² × 3⁴ = 3ⁿ, find n.', '3² × 3⁴ = 3ⁿ भए n कति?', 6, 'Add exponents: 2 + 4.', 'घाताङ्क जोड्नुहोस्: 2 + 4।', '2 + 4 = 6.', 'n = 6 हुन्छ।'),
      qNum('in2-p2', 'Evaluate: 99⁰', 'मान निकाल्नुहोस्: 99⁰', 1, 'a⁰ = 1 for a ≠ 0.', 'a⁰ = 1 हुन्छ।', '99⁰ = 1.', '99⁰ = 1 हुन्छ।'),
      qNum('in2-p3', 'If 5⁷ ÷ 5³ = 5ᵏ, find k.', '5⁷ ÷ 5³ = 5ᵏ भए k कति?', 4, 'Subtract exponents: 7 - 3.', 'घाताङ्क घटाउनुहोस्: 7 - 3।', '7 - 3 = 4.', 'k = 4 हुन्छ।')
    ],
    quiz: [
      qMcq('in2-q1', 'Simplify: a⁴ × a³', 'सरल गर्नुहोस्: a⁴ × a³', [['a¹²', 'a¹²'], ['a⁷', 'a⁷'], ['a¹', 'a¹'], ['2a⁷', '2a⁷']], 1, 'Add exponents when multiplying.', 'गुणनमा घाताङ्क जोडिन्छ।', 'a⁴⁺³ = a⁷.', 'a⁷ हुन्छ।'),
      qMcq('in2-q2', 'Simplify: x⁶ ÷ x²', 'सरल गर्नुहोस्: x⁶ ÷ x²', [['x³', 'x³'], ['x⁴', 'x⁴'], ['x⁸', 'x⁸'], ['x¹²', 'x¹²']], 1, 'Subtract exponents when dividing.', 'भागमा घाताङ्क घट्छ।', 'x⁶⁻² = x⁴.', 'x⁴ हुन्छ।'),
      qNum('in2-q3', 'Evaluate: 5⁰ + 3⁰', 'मान निकाल्नुहोस्: 5⁰ + 3⁰', 2, 'Each term equals 1.', 'दुवै पद 1 बराबर छन्।', '1 + 1 = 2.', '1 + 1 = 2 हुन्छ।'),
      qMcq('in2-q4', 'Simplify: (2³)²', 'सरल गर्नुहोस्: (2³)²', [['2⁵', '2⁵'], ['2⁶', '2⁶'], ['2⁹', '2⁹'], ['4⁶', '4⁶']], 1, 'Multiply exponents: 3 × 2.', 'घाताङ्क गुणन गर्नुहोस्: 3 × 2।', '2³ˣ² = 2⁶.', '2⁶ हुन्छ।'),
      qNum('in2-q5', 'Evaluate: 2⁵ ÷ 2²', 'मान निकाल्नुहोस्: 2⁵ ÷ 2²', 8, '2⁵⁻² = 2³.', '2⁵⁻² = 2³।', '2³ = 8.', '2³ = 8 हुन्छ।')
    ]
  })
];
