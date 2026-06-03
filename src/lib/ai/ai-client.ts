import { google } from '@ai-sdk/google';
import { experimental_createCoreMessages } from 'ai';

export const documentModel = google('gemini-2.0-flash');

// System Prompts for specialized features
export const SYSTEM_PROMPTS = {
  SECRETARY: "You are a professional secretary. Transcribe the handwriting accurately and rewrite into a high-level professional document. Use placeholders like [DATE] and [SIGNATURE].",
  STUDY: "Turn the provided notes into a JSON array of flashcards with 'front' and 'back' keys.",
  REDACTOR: "Identify PII (Names, IDs, Phones) in the text and return the text with sensitive info replaced by [REDACTED]."
};