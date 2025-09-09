'use server';
/**
 * @fileOverview AI-powered elective recommendation flow.
 *
 * - recommendElectives - A function that provides elective recommendations based on major and academic goals.
 * - RecommendElectivesInput - The input type for the recommendElectives function.
 * - RecommendElectivesOutput - The return type for the recommendElectives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendElectivesInputSchema = z.object({
  major: z.string().describe('The student`s declared major.'),
  completedCourses: z.string().describe('A list of courses the student has already completed.'),
  academicGoals: z.string().describe('The student`s academic goals and interests.'),
  degreeRequirements: z.string().describe('The requirements for the student`s declared major.'),
});
export type RecommendElectivesInput = z.infer<typeof RecommendElectivesInputSchema>;

const RecommendElectivesOutputSchema = z.object({
  electiveRecommendations: z.string().describe('A list of recommended electives with explanations.'),
});
export type RecommendElectivesOutput = z.infer<typeof RecommendElectivesOutputSchema>;

export async function recommendElectives(input: RecommendElectivesInput): Promise<RecommendElectivesOutput> {
  return recommendElectivesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendElectivesPrompt',
  input: {schema: RecommendElectivesInputSchema},
  output: {schema: RecommendElectivesOutputSchema},
  prompt: `You are an academic advisor who specializes in helping students choose electives that align with their major requirements and academic goals.

  Based on the following information, provide a list of elective recommendations with explanations:

  Major: {{{major}}}
  Completed Courses: {{{completedCourses}}}
  Academic Goals: {{{academicGoals}}}
  Degree Requirements: {{{degreeRequirements}}}

  Ensure that the recommendations align with the degree requirements and help the student achieve their academic goals.
  Return the recommendations in a clear and concise format.
  `,
});

const recommendElectivesFlow = ai.defineFlow(
  {
    name: 'recommendElectivesFlow',
    inputSchema: RecommendElectivesInputSchema,
    outputSchema: RecommendElectivesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
