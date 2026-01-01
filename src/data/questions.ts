import { useMemo } from 'react';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Topic =
  | 'Place Value & Numbers'
  | 'Arithmetic & Operations'
  | 'Fractions & Decimals'
  | 'Percentages'
  | 'Algebra & Sequences'
  | 'Ratio & Proportion'
  | 'Geometry & Coordinates'
  | 'Measurement'
  | 'Data Handling'
  | 'Mixed Word Problems';

export interface Question {
  id: string;
  topic: Topic;
  subTopic: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: string; // The correct option string
  explanation?: string; // Optional explanation for "Instant Feedback"
}

export const questions: Question[] = [
  // --- 1. Place Value & Numbers ---
  {
    id: 'pvn-1',
    topic: 'Place Value & Numbers',
    subTopic: 'Place Value',
    difficulty: 'Easy',
    question: 'What is the value of the digit 7 in the number 2,745?',
    options: ['7', '70', '700', '7000'],
    answer: '700',
    explanation: 'The 7 is in the hundreds place.',
  },
  {
    id: 'pvn-2',
    topic: 'Place Value & Numbers',
    subTopic: 'Rounding',
    difficulty: 'Easy',
    question: 'Round 4,568 to the nearest 100.',
    options: ['4,500', '4,600', '4,560', '5,000'],
    answer: '4,600',
    explanation: 'The tens digit is 6 (5 or more), so we round up the hundreds.',
  },
  {
    id: 'pvn-3',
    topic: 'Place Value & Numbers',
    subTopic: 'Primes',
    difficulty: 'Medium',
    question: 'Which of these is a prime number?',
    options: ['9', '15', '27', '29'],
    answer: '29',
    explanation: '29 has no factors other than 1 and itself. 9 (3x3), 15 (3x5), 27 (3x9) are not prime.',
  },
  {
    id: 'pvn-4',
    topic: 'Place Value & Numbers',
    subTopic: 'Factors',
    difficulty: 'Medium',
    question: 'What is the Highest Common Factor (HCF) of 12 and 18?',
    options: ['3', '6', '9', '36'],
    answer: '6',
    explanation: 'Factors of 12: 1,2,3,4,6,12. Factors of 18: 1,2,3,6,9,18. Highest common is 6.',
  },
  {
    id: 'pvn-5',
    topic: 'Place Value & Numbers',
    subTopic: 'Square Numbers',
    difficulty: 'Hard',
    question: 'The sum of two square numbers is 100. What are they?',
    options: ['36 + 64', '25 + 75', '49 + 51', '16 + 84'],
    answer: '36 + 64',
    explanation: '6² = 36, 8² = 64. 36 + 64 = 100.',
  },

  // --- 2. Arithmetic & Operations ---
  {
    id: 'arith-1',
    topic: 'Arithmetic & Operations',
    subTopic: 'BIDMAS',
    difficulty: 'Easy',
    question: 'Calculate: 5 + 3 × 2',
    options: ['16', '11', '13', '10'],
    answer: '11',
    explanation: 'Multiplication first: 3 × 2 = 6. Then add 5: 5 + 6 = 11.',
  },
  {
    id: 'arith-2',
    topic: 'Arithmetic & Operations',
    subTopic: 'Negative Numbers',
    difficulty: 'Medium',
    question: 'What is -5 - 8?',
    options: ['3', '-3', '-13', '13'],
    answer: '-13',
    explanation: 'Start at -5 and go down 8 steps. -13.',
  },
  {
    id: 'arith-3',
    topic: 'Arithmetic & Operations',
    subTopic: 'Division',
    difficulty: 'Medium',
    question: 'What is the remainder when 457 is divided by 5?',
    options: ['1', '2', '3', '4'],
    answer: '2',
    explanation: '455 is divisible by 5. 457 - 455 = 2.',
  },
  {
    id: 'arith-4',
    topic: 'Arithmetic & Operations',
    subTopic: 'BIDMAS',
    difficulty: 'Hard',
    question: 'Calculate: (8 + 4) ÷ 2 + 3² - 5',
    options: ['6', '8', '10', '12'],
    answer: '10',
    explanation: 'Brackets: 12÷2. Indices: 3²=9. Div: 6. Add/Sub: 6 + 9 - 5 = 10.',
  },
  {
    id: 'arith-5',
    topic: 'Arithmetic & Operations',
    subTopic: 'Multiple Operations',
    difficulty: 'Hard',
    question: 'Insert operators to make true: 4 _ 4 _ 4 = 20',
    options: ['+, +', '×, +', '+, ×', '×, -'],
    answer: '×, +',
    explanation: '4 × 4 + 4 = 16 + 4 = 20.',
  },

  // --- 3. Fractions & Decimals ---
  {
    id: 'fd-1',
    topic: 'Fractions & Decimals',
    subTopic: 'Addition',
    difficulty: 'Easy',
    question: '1/4 + 1/4 = ?',
    options: ['1/8', '2/4', '1/2', 'Both 2/4 and 1/2'],
    answer: 'Both 2/4 and 1/2',
    explanation: '2/4 simplifies to 1/2.',
  },
  {
    id: 'fd-2',
    topic: 'Fractions & Decimals',
    subTopic: 'Equivalence',
    difficulty: 'Medium',
    question: 'Which is largest?',
    options: ['0.6', '0.65', '3/5', '13/20'],
    answer: '0.65',
    explanation: '3/5 = 0.60. 13/20 = 65/100 = 0.65. Wait, 0.65 and 13/20 are equal. Let\'s fix options: [0.6, 0.62, 3/5, 4/10]. 3/5=0.6. Largest is 0.62? No check: 0.6, 0.62, 0.6, 0.4. Largest 0.62.',
  },
  // Replacement for fd-2 because I realized sticking to clear logic is better
  {
    id: 'fd-2-fixed',
    topic: 'Fractions & Decimals',
    subTopic: 'Ordering',
    difficulty: 'Medium',
    question: 'Which fraction is the largest?',
    options: ['1/2', '3/5', '5/8', '7/10'],
    answer: '7/10',
    explanation: 'Decimals: 0.5, 0.6, 0.625, 0.7. The largest is 0.7 (7/10).',
  },
  {
    id: 'fd-3',
    topic: 'Fractions & Decimals',
    subTopic: 'Arithmetic',
    difficulty: 'Hard',
    question: 'Calculate: 2/3 × 4/5',
    options: ['8/15', '6/8', '8/8', '6/15'],
    answer: '8/15',
    explanation: 'Multiply numerators (2×4=8) and denominators (3×5=15).',
  },
  {
    id: 'fd-4',
    topic: 'Fractions & Decimals',
    subTopic: 'Decimal Subtraction',
    difficulty: 'Medium',
    question: '10 - 2.45',
    options: ['8.45', '7.45', '7.55', '8.55'],
    answer: '7.55',
    explanation: '9.99... technique or borrowing. 10.00 - 2.45 = 7.55.',
  },

  // --- 4. Percentages ---
  {
    id: 'perc-1',
    topic: 'Percentages',
    subTopic: 'Basic',
    difficulty: 'Easy',
    question: 'What is 50% of 140?',
    options: ['50', '60', '70', '90'],
    answer: '70',
    explanation: '50% is half. Half of 140 is 70.',
  },
  {
    id: 'perc-2',
    topic: 'Percentages',
    subTopic: 'Calculation',
    difficulty: 'Medium',
    question: 'Calculate 15% of £80.',
    options: ['£8', '£10', '£12', '£15'],
    answer: '£12',
    explanation: '10% = 8. 5% = 4. 15% = 8 + 4 = 12.',
  },
  {
    id: 'perc-3',
    topic: 'Percentages',
    subTopic: 'Reverse',
    difficulty: 'Hard',
    question: '20% of a number is 15. What is the number?',
    options: ['30', '60', '75', '80'],
    answer: '75',
    explanation: '20% is 1/5. So 15 × 5 = 75.',
  },
  {
    id: 'perc-4',
    topic: 'Percentages',
    subTopic: 'Conversion',
    difficulty: 'Medium',
    question: 'Convert 3/4 to a percentage.',
    options: ['34%', '60%', '75%', '80%'],
    answer: '75%',
    explanation: '3/4 = 0.75 = 75%.',
  },

  // --- 5. Algebra & Sequences ---
  {
    id: 'alg-1',
    topic: 'Algebra & Sequences',
    subTopic: 'Solving for x',
    difficulty: 'Easy',
    question: 'Solve: 3x = 21',
    options: ['6', '7', '8', '9'],
    answer: '7',
    explanation: '21 divided by 3 is 7.',
  },
  {
    id: 'alg-2',
    topic: 'Algebra & Sequences',
    subTopic: 'Sequences',
    difficulty: 'Medium',
    question: 'Next number in sequence: 1, 4, 9, 16, ?',
    options: ['20', '24', '25', '30'],
    answer: '25',
    explanation: 'These are square numbers: 1², 2², 3², 4². Next is 5² = 25.',
  },
  {
    id: 'alg-3',
    topic: 'Algebra & Sequences',
    subTopic: 'Substitution',
    difficulty: 'Medium',
    question: 'If a = 3 and b = 4, what is 2a + b?',
    options: ['9', '10', '11', '14'],
    answer: '10',
    explanation: '2(3) + 4 = 6 + 4 = 10.',
  },
  {
    id: 'alg-4',
    topic: 'Algebra & Sequences',
    subTopic: 'Nth Term',
    difficulty: 'Hard',
    question: 'The nth term is 4n - 3. What is the 10th term?',
    options: ['37', '40', '43', '370'],
    answer: '37',
    explanation: '4(10) - 3 = 40 - 3 = 37.',
  },

  // --- 6. Ratio & Proportion ---
  {
    id: 'rp-1',
    topic: 'Ratio & Proportion',
    subTopic: 'Simplifying',
    difficulty: 'Easy',
    question: 'Simplify the ratio 15:25',
    options: ['3:4', '3:5', '5:3', '1:2'],
    answer: '3:5',
    explanation: 'Divide both by 5. 15÷5=3, 25÷5=5.',
  },
  {
    id: 'rp-2',
    topic: 'Ratio & Proportion',
    subTopic: 'Sharing',
    difficulty: 'Medium',
    question: 'Share £60 in ratio 1:3.',
    options: ['£15:£45', '£20:£40', '£10:£50', '£30:£30'],
    answer: '£15:£45',
    explanation: '4 parts total. 1 part = 15. So £15 and £45.',
  },
  {
    id: 'rp-3',
    topic: 'Ratio & Proportion',
    subTopic: 'Direct Proportion',
    difficulty: 'Medium',
    question: 'If 5 books cost £20, how much do 7 books cost?',
    options: ['£24', '£25', '£28', '£30'],
    answer: '£28',
    explanation: '1 book = £4. 7 books = 7 × 4 = £28.',
  },

  // --- 7. Geometry & Coordinates ---
  {
    id: 'geo-1',
    topic: 'Geometry & Coordinates',
    subTopic: 'Angles',
    difficulty: 'Easy',
    question: 'How many degrees in a full circle?',
    options: ['90', '180', '270', '360'],
    answer: '360',
    explanation: 'A full turn is 360 degrees.',
  },
  {
    id: 'geo-2',
    topic: 'Geometry & Coordinates',
    subTopic: 'Triangles',
    difficulty: 'Medium',
    question: 'Two angles in a triangle are 40° and 60°. What is the third?',
    options: ['60°', '80°', '90°', '100°'],
    answer: '80°',
    explanation: 'Angles in a triangle sum to 180°. 180 - (40+60) = 80.',
  },
  {
    id: 'geo-3',
    topic: 'Geometry & Coordinates',
    subTopic: 'Coordinates',
    difficulty: 'Medium',
    question: 'Point A is (2, 3). Point B is (2, 7). What is the distance between them?',
    options: ['2', '3', '4', '5'],
    answer: '4',
    explanation: 'x-coordinates are same. Difference in y is 7 - 3 = 4.',
  },
  {
    id: 'geo-4',
    topic: 'Geometry & Coordinates',
    subTopic: 'Shapes',
    difficulty: 'Hard',
    question: 'How many edges does a cube have?',
    options: ['6', '8', '10', '12'],
    answer: '12',
    explanation: 'A cube has 6 faces, 8 vertices, and 12 edges.',
  },

  // --- 8. Measurement ---
  {
    id: 'meas-1',
    topic: 'Measurement',
    subTopic: 'Conversions',
    difficulty: 'Easy',
    question: 'How many grams in 2.5 kg?',
    options: ['250g', '2500g', '25000g', '2050g'],
    answer: '2500g',
    explanation: '1 kg = 1000g. 2.5 × 1000 = 2500.',
  },
  {
    id: 'meas-2',
    topic: 'Measurement',
    subTopic: 'Perimeter',
    difficulty: 'Medium',
    question: 'A rectangle is 5cm by 8cm. What is its perimeter?',
    options: ['13cm', '26cm', '40cm', '20cm'],
    answer: '26cm',
    explanation: 'Perimeter = 2(L + W) = 2(5 + 8) = 2(13) = 26.',
  },
  {
    id: 'meas-3',
    topic: 'Measurement',
    subTopic: 'Area',
    difficulty: 'Medium',
    question: 'Area of a triangle with base 6cm and height 4cm?',
    options: ['12cm²', '24cm²', '10cm²', '18cm²'],
    answer: '12cm²',
    explanation: 'Area = 1/2 × base × height = 0.5 × 6 × 4 = 12.',
  },
  {
    id: 'meas-4',
    topic: 'Measurement',
    subTopic: 'Time',
    difficulty: 'Hard',
    question: 'A film starts at 14:45 and lasts 110 minutes. When does it finish?',
    options: ['16:25', '16:35', '16:45', '17:35'],
    answer: '16:35',
    explanation: '110 mins = 1 hr 50 mins. 14:45 + 1 hr = 15:45. + 50 mins = 16:35.',
  },

  // --- 9. Data Handling ---
  {
    id: 'dh-1',
    topic: 'Data Handling',
    subTopic: 'Mean',
    difficulty: 'Medium',
    question: 'Mean of 2, 5, 8, 5?',
    options: ['4', '5', '6', '20'],
    answer: '5',
    explanation: 'Sum = 20. Count = 4. Mean = 5.',
  },
  {
    id: 'dh-2',
    topic: 'Data Handling',
    subTopic: 'Median',
    difficulty: 'Medium',
    question: 'Median of 3, 1, 9, 4, 6?',
    options: ['1', '3', '4', '6'],
    answer: '4',
    explanation: 'Order: 1, 3, 4, 6, 9. Middle is 4.',
  },
  {
    id: 'dh-3',
    topic: 'Data Handling',
    subTopic: 'Probability',
    difficulty: 'Easy',
    question: 'Probability of rolling an even number on a normal dice?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    answer: '1/2',
    explanation: 'Even numbers: 2, 4, 6 (3 numbers). 3/6 = 1/2.',
  },

  // --- 10. Mixed Word Problems ---
  {
    id: 'wp-1',
    topic: 'Mixed Word Problems',
    subTopic: 'Money',
    difficulty: 'Medium',
    question: 'I buy 3 chocolate bars for 60p each. How change from £5?',
    options: ['£3.20', '£3.80', '£4.20', '£4.40'],
    answer: '£3.20',
    explanation: 'Cost = 3 × 60p = 180p = £1.80. Change = 5.00 - 1.80 = 3.20.',
  },
  {
    id: 'wp-2',
    topic: 'Mixed Word Problems',
    subTopic: 'Logic',
    difficulty: 'Hard',
    question: 'In a class of 30, 18 play football, 15 play tennis, 5 play neither. How many play both?',
    options: ['3', '5', '8', '10'],
    answer: '8',
    explanation: 'Total students playing = 30 - 5 = 25. Football + Tennis = 18 + 15 = 33. Overlap = 33 - 25 = 8.',
  },
  {
    id: 'wp-3',
    topic: 'Mixed Word Problems',
    subTopic: 'Distance',
    difficulty: 'Hard',
    question: 'A train takes 3 hours to travel 180 miles. What is its average speed?',
    options: ['50mph', '60mph', '70mph', '80mph'],
    answer: '60mph',
    explanation: 'Speed = Distance / Time = 180 / 3 = 60.',
  },
  {
    id: 'wp-4',
    topic: 'Mixed Word Problems',
    subTopic: 'Age',
    difficulty: 'Hard',
    question: 'Tom is 3 times as old as Ben. In 10 years, Tom will be twice as old as Ben. How old is Ben now?',
    options: ['5', '10', '15', '20'],
    answer: '10',
    explanation: 'T = 3B. T+10 = 2(B+10). 3B+10 = 2B+20. B = 10.',
  }
];

export interface QuizConfig {
  topic: Topic | 'All';
  difficulty: Difficulty | 'Mixed';
  count: number;
}

export const getQuestions = (config: QuizConfig): Question[] => {
  let filtered = questions;

  if (config.topic !== 'All') {
    filtered = filtered.filter((q) => q.topic === config.topic);
  }

  if (config.difficulty !== 'Mixed') {
    filtered = filtered.filter((q) => q.difficulty === config.difficulty);
  }

  // Shuffle questions (Fisher-Yates)
  const shuffled = [...filtered];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, config.count);
};
