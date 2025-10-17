"use client";

import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { medicalAssistant, MedicalAssistantOutput } from '@/ai/flows/medical-assistant';
import { Loader, Send, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function AssistantPage() {
  const [question, setQuestion] = React.useState('');
  const [response, setResponse] = React.useState<MedicalAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const avatarImage = PlaceHolderImages.find(img => img.id === 'doctor-avatar-1');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const result = await medicalAssistant({ question });
      setResponse(result);
    } catch (error) {
      console.error('Error with Medical Assistant:', error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the assistant. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Medical Assistant"
        description="Your AI-powered guide, Dr. Gale. Ask any medical question."
      />
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <Card className="relative overflow-hidden aspect-square w-full max-w-sm mx-auto flex items-center justify-center rounded-full bg-muted/30">
            {avatarImage && (
              <Image
                src={avatarImage.imageUrl}
                alt={avatarImage.description}
                width={600}
                height={600}
                data-ai-hint={avatarImage.imageHint}
                className="object-cover h-full w-full"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </Card>
          
          <Card>
            <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
                    <Input 
                        placeholder="Ask a question..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={isLoading}
                        className="flex-1"
                    />
                    <Button type="submit" disabled={isLoading || !question.trim()}>
                        {isLoading ? <Loader className="animate-spin" /> : <Send />}
                        <span className="sr-only">Ask</span>
                    </Button>
                </form>

                <div className="space-y-4">
                    {isLoading && (
                        <div className="flex items-center justify-center text-muted-foreground p-8">
                            <Loader className="animate-spin mr-2" />
                            Dr. Gale is thinking...
                        </div>
                    )}
                    {response && (
                        <Card className="bg-muted/50">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-headline text-lg flex items-center gap-2"><Sparkles className="text-primary"/> Dr. Gale's Response</h3>
                                </div>
                                <p className="text-foreground/80 whitespace-pre-wrap">{response.answer}</p>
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
