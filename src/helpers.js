import readlineSync from "readline-sync";
import greeting from "./cli.js";
import calcPerimeter from "./calc-perimeter.js";

export const generateNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const startGame = (game, title) => {
  const rules = {
    calcMore:
      'Answer "yes" if the first number is greater than the second, otherwise answer "no".',
    calcHalf: "What is the half of the number?",
    calcMinutes: "How many minutes is it?",
    calcPerimeter: "What is the perimeter of the rectangle?",
    calcMultiply: "What is the product of the numbers?",
  };
  console.log("Welcome to the Calculation Trainer!");
  const userName = greeting();
  console.log(rules[title]);

  let i = 3;
  while (i > 0) {
    const { questionLine, correctAnswer } = game();
    const input = readlineSync.question(questionLine);
    console.log("Your answer: ", input);
    if (input !== String(correctAnswer)) {
      console.log(
        `'${input}' is wrong answer ;(. Correct answer was '${correctAnswer}'`,
      );
      console.log(`Let's try again, ${userName}!`);
      break;
    }
    console.log("Correct!");
    i--;

    if (i === 0) {
      console.log(`Congratulations, ${userName}!`);
    }
  }
};
