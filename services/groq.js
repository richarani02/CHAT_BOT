import Groq from "groq-sdk";

export async function streamGroq(prompt) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const stream = await groq.chat.completions.create({
    model: "llama3-8b-8192",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    stream: true,
  });

  let fullResponse = "";

  for await (const chunk of stream) {
    const text =
      chunk.choices[0]?.delta?.content || "";

    process.stdout.write(text);

    fullResponse += text;
  }

  console.log();

  return fullResponse;
}