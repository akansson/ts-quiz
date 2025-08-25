"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const questions = [
    { prompt: "Vad heter du?", answer: "Ahmet" },
    { prompt: "Vad är Sveriges huvudstad?", answer: "Stockholm" },
    { prompt: "Vad är 2 + 2?", answer: "4" },
];
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
/* rl.question("Vad heter du? ", (answer) => {
  console.log("Hej " + answer);
  rl.close();
}); */
// Fråga användaren och returnera svaret som Promise<string>
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(question, name) {
    if (name === question.answer) {
        return true;
        // console.log("Rätt svar! Hej " + name);
    }
    else {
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
