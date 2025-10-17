
"use client";

import * as React from 'react';
import { courses, quizzes } from '@/lib/data';
import type { Quiz } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PageHeader from '@/components/page-header';
import { CheckCircle2, XCircle, Loader, Volume2 } from 'lucide-react';
import { quizAudioFlow } from '@/ai/flows/quiz-audio-flow';
import { toast } from '@/hooks/use-toast';

type SpeakingItem = {
    type: 'question' | 'option' | 'explanation';
    index?: number;
} | null;

type AudioCache = Map<number, {
    question?: string;
    options: (string | undefined)[];
    explanation?: string;
}>;

export default function QuizPage() {
  const [screen, setScreen] = React.useState<'selection' | 'playing' | 'result'>('selection');
  const [selectedCourse, setSelectedCourse] = React.useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = React.useState<string | null>(null);
  const [filteredQuizzes, setFilteredQuizzes] = React.useState<Quiz[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);

  const [speakingItem, setSpeakingItem] = React.useState<SpeakingItem>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [audioCache, setAudioCache] = React.useState<AudioCache>(new Map());

  const availableSubjects = React.useMemo(() => {
    if (!selectedCourse) return [];
    const subjectsInCourse = courses.find(c => c.courseName === selectedCourse)?.years.flatMap(y => y.subjects.map(s => s.name)) || [];
    const subjectsInQuizzes = [...new Set(quizzes.filter(q => q.course === selectedCourse).map(q => q.subject))];
    return subjectsInQuizzes.filter(subject => subjectsInCourse.includes(subject));
  }, [selectedCourse]);

  const prefetchAudio = React.useCallback(async (quiz: Quiz, index: number) => {
    if (!quiz || audioCache.has(index)) return;
    
    try {
        const textsToConvert = [quiz.question, ...quiz.options, quiz.explanation];
        const { audios } = await quizAudioFlow({ texts: textsToConvert });
        
        if (audios.length === textsToConvert.length) {
            setAudioCache(prev => new Map(prev).set(index, {
                question: audios[0],
                options: audios.slice(1, quiz.options.length + 1),
                explanation: audios[audios.length - 1],
            }));
        }
    } catch (error) {
        console.error(`Failed to prefetch audio for question ${index}`, error);
        // Don't show a toast for prefetch errors, as it can be disruptive.
    }
}, [audioCache]);

  const handleStartQuiz = () => {
    if (selectedCourse && selectedSubject) {
      const newFilteredQuizzes = quizzes.filter(q => q.course === selectedCourse && q.subject === selectedSubject);
      setFilteredQuizzes(newFilteredQuizzes);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setAudioCache(new Map());
      setScreen('playing');

      // Prefetch audio for the first question
      if (newFilteredQuizzes.length > 0) {
        prefetchAudio(newFilteredQuizzes[0], 0);
      }
    }
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    setIsAnswered(true);
    const currentQuestion = filteredQuizzes[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(prev => prev + currentQuestion.points);
    }
  };

  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < filteredQuizzes.length) {
      setCurrentQuestionIndex(nextIndex);
      setSelectedAnswer(null);
      setIsAnswered(false);
      // Prefetch audio for the *next* question
      if (nextIndex < filteredQuizzes.length) {
        prefetchAudio(filteredQuizzes[nextIndex], nextIndex);
      }
    } else {
      setScreen('result');
    }
  };
  
  const handleTryAgain = () => {
    setScreen('selection');
    setSelectedCourse(null);
    setSelectedSubject(null);
  }

  const handleTextToSpeech = (item: SpeakingItem) => {
    if (speakingItem) return;

    const audioData = audioCache.get(currentQuestionIndex);
    if (!audioData) {
        toast({
            variant: "destructive",
            title: "Audio Not Ready",
            description: "Audio is still being generated. Please wait a moment and try again.",
        });
        return;
    }

    let audioSrc: string | undefined;
    if (item?.type === 'question') audioSrc = audioData.question;
    if (item?.type === 'explanation') audioSrc = audioData.explanation;
    if (item?.type === 'option' && item.index !== undefined) audioSrc = audioData.options[item.index];

    if (audioSrc && audioRef.current) {
        setSpeakingItem(item);
        audioRef.current.src = audioSrc;
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        audioRef.current.onended = () => setSpeakingItem(null);
    } else {
        toast({
            variant: "destructive",
            title: "Audio Error",
            description: "Could not find or play the requested audio.",
        });
    }
  };
  
  const isSpeaking = (item: SpeakingItem) => {
    if (!speakingItem || !item) return false;
    return speakingItem.type === item.type && speakingItem.index === item.index;
  }
  
  const canSpeak = (item: SpeakingItem): boolean => {
    const audioData = audioCache.get(currentQuestionIndex);
    if (!audioData) return false;
    if (item?.type === 'question') return !!audioData.question;
    if (item?.type === 'explanation') return !!audioData.explanation;
    if (item?.type === 'option' && item.index !== undefined) return !!audioData.options[item.index];
    return false;
  }

  const currentQuestion = filteredQuizzes[currentQuestionIndex];

  if (screen === 'selection') {
    return (
      <div className="flex flex-col h-full">
        <PageHeader title="Quiz Arena" description="Select a course and subject to test your knowledge." />
        <main className="flex-1 p-6 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="font-headline">Setup your Quiz</CardTitle>
              <CardDescription>Choose a course and a subject to begin.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Course</Label>
                <Select onValueChange={setSelectedCourse}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {[...new Set(quizzes.map(q => q.course))].map(course => (
                      <SelectItem key={course} value={course}>{course}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select onValueChange={setSelectedSubject} disabled={!selectedCourse}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSubjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleStartQuiz} disabled={!selectedCourse || !selectedSubject}>Start Quiz</Button>
            </CardFooter>
          </Card>
        </main>
      </div>
    );
  }

  if (screen === 'result') {
    return (
        <div className="flex flex-col h-full">
        <PageHeader title="Quiz Result" description={`You've completed the ${selectedSubject} quiz!`} />
        <main className="flex-1 p-6 flex items-center justify-center">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle className="font-headline">Quiz Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">Your final score is</p>
                <p className="text-6xl font-bold text-primary">{score}</p>
                <p className="text-muted-foreground">out of {filteredQuizzes.reduce((acc, q) => acc + q.points, 0)} points.</p>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button className="w-full" onClick={handleTryAgain}>Try Another Quiz</Button>
            </CardFooter>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader title={selectedSubject || 'Quiz'} description={`Question ${currentQuestionIndex + 1} of ${filteredQuizzes.length}`} />
      <main className="flex-1 p-6 flex items-center justify-center">
        {!currentQuestion ? <Loader className="animate-spin" /> :
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <div className="flex justify-between items-start gap-4">
                <CardTitle className="text-lg">{currentQuestion.question}</CardTitle>
                <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => handleTextToSpeech({ type: 'question' })}
                    disabled={!!speakingItem || !canSpeak({type: 'question'})}
                >
                    {isSpeaking({type: 'question'}) ? <Loader className="animate-spin" /> : <Volume2 />}
                    <span className="sr-only">Read question aloud</span>
                </Button>
            </div>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => setSelectedAnswer(parseInt(val))} disabled={isAnswered}>
              {currentQuestion.options.map((option, index) => {
                const isCorrect = index === currentQuestion.correctAnswer;
                const isSelected = index === selectedAnswer;
                let stateClass = '';
                if(isAnswered) {
                    if (isCorrect) stateClass = 'bg-green-100 dark:bg-green-900/30 border-green-500';
                    else if (isSelected) stateClass = 'bg-red-100 dark:bg-red-900/30 border-red-500';
                }
                
                return (
                    <Label key={index} htmlFor={`option-${index}`} className={`flex items-center p-4 rounded-md border-2 transition-colors ${stateClass}`}>
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mr-3" />
                        <span className="flex-1">{option}</span>
                        {isAnswered && isCorrect && <CheckCircle2 className="ml-auto text-green-600" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="ml-auto text-red-600" />}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="ml-2"
                            onClick={(e) => { e.preventDefault(); handleTextToSpeech({type: 'option', index})}}
                            disabled={!!speakingItem || !canSpeak({type: 'option', index})}
                        >
                           {isSpeaking({type: 'option', index}) ? <Loader className="animate-spin" /> : <Volume2 />}
                           <span className="sr-only">Read option aloud</span>
                        </Button>
                    </Label>
                )
              })}
            </RadioGroup>
            {isAnswered && (
                 <Card className="mt-4 bg-accent/20">
                    <CardHeader className="flex flex-row justify-between items-start">
                        <CardTitle className="text-base">Explanation</CardTitle>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleTextToSpeech({ type: 'explanation' })}
                            disabled={!!speakingItem || !canSpeak({type: 'explanation'})}
                        >
                            {isSpeaking({type: 'explanation'}) ? <Loader className="animate-spin" /> : <Volume2 />}
                           <span className="sr-only">Read explanation aloud</span>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p>{currentQuestion.explanation}</p>
                    </CardContent>
                 </Card>
            )}
          </CardContent>
          <CardFooter>
            {isAnswered ? (
              <Button className="w-full" onClick={handleNextQuestion}>
                {currentQuestionIndex < filteredQuizzes.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </Button>
            ) : (
              <Button className="w-full" onClick={handleAnswerSubmit} disabled={selectedAnswer === null}>Submit Answer</Button>
            )}
          </CardFooter>
        </Card>
        }
      </main>
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
