"use client";

import React, { useMemo } from 'react';
import type { Major, Course, Degree, RequirementCategory, CourseRequirement, CreditRequirement } from '@/lib/academic-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle, Target } from 'lucide-react';

interface DegreeAuditProps {
  major: Major;
  courses: Course[];
  gpa: number;
  degreeRequirements: Record<Major, Degree>;
}

type AuditItem = {
  name: string;
  isMet: boolean;
  type: 'course';
  details: string;
} | {
  name: string;
  isMet: boolean;
  type: 'credits';
  completed: number;
  required: number;
};

type AuditCategory = {
  name: string;
  items: AuditItem[];
  completedCount: number;
  totalCount: number;
};

function isCourseRequirement(req: any): req is CourseRequirement {
    return 'code' in req;
}

export default function DegreeAudit({ major, courses, gpa, degreeRequirements }: DegreeAuditProps) {
  const auditResult = useMemo(() => {
    const degree = degreeRequirements[major];
    if (!degree) return null;

    const completedCourseCodes = new Set(courses.map(c => c.code.toUpperCase()));
    const audit: Record<string, AuditCategory> = {};

    degree.categories.forEach(category => {
      const auditCategory: AuditCategory = { name: category.name, items: [], completedCount: 0, totalCount: 0 };
      
      category.requirements.forEach(req => {
        if (isCourseRequirement(req)) {
          const isMet = completedCourseCodes.has(req.code.toUpperCase());
          auditCategory.items.push({ name: req.name, isMet, type: 'course', details: `${req.code} (${req.credits} credits)` });
          if (isMet) auditCategory.completedCount++;
        } else { // CreditRequirement
            let completedCredits = 0;
            courses.forEach(course => {
                if(req.validPrefixes) {
                    if(req.validPrefixes.some(prefix => course.code.toUpperCase().startsWith(prefix))) {
                        completedCredits += course.credits;
                    }
                } else {
                    // Assume any course counts if no prefix specified
                    completedCredits += course.credits;
                }
            });

            completedCredits = Math.min(completedCredits, req.requiredCredits);
            const isMet = completedCredits >= req.requiredCredits;
            auditCategory.items.push({ name: req.name, isMet, type: 'credits', completed: completedCredits, required: req.requiredCredits });
            if(isMet) auditCategory.completedCount++;
        }
      });
      auditCategory.totalCount = category.requirements.length;
      audit[category.id] = auditCategory;
    });

    return audit;
  }, [major, courses, degreeRequirements]);

  if (!major || !auditResult) return null;

  const allCategoryIds = Object.keys(auditResult);

  return (
    <Card className="flex-grow">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                    <Target className="h-6 w-6 text-primary" />
                    Degree Audit
                </CardTitle>
                <CardDescription className="mt-1">
                    Your progress for B.S. in {major}
                </CardDescription>
            </div>
            <div className="text-right">
                <p className="text-sm font-medium text-muted-foreground">Cumulative GPA</p>
                <p className="text-3xl font-bold font-headline text-primary">{gpa.toFixed(2)}</p>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={allCategoryIds} className="w-full">
          {Object.entries(auditResult).map(([categoryId, category]) => (
            <AccordionItem value={categoryId} key={categoryId}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex justify-between items-center w-full pr-4">
                  <span>{category.name}</span>
                  <span className="text-sm text-muted-foreground font-medium">
                    {category.completedCount} / {category.totalCount} Met
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <ul className="space-y-4">
                  {category.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-4 p-3 bg-secondary/30 rounded-md">
                      {item.isMet ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        {item.type === 'course' && <p className="text-sm text-muted-foreground">{item.details}</p>}
                        {item.type === 'credits' && (
                           <div>
                             <div className="flex justify-between text-sm text-muted-foreground mb-1">
                               <span>{item.completed} / {item.required} credits</span>
                               <span>{((item.completed / item.required) * 100).toFixed(0)}%</span>
                             </div>
                             <Progress value={(item.completed / item.required) * 100} className="h-2" />
                           </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
