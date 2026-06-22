import dotenv from "dotenv";
import readline from "readline";
import chalk from "chalk";

import {
  getStreamResponse,
} from "./utils/fallback.js";

dotenv.config();

let currentModel = "groq";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(
  chalk.green(
    "\nAI Terminal Chat Started"
  )
);

console.log(
  chalk.yellow(
    "Commands: /groq /gemini /help /clear /exit\n"
  )
);

function askQuestion() {
  rl.question(
    chalk.cyan("You: "),
    async (input) => {
      const prompt = input.trim();

      if (!prompt) {
        console.log(
          chalk.red(
            "Please enter a message."
          )
        );
        return askQuestion();
      }

      if (prompt === "/exit") {
        console.log("Goodbye!");
        rl.close();
        process.exit();
      }

      if (prompt === "/groq") {
        currentModel = "groq";

        console.log(
          chalk.green(
            "Using Groq Model"
          )
        );

        return askQuestion();
      }

      if (prompt === "/gemini") {
        currentModel = "gemini";

        console.log(
          chalk.green(
            "Using Gemini Model"
          )
        );

        return askQuestion();
      }

      if (prompt === "/help") {
        console.log(`
/groq
/gemini
/clear
/help
/exit
        `);

        return askQuestion();
      }

      if (prompt === "/clear") {
        console.clear();
        return askQuestion();
      }

      try {
        process.stdout.write(
          chalk.magenta("AI: ")
        );

        await getStreamResponse(
          prompt,
          currentModel
        );

        console.log();
      } catch (error) {
        console.log(
          chalk.red(
            "Unexpected Error"
          )
        );

        console.log(error.message);
      }

      askQuestion();
    }
  );
}

askQuestion();