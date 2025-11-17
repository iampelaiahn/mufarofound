'use server';

/**
 * @fileOverview Provides a flow to summarize Mufaro Association's mission.
 *
 * - summarizeMission - A function that returns a concise summary of the organization's mission.
 * - SummarizeMissionInput - The input type for the summarizeMission function (currently empty).
 * - SummarizeMissionOutput - The return type for the summarizeMission function, containing the mission summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMissionInputSchema = z.object({});
export type SummarizeMissionInput = z.infer<typeof SummarizeMissionInputSchema>;

const SummarizeMissionOutputSchema = z.object({
  missionSummary: z.string().describe('A concise summary of Mufaro Association\'s mission.'),
});
export type SummarizeMissionOutput = z.infer<typeof SummarizeMissionOutputSchema>;

export async function summarizeMission(input: SummarizeMissionInput): Promise<SummarizeMissionOutput> {
  return summarizeMissionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeMissionPrompt',
  input: {schema: SummarizeMissionInputSchema},
  output: {schema: SummarizeMissionOutputSchema},
  prompt: `You are an AI assistant providing a concise summary of the Mufaro Association\'s mission.

  The Mufaro Association is committed to accelerating the uptake of young people\'s Mental Health and SRH (Sexual and Reproductive Health) Services in Zimbabwe and beyond. Their vision is a community where every young person has access to essential health and support services, bridging the gap in SRH and mental health provision.

  Provide a summary of the mission in 30 words or less.
  `,
});

const summarizeMissionFlow = ai.defineFlow(
  {
    name: 'summarizeMissionFlow',
    inputSchema: SummarizeMissionInputSchema,
    outputSchema: SummarizeMissionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
