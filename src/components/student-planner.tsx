"use client";

import React, { useState, useMemo } from 'react';
import type { Course, Major } from '@/lib/academic-data';
import { DEGREE_REQUIREMENTS, MAJORS } from '@/lib/academic-data';
import MajorSelector from '@/components/major-selector';
import CourseForm from '@/components/course-form';
import CourseList from '@/components/course-list';
import DegreeAudit from '@/components/degree-audit';
import AiElectiveRecommender from '@/components/ai-elective-recommender';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WelcomeCircle, Lightbulb } from 'lucide-react';

export default function StudentPlanner() {
  const [profile, setProfile] = useState<{ major: Major | null; gradYear: string }>({
    major: null,
    gradYear: '',
  });
  const [courses, setCourses] = useState<Course[]>([]);

  const handleProfileChange = (newProfile: { major: Major; gradYear: string }) => {
    setProfile(newProfile);
  };

  const handleAddCourse = (newCourse: Omit<Course, 'id'>) => {
    setCourses(prevCourses => [...prevCourses, { ...newCourse, id: crypto.randomUUID() }]);
  };

  const handleRemoveCourse = (courseId: string) => {
    setCourses(prevCourses => prevCourses.filter(course => course.id !== courseId));
  };
  
  const gpa = useMemo(() => {
    if (courses.length === 0) return 0;
    const totalPoints = courses.reduce((acc, course) => acc + (DEGREE_REQUIREMENTS['Computer Science'].categories[0].requirements[0] as any).points[course.grade] * course.credits, 0);
    const totalCredits = courses.reduce((acc, course) => acc + course.credits, 0);
    return totalCredits > 0 ? totalPoints / totalCredits : 0;
  }, [courses]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 animate-in fade-in-0 duration-500">
      <div className="lg:col-span-1 flex flex-col gap-6 lg:gap-8">
        <MajorSelector
          majors={MAJORS}
          currentMajor={profile.major}
          currentYear={profile.gradYear}
          onProfileChange={handleProfileChange}
        />
        <CourseForm onAddCourse={handleAddCourse} />
        <CourseList courses={courses} onRemoveCourse={handleRemoveCourse} />
      </div>

      <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
        {profile.major ? (
          <>
            <DegreeAudit 
              major={profile.major}
              courses={courses}
              gpa={gpa}
              degreeRequirements={DEGREE_REQUIREMENTS}
            />
            <AiElectiveRecommender 
              major={profile.major}
              courses={courses}
              degreeRequirements={DEGREE_REQUIREMENTS}
            />
          </>
        ) : (
          <Card className="flex-1 flex flex-col items-center justify-center text-center p-8">
             <div className="rounded-full bg-primary/10 p-4 mb-4">
                <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-primary"
                    >
                    <path
                        d="M10 38C10 35.1667 12.1667 33 15 33H33C35.8333 33 38 35.1667 38 38M24 28C20.6863 28 18 25.3137 18 22C18 18.6863 20.6863 16 24 16C27.3137 16 30 18.6863 30 22C30 25.3137 27.3137 28 24 28Z"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"
                        stroke="currentColor"
        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

             </div>
            <CardHeader className="p-0">
              <CardTitle className="text-2xl font-headline">Welcome to AuditMaster</CardTitle>
              <CardDescription className="mt-2 text-lg">
                Declare your major to begin auditing your degree progress.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  );
}
