"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, NotebookText } from 'lucide-react';
import type { Course } from '@/lib/academic-data';

interface CourseListProps {
  courses: Course[];
  onRemoveCourse: (courseId: string) => void;
}

export default function CourseList({ courses, onRemoveCourse }: CourseListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <NotebookText className="h-5 w-5 text-primary" />
          Completed Courses
        </CardTitle>
        <CardDescription>A record of your academic history.</CardDescription>
      </CardHeader>
      <CardContent>
        {courses.length > 0 ? (
          <div className="w-full overflow-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-center">Credits</TableHead>
                  <TableHead className="text-center">Grade</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map(course => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.code}</TableCell>
                    <TableCell>{course.name}</TableCell>
                    <TableCell className="text-center">{course.credits}</TableCell>
                    <TableCell className="text-center">{course.grade}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveCourse(course.id)}
                        aria-label={`Remove ${course.name}`}
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <p>No courses added yet.</p>
            <p className="text-sm">Use the form above to add your completed courses.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
