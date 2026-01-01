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
  answer: string;
  explanation?: string;
}

export const questions: Question[] = [
  // --- 1. Place Value & Numbers (10 Qs) ---
  { id: 'pvn-1', topic: 'Place Value & Numbers', subTopic: 'Place Value', difficulty: 'Easy', question: 'Value of 7 in 2,745?', options: ['7', '70', '700', '7000'], answer: '700', explanation: '7 is in the hundreds place.' },
  { id: 'pvn-2', topic: 'Place Value & Numbers', subTopic: 'Rounding', difficulty: 'Easy', question: 'Round 4,568 to nearest 100.', options: ['4,500', '4,600', '4,560', '5,000'], answer: '4,600', explanation: 'Tens digit is 6, round up.' },
  { id: 'pvn-3', topic: 'Place Value & Numbers', subTopic: 'Primes', difficulty: 'Medium', question: 'Which is prime?', options: ['9', '15', '27', '29'], answer: '29', explanation: '29 has only factors 1 and 29.' },
  { id: 'pvn-4', topic: 'Place Value & Numbers', subTopic: 'Factors', difficulty: 'Medium', question: 'HCF of 12 and 18?', options: ['3', '6', '9', '36'], answer: '6', explanation: 'Factors of 12: 1,2,3,4,6,12. 18: 1,2,3,6,9,18.' },
  { id: 'pvn-5', topic: 'Place Value & Numbers', subTopic: 'Square Numbers', difficulty: 'Hard', question: 'Sum of two squares is 100. Which ones?', options: ['36+64', '25+75', '49+51', '16+84'], answer: '36+64', explanation: '6^2 + 8^2 = 36 + 64 = 100.' },
  { id: 'pvn-6', topic: 'Place Value & Numbers', subTopic: 'Roman Numerals', difficulty: 'Easy', question: 'What is XIV?', options: ['14', '16', '24', '4'], answer: '14', explanation: 'X=10, IV=4.' },
  { id: 'pvn-7', topic: 'Place Value & Numbers', subTopic: 'Multiples', difficulty: 'Easy', question: 'First 3 multiples of 7?', options: ['7,14,21', '1,7,14', '7,17,27', '7,14,28'], answer: '7,14,21', explanation: '7x1, 7x2, 7x3.' },
  { id: 'pvn-8', topic: 'Place Value & Numbers', subTopic: 'Negative', difficulty: 'Medium', question: 'Which is coldest?', options: ['-2°C', '-5°C', '0°C', '-1°C'], answer: '-5°C', explanation: '-5 is the lowest number.' },
  { id: 'pvn-9', topic: 'Place Value & Numbers', subTopic: 'Rounding', difficulty: 'Medium', question: 'Round 12.56 to 1 decimal place.', options: ['12.5', '12.6', '13.0', '12.56'], answer: '12.6', explanation: 'Second decimal is 6, round up.' },
  { id: 'pvn-10', topic: 'Place Value & Numbers', subTopic: 'Operations', difficulty: 'Hard', question: 'Product of first 3 prime numbers?', options: ['6', '30', '10', '15'], answer: '30', explanation: 'Primes: 2, 3, 5. Product: 2x3x5 = 30.' },

  // --- 2. Arithmetic & Operations (10 Qs) ---
  { id: 'arith-1', topic: 'Arithmetic & Operations', subTopic: 'BIDMAS', difficulty: 'Easy', question: '5 + 3 × 2', options: ['16', '11', '13', '10'], answer: '11', explanation: '3x2=6, 5+6=11.' },
  { id: 'arith-2', topic: 'Arithmetic & Operations', subTopic: 'Negative', difficulty: 'Medium', question: '-5 - 8', options: ['3', '-3', '-13', '13'], answer: '-13', explanation: 'Down 8 from -5 is -13.' },
  { id: 'arith-3', topic: 'Arithmetic & Operations', subTopic: 'Division', difficulty: 'Medium', question: 'Remainder of 457 ÷ 5?', options: ['1', '2', '3', '4'], answer: '2', explanation: 'Ends in 7, so remainder 2.' },
  { id: 'arith-4', topic: 'Arithmetic & Operations', subTopic: 'BIDMAS', difficulty: 'Hard', question: '(8 + 4) ÷ 2 + 3² - 5', options: ['6', '8', '10', '12'], answer: '10', explanation: '12/2 + 9 - 5 = 6 + 9 - 5 = 10.' },
  { id: 'arith-5', topic: 'Arithmetic & Operations', subTopic: 'Logic', difficulty: 'Hard', question: '4 _ 4 _ 4 = 20', options: ['+, +', '×, +', '+, ×', '×, -'], answer: '×, +', explanation: '4x4+4 = 20.' },
  { id: 'arith-6', topic: 'Arithmetic & Operations', subTopic: 'Addition', difficulty: 'Easy', question: 'Sum of 125 and 375?', options: ['400', '450', '500', '600'], answer: '500', explanation: '100+300=400, 25+75=100. Total 500.' },
  { id: 'arith-7', topic: 'Arithmetic & Operations', subTopic: 'Subtraction', difficulty: 'Easy', question: '1000 - 456', options: ['544', '554', '644', '444'], answer: '544', explanation: 'Use column subtraction.' },
  { id: 'arith-8', topic: 'Arithmetic & Operations', subTopic: 'Multiplication', difficulty: 'Medium', question: '25 × 16', options: ['300', '350', '400', '450'], answer: '400', explanation: '25x4=100. 100x4=400.' },
  { id: 'arith-9', topic: 'Arithmetic & Operations', subTopic: 'Division', difficulty: 'Hard', question: 'How many 8s in 3200?', options: ['40', '400', '4000', '4'], answer: '400', explanation: '32/8 = 4. Add zeros -> 400.' },
  { id: 'arith-10', topic: 'Arithmetic & Operations', subTopic: 'BIDMAS', difficulty: 'Medium', question: '10 - 2 + 5', options: ['3', '13', '12', '7'], answer: '13', explanation: 'Left to right: 8 + 5 = 13.' },

  // --- 3. Fractions & Decimals (10 Qs) ---
  { id: 'fd-1', topic: 'Fractions & Decimals', subTopic: 'Addition', difficulty: 'Easy', question: '1/4 + 1/4', options: ['1/8', '2/4', '1/2', '2/8'], answer: '1/2', explanation: '2/4 simplifies to 1/2.' },
  { id: 'fd-2', topic: 'Fractions & Decimals', subTopic: 'Ordering', difficulty: 'Medium', question: 'Largest?', options: ['1/2', '3/5', '5/8', '7/10'], answer: '7/10', explanation: '0.5, 0.6, 0.625, 0.7.' },
  { id: 'fd-3', topic: 'Fractions & Decimals', subTopic: 'Multiplication', difficulty: 'Hard', question: '2/3 × 4/5', options: ['8/15', '6/8', '8/8', '6/15'], answer: '8/15', explanation: '2x4=8, 3x5=15.' },
  { id: 'fd-4', topic: 'Fractions & Decimals', subTopic: 'Subtraction', difficulty: 'Medium', question: '10 - 2.45', options: ['7.55', '8.55', '7.45', '8.45'], answer: '7.55', explanation: '10.00 - 2.45 = 7.55.' },
  { id: 'fd-5', topic: 'Fractions & Decimals', subTopic: 'Equivalence', difficulty: 'Easy', question: 'Which is 0.5?', options: ['1/5', '5/10', '1/50', '5/100'], answer: '5/10', explanation: '5/10 = 1/2 = 0.5.' },
  { id: 'fd-6', topic: 'Fractions & Decimals', subTopic: 'Convert', difficulty: 'Easy', question: '0.25 as fraction?', options: ['1/5', '1/4', '1/3', '1/25'], answer: '1/4', explanation: '25/100 = 1/4.' },
  { id: 'fd-7', topic: 'Fractions & Decimals', subTopic: 'Addition', difficulty: 'Medium', question: '1/3 + 1/6', options: ['2/9', '1/2', '2/6', '5/6'], answer: '1/2', explanation: '2/6 + 1/6 = 3/6 = 1/2.' },
  { id: 'fd-8', topic: 'Fractions & Decimals', subTopic: 'Of Amount', difficulty: 'Medium', question: '3/4 of 24', options: ['12', '16', '18', '20'], answer: '18', explanation: '24/4 = 6. 6x3 = 18.' },
  { id: 'fd-9', topic: 'Fractions & Decimals', subTopic: 'Division', difficulty: 'Hard', question: '1/2 ÷ 1/4', options: ['1/8', '2', '1', '1/2'], answer: '2', explanation: '1/2 x 4/1 = 4/2 = 2.' },
  { id: 'fd-10', topic: 'Fractions & Decimals', subTopic: 'Decimals', difficulty: 'Medium', question: '2.5 x 4', options: ['8', '9', '10', '100'], answer: '10', explanation: 'Double 2.5 is 5. Double again is 10.' },

  // --- 4. Percentages (10 Qs) ---
  { id: 'perc-1', topic: 'Percentages', subTopic: 'Basic', difficulty: 'Easy', question: '50% of 140', options: ['50', '60', '70', '90'], answer: '70', explanation: 'Half of 140.' },
  { id: 'perc-2', topic: 'Percentages', subTopic: 'Calc', difficulty: 'Medium', question: '15% of £80', options: ['£8', '£10', '£12', '£15'], answer: '£12', explanation: '10% is 8. 5% is 4. Total 12.' },
  { id: 'perc-3', topic: 'Percentages', subTopic: 'Reverse', difficulty: 'Hard', question: '20% of x is 15. x?', options: ['30', '60', '75', '80'], answer: '75', explanation: '15 x 5 = 75.' },
  { id: 'perc-4', topic: 'Percentages', subTopic: 'Convert', difficulty: 'Medium', question: '3/4 as %', options: ['34%', '60%', '75%', '80%'], answer: '75%', explanation: '0.75.' },
  { id: 'perc-5', topic: 'Percentages', subTopic: 'Basic', difficulty: 'Easy', question: '10% of 500', options: ['5', '10', '50', '55'], answer: '50', explanation: '500/10 = 50.' },
  { id: 'perc-6', topic: 'Percentages', subTopic: 'Basic', difficulty: 'Easy', question: '25% of 40', options: ['10', '20', '4', '25'], answer: '10', explanation: 'Quarter of 40.' },
  { id: 'perc-7', topic: 'Percentages', subTopic: 'Increase', difficulty: 'Hard', question: 'Increase £50 by 10%', options: ['£51', '£55', '£60', '£45'], answer: '£55', explanation: '10% is 5. 50+5=55.' },
  { id: 'perc-8', topic: 'Percentages', subTopic: 'Decrease', difficulty: 'Hard', question: 'Decrease £40 by 20%', options: ['£32', '£30', '£20', '£38'], answer: '£32', explanation: '10% is 4, 20% is 8. 40-8=32.' },
  { id: 'perc-9', topic: 'Percentages', subTopic: 'Convert', difficulty: 'Medium', question: '0.05 as %', options: ['5%', '50%', '0.5%', '500%'], answer: '5%', explanation: '5/100.' },
  { id: 'perc-10', topic: 'Percentages', subTopic: 'Word', difficulty: 'Medium', question: '70% pass a test. 30 fail. How many total?', options: ['70', '100', '300', '130'], answer: '100', explanation: '30 fail = 30%. So 1%=1. 100%=100.' },

  // --- 5. Algebra & Sequences (10 Qs) ---
  { id: 'alg-1', topic: 'Algebra & Sequences', subTopic: 'Solve', difficulty: 'Easy', question: '3x = 21', options: ['7', '6', '8', '9'], answer: '7', explanation: '21/3.' },
  { id: 'alg-2', topic: 'Algebra & Sequences', subTopic: 'Seq', difficulty: 'Medium', question: '1, 4, 9, 16, ?', options: ['20', '24', '25', '30'], answer: '25', explanation: 'Squares.' },
  { id: 'alg-3', topic: 'Algebra & Sequences', subTopic: 'Subst', difficulty: 'Medium', question: 'a=3, b=4. 2a+b?', options: ['10', '9', '11', '14'], answer: '10', explanation: '6+4.' },
  { id: 'alg-4', topic: 'Algebra & Sequences', subTopic: 'Nth', difficulty: 'Hard', question: 'nth term 4n-3. 10th?', options: ['37', '40', '43', '370'], answer: '37', explanation: '40-3.' },
  { id: 'alg-5', topic: 'Algebra & Sequences', subTopic: 'Solve', difficulty: 'Easy', question: 'x + 5 = 12', options: ['6', '7', '8', '17'], answer: '7', explanation: '12-5.' },
  { id: 'alg-6', topic: 'Algebra & Sequences', subTopic: 'Expand', difficulty: 'Medium', question: 'Expand 3(x+4)', options: ['3x+4', '3x+12', 'x+12', '3x+7'], answer: '3x+12', explanation: '3*x + 3*4.' },
  { id: 'alg-7', topic: 'Algebra & Sequences', subTopic: 'Seq', difficulty: 'Easy', question: '2, 4, 6, 8, ?', options: ['9', '10', '11', '12'], answer: '10', explanation: '+2.' },
  { id: 'alg-8', topic: 'Algebra & Sequences', subTopic: 'Factorise', difficulty: 'Hard', question: 'Factorise 6x + 9', options: ['3(2x+3)', '3(2x+9)', '6(x+1.5)', 'x(6+9)'], answer: '3(2x+3)', explanation: 'Divide by 3.' },
  { id: 'alg-9', topic: 'Algebra & Sequences', subTopic: 'Solve', difficulty: 'Hard', question: '2x + 1 = x + 6', options: ['2', '3', '4', '5'], answer: '5', explanation: 'x = 5.' },
  { id: 'alg-10', topic: 'Algebra & Sequences', subTopic: 'Formulas', difficulty: 'Medium', question: 'Perimeter of square side x?', options: ['x^2', '4x', '2x', 'x+4'], answer: '4x', explanation: '4 sides.' },

  // --- 6. Ratio & Proportion (10 Qs) ---
  { id: 'rp-1', topic: 'Ratio & Proportion', subTopic: 'Simplify', difficulty: 'Easy', question: '15:25', options: ['3:5', '3:4', '5:3', '1:2'], answer: '3:5', explanation: 'Divide by 5.' },
  { id: 'rp-2', topic: 'Ratio & Proportion', subTopic: 'Share', difficulty: 'Medium', question: 'Share £60 in 1:3', options: ['£15:£45', '£20:£40', '£10:£50', '£30:£30'], answer: '£15:£45', explanation: '15 and 45.' },
  { id: 'rp-3', topic: 'Ratio & Proportion', subTopic: 'Direct', difficulty: 'Medium', question: '5 books £20. 7 books?', options: ['£28', '£24', '£25', '£30'], answer: '£28', explanation: '4 each x 7.' },
  { id: 'rp-4', topic: 'Ratio & Proportion', subTopic: 'Simplify', difficulty: 'Easy', question: '8:4', options: ['2:1', '1:2', '4:2', '8:1'], answer: '2:1', explanation: 'Divide by 4.' },
  { id: 'rp-5', topic: 'Ratio & Proportion', subTopic: 'Inverse', difficulty: 'Hard', question: '3 men take 4 days. 6 men?', options: ['2 days', '8 days', '1 day', '3 days'], answer: '2 days', explanation: 'Double men, half time.' },
  { id: 'rp-6', topic: 'Ratio & Proportion', subTopic: 'Scale', difficulty: 'Hard', question: '1cm : 1km. 5cm is?', options: ['500m', '5km', '50km', '500km'], answer: '5km', explanation: '5 x 1km.' },
  { id: 'rp-7', topic: 'Ratio & Proportion', subTopic: 'Recipes', difficulty: 'Medium', question: 'Cake for 4 needs 100g sugar. For 2?', options: ['25g', '50g', '75g', '200g'], answer: '50g', explanation: 'Half.' },
  { id: 'rp-8', topic: 'Ratio & Proportion', subTopic: 'Calculations', difficulty: 'Easy', question: 'Ratio of 1 hour to 30 mins?', options: ['1:2', '2:1', '1:30', '30:1'], answer: '2:1', explanation: '60:30.' },
  { id: 'rp-9', topic: 'Ratio & Proportion', subTopic: 'Share', difficulty: 'Hard', question: 'Share 20 in 2:3:5', options: ['4:6:10', '2:3:15', '4:5:11', '2:3:5'], answer: '4:6:10', explanation: '10 parts. 1 part=2.' },
  { id: 'rp-10', topic: 'Ratio & Proportion', subTopic: 'Fraction', difficulty: 'Medium', question: 'Ratio 1:3 as fraction?', options: ['1/3', '1/4', '3/4', '3/1'], answer: '1/4', explanation: '1 out of 4 parts.' },

  // --- 7. Geometry & Coordinates (10 Qs) ---
  { id: 'geo-1', topic: 'Geometry & Coordinates', subTopic: 'Angles', difficulty: 'Easy', question: 'Degrees in circle?', options: ['360', '180', '90', '270'], answer: '360', explanation: 'Full turn.' },
  { id: 'geo-2', topic: 'Geometry & Coordinates', subTopic: 'Triangles', difficulty: 'Medium', question: 'Angles 40, 60. Third?', options: ['80', '60', '90', '100'], answer: '80', explanation: '180 total.' },
  { id: 'geo-3', topic: 'Geometry & Coordinates', subTopic: 'Coord', difficulty: 'Medium', question: 'Dist (2,3) to (2,7)?', options: ['4', '3', '5', '2'], answer: '4', explanation: '7-3.' },
  { id: 'geo-4', topic: 'Geometry & Coordinates', subTopic: 'Shapes', difficulty: 'Hard', question: 'Edges on cube?', options: ['12', '8', '6', '10'], answer: '12', explanation: '12 edges.' },
  { id: 'geo-5', topic: 'Geometry & Coordinates', subTopic: 'Types', difficulty: 'Easy', question: 'Angle < 90?', options: ['Acute', 'Obtuse', 'Right', 'Reflex'], answer: 'Acute', explanation: 'Sharp angle.' },
  { id: 'geo-6', topic: 'Geometry & Coordinates', subTopic: 'Area', difficulty: 'Medium', question: 'Area 5x5 square?', options: ['25', '20', '10', '15'], answer: '25', explanation: 'Side x Side.' },
  { id: 'geo-7', topic: 'Geometry & Coordinates', subTopic: 'Quadrilaterals', difficulty: 'Hard', question: 'Shape with one pair parallel sides?', options: ['Trapezium', 'Parallelogram', 'Rhombus', 'Kite'], answer: 'Trapezium', explanation: 'Only one pair.' },
  { id: 'geo-8', topic: 'Geometry & Coordinates', subTopic: 'Symmetry', difficulty: 'Medium', question: 'Lines of symmetry in rectangle?', options: ['2', '4', '1', '0'], answer: '2', explanation: 'Vertical and Horizontal.' },
  { id: 'geo-9', topic: 'Geometry & Coordinates', subTopic: 'Coordinates', difficulty: 'Hard', question: 'Midpoint of (0,0) and (4,4)?', options: ['(2,2)', '(1,1)', '(2,1)', '(4,2)'], answer: '(2,2)', explanation: 'Halfway.' },
  { id: 'geo-10', topic: 'Geometry & Coordinates', subTopic: 'Angles', difficulty: 'Medium', question: 'Angle on straight line?', options: ['180', '90', '360', '270'], answer: '180', explanation: 'Half turn.' },

  // --- 8. Measurement (10 Qs) ---
  { id: 'meas-1', topic: 'Measurement', subTopic: 'Convert', difficulty: 'Easy', question: 'Grams in 2.5kg?', options: ['2500g', '250g', '2050g', '25000g'], answer: '2500g', explanation: 'x1000.' },
  { id: 'meas-2', topic: 'Measurement', subTopic: 'Perim', difficulty: 'Medium', question: 'Rect 5x8 perimeter?', options: ['26', '13', '40', '20'], answer: '26', explanation: '2(5+8).' },
  { id: 'meas-3', topic: 'Measurement', subTopic: 'Area', difficulty: 'Medium', question: 'Tri base 6 height 4 area?', options: ['12', '24', '10', '18'], answer: '12', explanation: 'Half base x height.' },
  { id: 'meas-4', topic: 'Measurement', subTopic: 'Time', difficulty: 'Hard', question: '14:45 + 110 mins?', options: ['16:35', '16:25', '16:45', '17:35'], answer: '16:35', explanation: '1h 50m.' },
  { id: 'meas-5', topic: 'Measurement', subTopic: 'Length', difficulty: 'Easy', question: 'cm in 1m?', options: ['100', '10', '1000', '50'], answer: '100', explanation: 'Centi means 100.' },
  { id: 'meas-6', topic: 'Measurement', subTopic: 'Volume', difficulty: 'Medium', question: 'Vol of 2x3x4 cuboid?', options: ['24', '18', '9', '12'], answer: '24', explanation: 'Multiply dims.' },
  { id: 'meas-7', topic: 'Measurement', subTopic: 'Mass', difficulty: 'Medium', question: '500g + 1.2kg in kg?', options: ['1.7kg', '1.5kg', '0.7kg', '2.2kg'], answer: '1.7kg', explanation: '0.5 + 1.2.' },
  { id: 'meas-8', topic: 'Measurement', subTopic: 'Money', difficulty: 'Easy', question: 'Pence in £2.05?', options: ['205', '250', '25', '2005'], answer: '205', explanation: 'x100.' },
  { id: 'meas-9', topic: 'Measurement', subTopic: 'Time', difficulty: 'Easy', question: 'Mins in 1.5 hours?', options: ['90', '60', '100', '150'], answer: '90', explanation: '60 + 30.' },
  { id: 'meas-10', topic: 'Measurement', subTopic: 'Area', difficulty: 'Hard', question: 'Area 10m x 10m square?', options: ['100m²', '20m²', '40m', '1000cm²'], answer: '100m²', explanation: '10x10.' },

  // --- 9. Data Handling (10 Qs) ---
  { id: 'dh-1', topic: 'Data Handling', subTopic: 'Mean', difficulty: 'Medium', question: 'Mean of 2, 5, 8, 5?', options: ['5', '4', '6', '20'], answer: '5', explanation: 'Sum 20 / 4.' },
  { id: 'dh-2', topic: 'Data Handling', subTopic: 'Median', difficulty: 'Medium', question: 'Median 3, 1, 9, 4, 6?', options: ['4', '1', '3', '6'], answer: '4', explanation: 'Order 1,3,4,6,9.' },
  { id: 'dh-3', topic: 'Data Handling', subTopic: 'Prob', difficulty: 'Easy', question: 'Even on dice?', options: ['1/2', '1/3', '1/6', '2/3'], answer: '1/2', explanation: '3 evens.' },
  { id: 'dh-4', topic: 'Data Handling', subTopic: 'Mode', difficulty: 'Easy', question: 'Mode of 1, 2, 2, 3?', options: ['2', '1', '3', '2.5'], answer: '2', explanation: 'Most common.' },
  { id: 'dh-5', topic: 'Data Handling', subTopic: 'Range', difficulty: 'Medium', question: 'Range 2 to 10?', options: ['8', '12', '5', '10'], answer: '8', explanation: 'High - Low.' },
  { id: 'dh-6', topic: 'Data Handling', subTopic: 'Prob', difficulty: 'Hard', question: 'Prob picking Red (3 Red, 7 Blue)?', options: ['3/10', '7/10', '3/7', '1/3'], answer: '3/10', explanation: '3 out of 10 total.' },
  { id: 'dh-7', topic: 'Data Handling', subTopic: 'Tally', difficulty: 'Easy', question: 'What is |||?', options: ['3', '4', '5', '2'], answer: '3', explanation: 'Count marks.' },
  { id: 'dh-8', topic: 'Data Handling', subTopic: 'Charts', difficulty: 'Medium', question: 'Full pie chart degrees?', options: ['360', '180', '100', '90'], answer: '360', explanation: 'Circle.' },
  { id: 'dh-9', topic: 'Data Handling', subTopic: 'Mean', difficulty: 'Hard', question: 'Mean of 10, 20, 30?', options: ['20', '30', '10', '60'], answer: '20', explanation: '60/3.' },
  { id: 'dh-10', topic: 'Data Handling', subTopic: 'Prob', difficulty: 'Easy', question: 'Prob of tails?', options: ['1/2', '1/4', '1', '0'], answer: '1/2', explanation: 'Heads or Tails.' },

  // --- 10. Mixed Word Problems (10 Qs) ---
  { id: 'wp-1', topic: 'Mixed Word Problems', subTopic: 'Money', difficulty: 'Medium', question: '3 bars @ 60p. Change from £5?', options: ['£3.20', '£3.80', '£4.20', '£2.80'], answer: '£3.20', explanation: 'Cost 1.80.' },
  { id: 'wp-2', topic: 'Mixed Word Problems', subTopic: 'Sets', difficulty: 'Hard', question: 'Class 30. 18 FB, 15 Tennis, 5 None. Both?', options: ['8', '5', '10', '3'], answer: '8', explanation: '33 - 25 = 8.' },
  { id: 'wp-3', topic: 'Mixed Word Problems', subTopic: 'Speed', difficulty: 'Hard', question: '180 miles in 3 hrs. Speed?', options: ['60mph', '50mph', '70mph', '80mph'], answer: '60mph', explanation: '180/3.' },
  { id: 'wp-4', topic: 'Mixed Word Problems', subTopic: 'Age', difficulty: 'Hard', question: 'Tom 3x Ben. +10y, Tom 2x Ben. Ben now?', options: ['10', '5', '15', '20'], answer: '10', explanation: 'T=30, B=10.' },
  { id: 'wp-5', topic: 'Mixed Word Problems', subTopic: 'Logic', difficulty: 'Medium', question: 'Double 7, add 6, divide by 2.', options: ['10', '7', '13', '20'], answer: '10', explanation: '14+6=20. 20/2=10.' },
  { id: 'wp-6', topic: 'Mixed Word Problems', subTopic: 'Money', difficulty: 'Easy', question: 'Cost of 5 pens @ 20p?', options: ['£1', '£1.20', '80p', '£2'], answer: '£1', explanation: '100p = £1.' },
  { id: 'wp-7', topic: 'Mixed Word Problems', subTopic: 'Time', difficulty: 'Medium', question: 'Bus leaves 10:15, takes 45m. Arrives?', options: ['11:00', '10:55', '11:15', '11:30'], answer: '11:00', explanation: 'Top of hour.' },
  { id: 'wp-8', topic: 'Mixed Word Problems', subTopic: 'Capacity', difficulty: 'Hard', question: '300ml cups. How many from 1.5L?', options: ['5', '3', '4', '6'], answer: '5', explanation: '1500/300.' },
  { id: 'wp-9', topic: 'Mixed Word Problems', subTopic: 'Logic', difficulty: 'Hard', question: 'Train has 10 carriages, each 50 seats. 80% full. People?', options: ['400', '500', '450', '350'], answer: '400', explanation: '500 seats. 0.8 x 500 = 400.' },
  { id: 'wp-10', topic: 'Mixed Word Problems', subTopic: 'Distance', difficulty: 'Medium', question: 'Walk 1km in 10 mins. Speed km/h?', options: ['6km/h', '10km/h', '1km/h', '5km/h'], answer: '6km/h', explanation: '10m is 1/6 hour. 1 x 6 = 6.' }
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
