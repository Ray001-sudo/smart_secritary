import { z } from 'zod';

export const documentSchema = z.object({
  content: z.string().min(1, "Document content is required"),
  tone: z.enum(['Formal', 'Legal', 'Academic', 'Casual']),
  targetLanguage: z.string().default('English'),
});

export const flashcardSchema = z.array(z.object({
  front: z.string().min(1),
  back: z.string().min(1),
}));

export type DocumentInput = z.infer<typeof documentSchema>;