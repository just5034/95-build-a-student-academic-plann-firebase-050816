"use server";

import { recommendElectives } from "@/ai/flows/ai-powered-elective-recommendations";
import type { Course, Degree, Major } from "@/lib/academic-data";
import { z } from "zod";

const suggestionSchema = z.object({
  major: z.string(),
  completedCourses: z.array(
    z.object({
      code: z.string(),
      name: z.string(),
      credits: z.number(),
      grade: z.string(),
    })
  ),
  academicGoals: z.string().min(10, "Please describe your academic goals in more detail."),
  degreeRequirements: z.any(),
});

export async function getElectiveSuggestions(values: z.infer<typeof suggestionSchema>) {
  const validatedFields = suggestionSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid input." };
  }

  const { major, completedCourses, academicGoals, degreeRequirements } = validatedFields.data;

  const completedCoursesString = completedCourses
    .map(c => `${c.code}: ${c.name} (${c.credits} credits, Grade: ${c.grade})`)
    .join(", ");
    
  const degreeRequirementsString = JSON.stringify(degreeRequirements[major as Major], null, 2);

  try {
    const result = await recommendElectives({
      major,
      completedCourses: completedCoursesString || "No courses completed yet.",
      academicGoals,
      degreeRequirements: degreeRequirementsString,
    });
    return { success: result.electiveRecommendations };
  } catch (e) {
    console.error(e);
    return { error: "Failed to get AI recommendations. Please try again later." };
  }
}
