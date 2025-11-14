"use client";

import { useState, useEffect, useMemo } from 'react';
import type { QuizCategory, Question } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface GameScreenProps {
  category: QuizCategory;
  onQuizComplete: (finalScore: number) => void;
}

const TIMER_MAP = {
  easy: 20,
  medium: 15,
  hard: 10,
};

export function GameScreen({ category, onQuizComplete }: GameScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const currentQuestion = useMemo(() => category.questions[currentQuestionIndex], [category, currentQuestionIndex]);
  const timerDuration = TIMER_MAP[currentQuestion.difficulty];

  const [timeLeft, setTimeLeft] = useState(timerDuration);

  useEffect(() => {
    if (isAnswered) return;

    if (timeLeft === 0) {
      setIsAnswered(true);
      setTimeout(goToNextQuestion, 2000);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered]);

  useEffect(() => {
    // Reset for new question
    setTimeLeft(timerDuration);
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [currentQuestion, timerDuration]);


  const goToNextQuestion = () => {
    if (currentQuestionIndex < category.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onQuizComplete(score);
    }
  };

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }

    setTimeout(goToNextQuestion, 2000);
  };

  const progressPercentage = ((currentQuestionIndex + 1) / category.questions.length) * 100;
  const timerPercentage = (timeLeft / timerDuration) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-primary">{category.title}</h2>
            <div className="text-lg font-semibold">
                {currentQuestionIndex + 1} / {category.questions.length}
            </div>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center relative h-4">
            <Progress value={timerPercentage} className="h-2 absolute top-0 left-0 right-0" />
            <p className="text-sm text-muted-foreground mt-3">Tempo restante: {timeLeft}s</p>
        </div>
        <CardTitle className="text-center text-xl sm:text-2xl min-h-[6rem] flex items-center justify-center">
            {currentQuestion.question}
        </CardTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
            const isCorrect = option === currentQuestion.answer;
            const isSelected = option === selectedAnswer;

            return (
              <Button
                key={option}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered}
                className={cn(
                  'h-auto py-3 text-wrap',
                  isAnswered && isCorrect && 'bg-green-600 hover:bg-green-700 text-white',
                  isAnswered && isSelected && !isCorrect && 'bg-red-600 hover:bg-red-700 text-white',
                  !isAnswered && 'hover:bg-primary/80'
                )}
                variant="outline"
                size="lg"
              >
                {option}
              </Button>
            );
          })}
        </div>
      </CardContent>
       <CardFooter className="justify-center">
          <p className="text-lg font-bold">Pontuação: {score}</p>
       </CardFooter>
    </Card>
  );
}
