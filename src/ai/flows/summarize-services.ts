'use server';

/**
 * @fileOverview Provides a flow to summarize Mufaro Association's services for quick understanding.
 *
 * - summarizeServices - A function that returns a concise summary of the services offered.
 * - SummarizeServicesOutput - The return type for the summarizeServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeServicesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of Mufaro Association services.'),
});
export type SummarizeServicesOutput = z.infer<typeof SummarizeServicesOutputSchema>;

export async function summarizeServices(): Promise<SummarizeServicesOutput> {
  return summarizeServicesFlow();
}

const prompt = ai.definePrompt({
  name: 'summarizeServicesPrompt',
  output: {schema: SummarizeServicesOutputSchema},
  prompt: `Summarize the services offered by Mufaro Association based on the following descriptions:\n\nAdvocacy & Lobby: Championing policy changes and creating supportive environments to ensure youth health services are prioritized and accessible.\nHealth Education: Providing accurate, engaging, and comprehensive information on SRH and general health topics.\nTrainings & Dialogues: Facilitating workshops and safe spaces for open discussion, skill-building, and knowledge exchange.\nEdutainment: Using creative, entertaining media (like drama, music, and digital content) to deliver health messages.\nPsychosocial Support & Referrals: Offering emotional support and connecting youth to specialized professional services when needed.\nMenstrual Health Management: Addressing period poverty, providing education, and promoting dignity through sustainable solutions.\n\nProvide a concise summary that helps visitors quickly understand the organization's services and their focus on youth health and SRH. `,
});

const summarizeServicesFlow = ai.defineFlow(
  {
    name: 'summarizeServicesFlow',
    outputSchema: SummarizeServicesOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
