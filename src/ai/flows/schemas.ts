
import { z } from 'zod';

export const ModerateLoadDescriptionInputSchema = z.object({
  description: z.string().describe('The load description to be moderated.'),
});
export type ModerateLoadDescriptionInput = z.infer<typeof ModerateLoadDescriptionInputSchema>;

export const ModerateLoadDescriptionOutputSchema = z.object({
  isAllowed: z.boolean().describe('Whether the description is allowed or not.'),
  reason: z.string().optional().describe('The reason why the description is not allowed.'),
});
export type ModerateLoadDescriptionOutput = z.infer<typeof ModerateLoadDescriptionOutputSchema>;
