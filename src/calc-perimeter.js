import { generateNumber } from "./helpers.js";

export default () => {
  const side1 = generateNumber(0, 9);
  const side2 = generateNumber(0, 9);
  return {
    questionLine: `Question: ${side1} ${side2} `,
    correctAnswer: (side1 + side2) * 2,
    title: "calcPerimeter",
  };
};
