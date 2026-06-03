'use server';

import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

/**
 * AI-Powered PII Redactor
 */
export async function redactPII(content: string) {
  const { text } = await generateText({
    model: google('gemini-2.0-flash'),
    system: "You are a data privacy officer. Identify and redact names, phone numbers, and addresses from the text by replacing them with [REDACTED]. Return only the sanitized text.",
    prompt: content,
  });

  return { success: true, redactedText: text };
}

/**
 * Standard PDF Conversion (Example using a 3rd party like PDF.co)
 */
export async function convertToMarkdown(pdfUrl: string) {
  const response = await fetch('https://api.pdf.co/v1/pdf/convert/to/markdown', {
    method: 'POST',
    headers: { 'x-api-key': process.env.PDFCO_API_KEY!, 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: pdfUrl })
  });
  return response.json();
}