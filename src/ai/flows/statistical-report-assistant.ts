'use server';
/**
 * @fileOverview An AI assistant that provides structural suggestions and preliminary feedback
 *               on student statistical reports.
 *
 * - statisticalReportAssistant - A function that handles the report analysis process.
 * - StatisticalReportAssistantInput - The input type for the statisticalReportAssistant function.
 * - StatisticalReportAssistantOutput - The return type for the statisticalReportAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StatisticalReportAssistantInputSchema = z.object({
  reportContent: z
    .string()
    .describe('The full content of the student statistical report.'),
});
export type StatisticalReportAssistantInput = z.infer<
  typeof StatisticalReportAssistantInputSchema
>;

const StatisticalReportAssistantOutputSchema = z.object({
  structuralSuggestions: z
    .array(z.string())
    .describe('A list of suggestions to improve the report\'s structure.'),
  preliminaryFeedback: z
    .string()
    .describe('Overall preliminary feedback on the report\'s content and presentation.'),
  missingSections: z
    .array(z.string())
    .describe('A list of common statistical report sections that appear to be missing.'),
});
export type StatisticalReportAssistantOutput = z.infer<
  typeof StatisticalReportAssistantOutputSchema
>;

export async function statisticalReportAssistant(
  input: StatisticalReportAssistantInput
): Promise<StatisticalReportAssistantOutput> {
  return statisticalReportAssistantFlow(input);
}

const statisticalReportAssistantPrompt = ai.definePrompt({
  name: 'statisticalReportAssistantPrompt',
  input: {schema: StatisticalReportAssistantInputSchema},
  output: {schema: StatisticalReportAssistantOutputSchema},
  prompt: `You are an AI assistant designed to help students improve their statistical reports.
Your goal is to provide constructive structural suggestions and preliminary feedback on the provided report content.
Identify any common sections that might be missing in a typical statistical report (e.g., Introduction, Methodology, Results, Discussion, Conclusion, References).

Analyze the following statistical report and provide:
1.  Structural suggestions to improve its organization and flow.
2.  Overall preliminary feedback on its content, clarity, and presentation.
3.  A list of any common statistical report sections that seem to be missing or underdeveloped.

Statistical Report Content:
{{{reportContent}}}`,
});

const statisticalReportAssistantFlow = ai.defineFlow(
  {
    name: 'statisticalReportAssistantFlow',
    inputSchema: StatisticalReportAssistantInputSchema,
    outputSchema: StatisticalReportAssistantOutputSchema,
  },
  async input => {
    const {output} = await statisticalReportAssistantPrompt(input);
    return output!;
  }
);
