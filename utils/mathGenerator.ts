import { MathQuestion } from '../types';

export const generateQuestion = (): MathQuestion => {
  const operators = ['+', '-', '×'];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  
  let num1 = 0;
  let num2 = 0;
  let answer = 0;

  // Generate numbers based on operator to ensure integer answers and reasonable difficulty
  switch (operator) {
    case '+':
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 + num2;
      break;
    case '-':
      num1 = Math.floor(Math.random() * 50) + 10; // Ensure first number is big enough
      num2 = Math.floor(Math.random() * (num1 - 1)) + 1; // Ensure positive result
      answer = num1 - num2;
      break;
    case '×':
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 * num2;
      break;
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    text: `${num1} ${operator} ${num2} = ?`,
    answer: answer
  };
};
