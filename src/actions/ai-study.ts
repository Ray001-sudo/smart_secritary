// AI Study Logic
'use server';

import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

export async function generateStudyMaterial(content: string) {
  const { object } = await generateObject({
    model: google('gemini-2.0-flash'),
    schema: z.object({
      flashcards: z.array(z.object({
        question: z.string(),
        answer: z.string(),
      })),
      quiz: z.array(z.object({
        q: z.string(),
        options: z.array(z.string()),
        correct: z.number(),
      })),
    }),
    prompt: `Analyze these notes and generate a study set: ${content}`,
  });

  return object;
}
