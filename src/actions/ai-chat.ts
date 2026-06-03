'use server';

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { createStreamableValue } from 'ai/rsc';

export async function chatWithScan(history: any[], documentContent: string) {
  const stream = createStreamableValue('');

  (async () => {
    const { textStream } = await streamText({
      model: google('gemini-2.0-flash'),
      system: `
        You are an AI Document Assistant. 
        The following is the text extracted from a user's handwritten scan:
        ---
        ${documentContent}
        ---
        Instructions:
        1. Answer questions ONLY based on the text above.
        2. If the user asks for the deadline, summary, or specific names, find them in the text.
        3. If the answer isn't in the text, say: "I'm sorry, that information isn't in the notes I scanned."
        4. Keep answers professional and concise.
      `,
      messages: history,
    });

    for await (const delta of textStream) {
      stream.update(delta);
    }

    stream.done();
  })();

  return { output: stream.value };
}