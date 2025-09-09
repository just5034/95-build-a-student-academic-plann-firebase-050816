"use client";

import React, { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import type { Course, Degree, Major } from '@/lib/academic-data';
import { getElectiveSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface AiElectiveRecommenderProps {
  major: Major;
  courses: Course[];
  degreeRequirements: Record<Major, Degree>;
}

const goalsSchema = z.object({
  academicGoals: z.string().min(10, { message: "Please describe your goals in at least 10 characters." }),
});

export default function AiElectiveRecommender({ major, courses, degreeRequirements }: AiElectiveRecommenderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof goalsSchema>>({
    resolver: zodResolver(goalsSchema),
    defaultValues: { academicGoals: "" },
  });

  const onSubmit = (values: z.infer<typeof goalsSchema>) => {
    startTransition(() => {
      setRecommendation(null);
      getElectiveSuggestions({
        major,
        courses,
        academicGoals: values.academicGoals,
        degreeRequirements,
      }).then(data => {
        if (data.error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: data.error,
          });
        }
        if (data.success) {
          setRecommendation(data.success);
        }
      });
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="h-5 w-5 text-accent" />
          AI Graduation Planner
        </CardTitle>
        <CardDescription>Get personalized elective recommendations based on your goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Our AI can analyze your completed courses, degree requirements, and academic goals to suggest the perfect electives to round out your schedule and prepare you for the future.
        </p>
      </CardContent>
      <CardFooter>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Sparkles className="mr-2 h-4 w-4" />
              Get AI Recommendations
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>AI Elective Suggestions</DialogTitle>
              <DialogDescription>
                Describe your academic or career goals to get the best recommendations.
              </DialogDescription>
            </DialogHeader>
            {recommendation ? (
              <div className="prose prose-sm dark:prose-invert max-h-[60vh] overflow-y-auto p-1">
                <h3 className="font-headline">Based on your profile, here are some suggestions:</h3>
                <div dangerouslySetInnerHTML={{ __html: recommendation.replace(/\n/g, '<br />') }} />
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="academicGoals"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Academic & Career Goals</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., 'I want to specialize in machine learning,' or 'I'm interested in a career in financial tech.'"
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button type="submit" disabled={isPending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      {isPending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                      )}
                      Generate
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            )}
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
