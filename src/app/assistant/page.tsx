"use client";

import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { syllabusAssistant, SyllabusAssistantOutput } from '@/ai/flows/voice-enabled-syllabus-assistant';
import { Loader, Send, Mic, Sparkles, Languages, X, Volume2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AssistantPage() {
  const [question, setQuestion] = React.useState('');
  const [response, setResponse] = React.useState<SyllabusAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isRecording, setIsRecording] = React.useState(false);
  const [selectedLanguage, setSelectedLanguage] = React.useState('English');

  const recognitionRef = React.useRef<any>(null);

  React.useEffect(() => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'en-US'; 
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestion(transcript);
        stopRecording();
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        toast({
          variant: "destructive",
          title: "Voice Error",
          description: `Could not understand audio: ${event.error}`,
        });
        stopRecording();
      };

      recognitionRef.current.onend = () => {
        if(isRecording) stopRecording();
      };

    } else {
      console.warn('Speech recognition not supported in this browser.');
    }
  }, [isRecording]);

  const startRecording = () => {
    if (recognitionRef.current && !isRecording) {
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const playAudio = (audioDataUri: string) => {
    const audio = new Audio(audioDataUri);
    audio.play();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const result = await syllabusAssistant({ question, language: selectedLanguage });
      setResponse(result);
      if(result.audio) {
          playAudio(result.audio);
      }
    } catch (error) {
      console.error('Error with Syllabus Assistant:', error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the assistant. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (selectedLanguage === 'Hindi') recognitionRef.current.lang = 'hi-IN';
    else if (selectedLanguage === 'Kannada') recognitionRef.current.lang = 'kn-IN';
    else if (selectedLanguage === 'Marathi') recognitionRef.current.lang = 'mr-IN';
    else recognitionRef.current.lang = 'en-US';
  }, [selectedLanguage]);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Syllabus Assistant"
        description="Your voice-enabled guide to the medical syllabus."
      >
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-[180px]">
                <Languages className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Kannada">Kannada</SelectItem>
                <SelectItem value="Marathi">Marathi</SelectItem>
            </SelectContent>
        </Select>
      </PageHeader>
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <Card>
            <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
                    <Input 
                        placeholder="Ask about any subject, course, or textbook..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={isLoading}
                        className="flex-1"
                    />
                     <Button type="button" size="icon" variant={isRecording ? "destructive" : "secondary"} onClick={isRecording ? stopRecording : startRecording} disabled={!recognitionRef.current}>
                        {isRecording ? <X /> : <Mic />}
                     </Button>
                    <Button type="submit" disabled={isLoading || !question.trim()}>
                        {isLoading ? <Loader className="animate-spin" /> : <Send />}
                        <span className="sr-only">Ask</span>
                    </Button>
                </form>

                <div className="space-y-4">
                    {isRecording && (
                        <div className="flex items-center justify-center text-primary p-8 rounded-lg bg-primary/10">
                            <Mic className="animate-pulse mr-2" />
                            Listening...
                        </div>
                    )}
                    {isLoading && !response &&(
                        <div className="flex items-center justify-center text-muted-foreground p-8">
                            <Loader className="animate-spin mr-2" />
                            Assistant is thinking...
                        </div>
                    )}
                    {response && (
                        <Card className="bg-muted/50">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-headline text-lg flex items-center gap-2"><Sparkles className="text-primary"/> Assistant's Response</h3>
                                    {response.audio && (
                                      <Button variant="ghost" size="icon" onClick={() => playAudio(response.audio)}>
                                        <Volume2 />
                                      </Button>
                                    )}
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
