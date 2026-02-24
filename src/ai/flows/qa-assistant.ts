'use server';
/**
 * @fileOverview An AI assistant that answers questions about statistics and the ROCE project.
 *
 * - qaAssistant - A function that handles the Q&A process.
 * - QAAssistantInput - The input type for the qaAssistant function.
 * - QAAssistantOutput - The return type for the qaAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QAAssistantInputSchema = z.object({
  question: z.string().describe('The user\'s question.'),
});
export type QAAssistantInput = z.infer<typeof QAAssistantInputSchema>;

const QAAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the user\'s question.'),
});
export type QAAssistantOutput = z.infer<typeof QAAssistantOutputSchema>;

export async function qaAssistant(
  input: QAAssistantInput
): Promise<QAAssistantOutput> {
  return qaAssistantFlow(input);
}

const qaAssistantPrompt = ai.definePrompt({
  name: 'qaAssistantPrompt',
  input: {schema: QAAssistantInputSchema},
  output: {schema: QAAssistantOutputSchema},
  prompt: `Eres un asistente de IA para el Proyecto ROCE (Red de Observatorios de Centros Educativos).
Tu propósito es ayudar a estudiantes y profesores con sus dudas sobre estadística, análisis de datos, y sobre el propio proyecto ROCE.

Contexto del Proyecto ROCE: Es una plataforma donde los alumnos realizan proyectos de estadística con datos reales y anonimizados, colaborando entre centros educativos. Se pueden subir informes (Situaciones de Aprendizaje), compartir datasets, y utilizar herramientas como un asistente de IA para revisar informes.

Responde a la siguiente pregunta de la manera más clara y útil posible para un estudiante. Si la pregunta es sobre estadística, proporciona una explicación sencilla y, si es posible, un ejemplo. Si la pregunta es sobre el proyecto ROCE, utiliza el contexto proporcionado.

Pregunta del usuario:
{{{question}}}`,
});

const qaAssistantFlow = ai.defineFlow(
  {
    name: 'qaAssistantFlow',
    inputSchema: QAAssistantInputSchema,
    outputSchema: QAAssistantOutputSchema,
  },
  async input => {
    const {output} = await qaAssistantPrompt(input);
    return output!;
  }
);
