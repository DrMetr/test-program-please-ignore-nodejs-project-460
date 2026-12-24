import { generateNumber } from "./helpers.js";

export default () => {
  const num1 = generateNumber(0, 1000);
  const num2 = generateNumber(0, 1000);
  return {
    questionLine: `Question: ${num1} ${num2} `,
    correctAnswer: num1 > num2 ? "yes" : "no",
  };
};
