import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

interface Question {
  prompt: string;
  answer: string;
}

const questions: Question[] = [
  { prompt: "Vad heter du?", answer: "Ahmet" },
  { prompt: "Vad är Sveriges huvudstad?", answer: "Stockholm" },
  { prompt: "Vad är 2 + 2?", answer: "4" },
];

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/* rl.question("Vad heter du? ", (answer) => {
  console.log("Hej " + answer);
  rl.close();
}); */

// Fråga användaren och returnera svaret som Promise<string>
function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

function checkAnswer(question: Question, name: string) {
  if (name === question.answer) {
    return true;
    // console.log("Rätt svar! Hej " + name);
  } else {
    // console.log("Fel svar. Försök igen.");
    return false;
  }
}

async function main() {
  let score = 0;
  for (const question of questions) {
    const name = await ask(rl, question.prompt);
    if (checkAnswer(question, name)) {
      score++;
    }
    console.log("Din poäng: " + score);
  }
  rl.close();
}

main();
