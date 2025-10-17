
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

export default function QuizPage() {
  const [screen, setScreen] = React.useState<'selection' | 'playing' | 'result'>('selection');
  const [selectedCourse, setSelectedCourse] = React.useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = React.useState<string | null>(null);
  const [filteredQuizzes, setFilteredQuizzes] = React.useState<Quiz[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);

  const [audioCache, setAudioCache] = React.useState<Record<string, string[] | undefined>>({});
  const [isGeneratingAudio, setIsGeneratingAudio] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio();
    }
  }, []);

  const currentQuestion = filteredQuizzes[currentQuestionIndex];
  const currentAudioSet = currentQuestion ? audioCache[currentQuestion.question] : undefined;

  React.useEffect(() => {
    if (screen === 'playing' && currentQuestion && !audioCache[currentQuestion.question]) {
      generateAudiosForQuestion(currentQuestion);
    }
  }, [screen, currentQuestion, audioCache]);

  const generateAudiosForQuestion = async (quiz: Quiz) => {
    setIsGeneratingAudio(true);
    try {
      const texts = [quiz.question, ...quiz.options, quiz.explanation];
      const result = await quizAudioFlow({ texts });
      setAudioCache(prev => ({ ...prev, [quiz.question]: result.audios }));
    } catch (error) {
      console.error('Failed to generate audio for quiz', error);
      toast({
        variant: "destructive",
        title: "Audio Generation Failed",
        description: "Could not generate audio for the current question.",
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const playAudio = (audioDataUri: string | undefined) => {
    if (audioDataUri && audioRef.current) {
      audioRef.current.src = audioDataUri;
      audioRef.current.play().catch(e => {
        console.error("Audio playback error", e);
        toast({ variant: "destructive", title: "Audio playback failed" });
      });
    }
  };
  

  const availableSubjects = React.useMemo(() => {
    if (!selectedCourse) return [];
    const subjectsInCourse = courses.find(c => c.courseName === selectedCourse)?.years.flatMap(y => y.subjects.map(s => s.name)) || [];
    const subjectsInQuizzes = [...new Set(quizzes.filter(q => q.course === selectedCourse).map(q => q.subject))];
    return subjectsInQuizzes.filter(subject => subjectsInCourse.includes(subject));
  }, [selectedCourse]);

  const handleStartQuiz = () => {
    if (selectedCourse && selectedSubject) {
      const newFilteredQuizzes = quizzes.filter(q => q.course === selectedCourse && q.subject === selectedSubject);
      setFilteredQuizzes(newFilteredQuizzes);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setScreen('playing');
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
    } else {
      setScreen('result');
    }
  };
  
  const handleTryAgain = () => {
    setScreen('selection');
    setSelectedCourse(null);
    setSelectedSubject(null);
  }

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
            <CardTitle className="text-lg flex items-center gap-2">
              {currentQuestion.question}
              <Button variant="ghost" size="icon" className="shrink-0" onClick={() => playAudio(currentAudioSet?.[0])} disabled={!currentAudioSet?.[0] || isGeneratingAudio}>
                <Volume2 className="size-4" />
              </Button>
            </CardTitle>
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
                        <Button variant="ghost" size="icon" className="shrink-0 -mr-2 ml-2" onClick={(e) => {e.preventDefault(); playAudio(currentAudioSet?.[index+1])}} disabled={!currentAudioSet?.[index+1] || isGeneratingAudio}>
                            <Volume2 className="size-4" />
                        </Button>
                    </Label>
                )
              })}
            </RadioGroup>
            {isAnswered && (
                 <Card className="mt-4 bg-accent/20">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          Explanation
                          <Button variant="ghost" size="icon" className="shrink-0" onClick={() => playAudio(currentAudioSet?.[currentAudioSet.length - 1])} disabled={!currentAudioSet?.[currentAudioSet.length - 1] || isGeneratingAudio}>
                            <Volume2 className="size-4" />
                          </Button>
                        </CardTitle>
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
    </div>
  );
}
