"use server"

import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export async function processDocument(formData: FormData) {
  try {
    const file = formData.get("file") as File;
    if (!file) throw new Error("No file found");

    // Convert file to base64 for the Vision model
    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    const { text } = await generateText({
      model: google("gemini-1.5-flash"), // Use flash for speed/OCR
      system: `You are an elite Executive Secretary. Transcription & Professional Rewriting specialist.`,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Transcribe this handwriting. If it's a legal note, rewrite it as a formal English contract. Identify PII for redaction.",
            },
            {
              type: "image",
              image: base64,
            },
          ],
        },
      ],
    });

    return { success: true, content: text };
  } catch (error) {
    console.error("AI Error:", error);
    return { success: false, error: "The Secretary couldn't read this scan." };
  }
}