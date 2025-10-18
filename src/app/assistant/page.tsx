"use client";

import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { medicalAvatarQA, MedicalAvatarQAOutput } from '@/ai/flows/medical-avatar-qa';
import { Loader, Send, Sparkles, Mic, Waves, Volume2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function AssistantPage() {
  const [question, setQuestion] = React.useState('');
  const [response, setResponse] = React.useState<MedicalAvatarQAOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isRecognizing, setIsRecognizing] = React.useState(false);

  const recognitionRef = React.useRef<any | null>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const avatarImage = PlaceHolderImages.find(img => img.id === 'doctor-avatar-1');

  React.useEffect(() => {
    // Initialize Audio object on client
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio();
    }

    // Initialize SpeechRecognition
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestion(transcript);
        stopRecognition();
        // Automatically submit the question after it's been transcribed.
        handleSubmit(undefined, transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        if (event.error === 'no-speech' || event.error === 'aborted') {
          stopRecognition();
          return;
        }
        console.error('Speech recognition error:', event.error);
        toast({
          variant: "destructive",
          title: "Speech Recognition Error",
          description: "Could not understand audio. Please try again.",
        });
        stopRecognition();
      };
    }
  }, []);

  const playAudio = React.useCallback(() => {
    if (response?.answerAudio && audioRef.current) {
        audioRef.current.src = response.answerAudio;
        audioRef.current.play().catch(e => {
            console.error("Audio playback failed", e);
            toast({
                variant: "destructive",
                title: "Audio Playback Error",
                description: "Could not play the audio.",
            });
        });
    }
  }, [response]);

  React.useEffect(() => {
    if (response?.answerAudio) {
      playAudio();
    }
  }, [response, playAudio]);

  const startRecognition = () => {
    if (recognitionRef.current) {
      setIsRecognizing(true);
      setQuestion('');
      setResponse(null);
      recognitionRef.current.start();
    } else {
        toast({
            variant: "destructive",
            title: "Browser Not Supported",
            description: "Speech recognition is not supported in your browser.",
        });
    }
  };

  const stopRecognition = () => {
    if (recognitionRef.current && isRecognizing) {
      recognitionRef.current.stop();
      setIsRecognizing(false);
    }
  };

  const handleSubmit = async (e?: React.FormEvent, voiceQuestion?: string) => {
    if (e) e.preventDefault();
    const finalQuestion = voiceQuestion || question;
    if (!finalQuestion.trim()) return;

    setIsLoading(true);
    setResponse(null);
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }

    try {
      const result = await medicalAvatarQA({ question: finalQuestion });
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
      // Don't clear question if it came from voice so user can see it
      if (!voiceQuestion) {
        setQuestion('');
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Medical Assistant"
        description="Your AI-powered guide. Ask any medical question."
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
                        placeholder={isRecognizing ? "Listening..." : "Ask a question..."}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={isLoading || isRecognizing}
                        className="flex-1"
                    />
                    <Button type="button" size="icon" variant={isRecognizing ? "destructive" : "secondary"} onClick={isRecognizing ? stopRecognition : startRecognition} disabled={isLoading}>
                       {isRecognizing ? <Waves /> : <Mic />}
                       <span className="sr-only">{isRecognizing ? 'Stop Listening' : 'Start Listening'}</span>
                    </Button>
                    <Button type="submit" disabled={isLoading || isRecognizing || !question.trim()}>
                        {isLoading ? <Loader className="animate-spin" /> : <Send />}
                        <span className="sr-only">Ask</span>
                    </Button>
                </form>

                <div className="space-y-4">
                    {isLoading && (
                        <div className="flex items-center justify-center text-muted-foreground p-8">
                            <Loader className="animate-spin mr-2" />
                            The medical avatar is thinking...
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
                                <div className="flex items-start gap-4">
                                    <p className="flex-1 text-foreground/80 whitespace-pre-wrap">{response.answer}</p>
                                    {response.answerAudio && (
                                        <Button variant="outline" size="icon" onClick={playAudio} aria-label="Read aloud">
                                            <Volume2 />
                                        </Button>
                                    )}
                                </div>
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
