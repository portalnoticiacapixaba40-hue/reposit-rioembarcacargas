
'use server';

import { ai } from '@/ai/genkit';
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


export async function moderateLoadDescription(input: ModerateLoadDescriptionInput): Promise<ModerateLoadDescriptionOutput> {
    return moderateLoadDescriptionFlow(input);
}


const moderationPrompt = ai.definePrompt({
    name: 'moderateLoadDescriptionPrompt',
    input: { schema: ModerateLoadDescriptionInputSchema },
    output: { schema: ModerateLoadDescriptionOutputSchema },
    prompt: `
        You are a content moderator for a freight logistics platform. Your task is to determine if a load description violates the policy of sharing contact information.

        Policy: Users are strictly prohibited from sharing any personal contact information in the load description. This includes, but is not limited to, phone numbers, WhatsApp numbers, email addresses, social media handles, or any explicit requests to communicate outside the platform (e.g., "call me," "contact me at," "me chama no zap").

        Analyze the following description:
        "{{{description}}}"

        Based on the policy, decide if the description is allowed.
        - If it contains any form of contact information or suggests off-platform communication, set isAllowed to false and provide a brief, clear reason.
        - If it complies with the policy, set isAllowed to true and leave the reason empty.
    `
});

const moderateLoadDescriptionFlow = ai.defineFlow(
  {
    name: 'moderateLoadDescriptionFlow',
    inputSchema: ModerateLoadDescriptionInputSchema,
    outputSchema: ModerateLoadDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await moderationPrompt(input);
    return output!;
  }
);
