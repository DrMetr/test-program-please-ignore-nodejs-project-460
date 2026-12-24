import { generateNumber } from "./helpers.js";

export default () => {
  const num = generateNumber(1, 12);
  return {
    questionLine: `Question: ${num * 2}`,
    correctAnswer: num,
  };
};
