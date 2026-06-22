import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function streamGemini(prompt) {
  const stream = await ai.models.generateContentStream({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let result = "";

  for await (const chunk of stream) {
    process.stdout.write(chunk.text);
    result += chunk.text;
  }

  console.log();

  return result;
}