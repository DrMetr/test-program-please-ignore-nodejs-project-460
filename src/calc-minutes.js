import { generateNumber } from "./helpers.js";

export default () => {
  const hours = generateNumber(1, 12);
  const minutes = generateNumber(0, 59);
  return {
    questionLine: `Question: ${hours} h ${minutes} min `,
    correctAnswer: minutes + hours * 60,
  };
};
