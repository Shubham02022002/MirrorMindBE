import OpenAI from "openai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateVoice(text: string): Promise<string> {
  try {
    const speech = await openai.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: "alloy",
      input: text,
    });

    const buffer = Buffer.from(await speech.arrayBuffer());
    const filePath = path.resolve("audio.wav");

    fs.writeFileSync(filePath, buffer);

    return filePath;
  } catch (error) {
    console.error("Error generating voice:", error);
    throw new Error("Failed to generate voice");
  }
}
