"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Major } from '@/lib/academic-data';
import { GraduationCap } from 'lucide-react';
import { useEffect } from 'react';

interface MajorSelectorProps {
  majors: readonly Major[];
  currentMajor: Major | null;
  currentYear: string;
  onProfileChange: (profile: { major: Major; gradYear: string }) => void;
}

const profileSchema = z.object({
  major: z.string({ required_error: 'Please select a major.' }),
  gradYear: z.string().min(4, { message: 'Enter a valid 4-digit year.' }).max(4),
});

export default function MajorSelector({
  majors,
  currentMajor,
  currentYear,
  onProfileChange,
}: MajorSelectorProps) {
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      major: currentMajor ?? '',
      gradYear: currentYear ?? '',
    },
  });

  useEffect(() => {
    form.reset({
      major: currentMajor ?? '',
      gradYear: currentYear ?? '',
    });
  }, [currentMajor, currentYear, form]);

  const onSubmit = (values: z.infer<typeof profileSchema>) => {
    onProfileChange({ major: values.major as Major, gradYear: values.gradYear });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <GraduationCap className="h-5 w-5 text-primary" />
          Academic Profile
        </CardTitle>
        <CardDescription>Declare your major and graduation year.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onChange={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="major"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Major</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a major" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {majors.map(major => (
                        <SelectItem key={major} value={major}>
                          {major}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gradYear"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Graduation Year</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 2026" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
