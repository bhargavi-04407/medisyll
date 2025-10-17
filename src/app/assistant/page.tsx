"use client";

import * as React from 'react';
import { useActions } from 'ai/rsc';
import { type AI } from '../action';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, Loader, Mic, User } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { voiceEnabledSyllabusAssistant } from '@/ai/flows/voice-enabled-syllabus-assistant';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { courses } from '@/lib/data';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AssistantPage() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedCourse, setSelectedCourse] = React.useState(courses[0].courseName);
  const [selectedLanguage, setSelectedLanguage] = React.useState('English');
  const availableLanguages = React.useMemo(() => {
    const allLangs = courses.flatMap(c => c.languages);
    return [...new Set(allLangs)];
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await voiceEnabledSyllabusAssistant({
        query: input,
        language: selectedLanguage,
        courseName: selectedCourse,
      });

      const assistantMessage: Message = { role: 'assistant', content: result.response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error fetching assistant response:", error);
      const errorMessage: Message = { role: 'assistant', content: "Sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Syllabus Assistant"
        description="Ask me anything about the course syllabus."
      >
        <div className="flex gap-2">
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Course" />
            </SelectTrigger>
            <SelectContent>
                {courses.map(course => (
                <SelectItem key={course.courseName} value={course.courseName}>{course.courseName}</SelectItem>
                ))}
            </SelectContent>
            </Select>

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
        </div>
      </PageHeader>
      <main className="flex-1 p-6 overflow-hidden">
        <Card className="h-full flex flex-col">
          <CardContent className="flex-1 p-4 flex flex-col">
            <ScrollArea className="flex-1 mb-4 pr-4">
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                    {message.role === 'assistant' && (
                      <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                        <AvatarFallback><Bot size={18} /></AvatarFallback>
                      </Avatar>
                    )}
                    <div className={`rounded-lg px-4 py-2 max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                       <Avatar className="w-8 h-8">
                        <AvatarFallback><User size={18} /></AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                      <AvatarFallback><Bot size={18} /></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                      <Loader className="animate-spin mr-2" size={16} />
                      <p className="text-sm">Thinking...</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Explain Rasashastra in BAMS 2nd year..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="button" size="icon" variant="secondary" disabled>
                <Mic />
              </Button>
              <Button type="submit" disabled={isLoading}>
                Send
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
