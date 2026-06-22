import { streamGroq } from "../services/groq.js";
import { streamGemini } from "../services/gemini.js";

export async function getStreamResponse(
  prompt,
  model
) {
  try {
    if (model === "groq") {
      return await streamGroq(prompt);
    }

    return await streamGemini(prompt);
  } catch (error) {
    console.log(
      "\nPrimary Model Failed."
    );

    if (model === "groq") {
      console.log(
        "Switching to Gemini..."
      );

      return await streamGemini(prompt);
    }

    console.log(
      "Switching to Groq..."
    );

    return await streamGroq(prompt);
  }
}