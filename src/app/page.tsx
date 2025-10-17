"use client";

import * as React from 'react';
import { courses } from '@/lib/data';
import type { Course, Subject } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Info, Volume2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import PageHeader from '@/components/page-header';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{subject.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between">
        <div className="space-y-4">
           {/* Placeholder for content */}
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={subject.pdfLink} target="_blank" rel="noopener noreferrer">
                <FileText />
                View PDF
              </a>
            </Button>
            <Button variant="ghost" size="sm" disabled>
              <Volume2 />
              Summary
            </Button>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Info className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Reference: {subject.reference}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SyllabusPage() {
  const [selectedLanguage, setSelectedLanguage] = React.useState('English');
  const availableLanguages = React.useMemo(() => {
    const allLangs = courses.flatMap(c => c.languages);
    return [...new Set(allLangs)];
  }, []);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Syllabus Viewer"
        description="Select a course and year to view subjects."
      >
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Language" />
          </SelectTrigger>
          <SelectContent>
            {availableLanguages.map(lang => (
              <SelectItem key={lang} value={lang}>{lang}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PageHeader>
      <main className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue={courses[0].courseName} className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
            {courses.map((course: Course) => (
              <TabsTrigger key={course.courseName} value={course.courseName} className="font-headline">
                {course.courseName}
              </TabsTrigger>
            ))}
          </TabsList>

          {courses.map((course: Course) => (
            <TabsContent key={course.courseName} value={course.courseName}>
              <Tabs defaultValue={course.years[0].year} className="w-full mt-4">
                <TabsList>
                  {course.years.map(yearInfo => (
                    <TabsTrigger key={yearInfo.year} value={yearInfo.year}>
                      {yearInfo.year}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {course.years.map(yearInfo => (
                  <TabsContent key={yearInfo.year} value={yearInfo.year}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                      {yearInfo.subjects.map(subject => (
                        <SubjectCard key={subject.name} subject={subject} />
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
