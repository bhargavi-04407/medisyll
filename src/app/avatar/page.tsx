"use client";

import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { medicalAvatarQA, MedicalAvatarQAOutput } from '@/ai/flows/medical-avatar-qa';
import { Loader, Send, Mic, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

export default function AvatarPage() {
  const [question, setQuestion] = React.useState('');
  const [response, setResponse] = React.useState<MedicalAvatarQAOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const avatarImage = PlaceHolderImages.find(img => img.id === 'avatar-1');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const result = await medicalAvatarQA({ question });
      setResponse(result);
    } catch (error) {
      console.error('Error with Medical Avatar QA:', error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the avatar. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Medical Avatar"
        description="Your AI-powered medical expert for syllabus-related questions."
      />
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <Card className="relative overflow-hidden aspect-video w-full max-w-lg mx-auto flex items-center justify-center">
            {avatarImage && (
              <Image
                src={avatarImage.imageUrl}
                alt={avatarImage.description}
                width={400}
                height={400}
                data-ai-hint={avatarImage.imageHint}
                className="rounded-full shadow-2xl border-4 border-background"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </Card>
          
          <Card>
            <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
                    <Input 
                        placeholder="Ask a medical question..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={isLoading}
                        className="flex-1"
                    />
                     <Button type="button" size="icon" variant="secondary" disabled>
                        <Mic />
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <Loader className="animate-spin" /> : <Send />}
                        <span className="sr-only">Ask</span>
                    </Button>
                </form>

                <div className="space-y-4">
                    {isLoading && (
                        <div className="flex items-center justify-center text-muted-foreground p-8">
                            <Loader className="animate-spin mr-2" />
                            The avatar is thinking...
                        </div>
                    )}
                    {response && (
                        <Card className="bg-muted/50">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-headline text-lg flex items-center gap-2"><Sparkles className="text-primary"/> Avatar's Response</h3>
                                    <Badge>
                                        Accuracy: {response.accuracy}%
                                    </Badge>
                                </div>
                                <p className="text-foreground/80">{response.answer}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
