"use client";

import { useState, useEffect, useMemo } from 'react';
import type { QuizCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Timer } from 'lucide-react';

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
  const [showContent, setShowContent] = useState(true);
  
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
    setTimeLeft(timerDuration);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowContent(true); // Fade in new question
  }, [currentQuestion, timerDuration]);


  const goToNextQuestion = () => {
    setShowContent(false); // Start fade-out animation
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        onQuizComplete(score);
      }
    }, 300); // Wait for fade-out to complete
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
  
  return (
    <Card className="shadow-2xl border-secondary/50 bg-card/80">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-primary">{category.title}</h2>
            <div className="text-lg font-semibold text-muted-foreground">
                {currentQuestionIndex + 1} / {category.questions.length}
            </div>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>
      <CardContent className="space-y-8 py-8">
        <div className="relative flex justify-center items-center">
            <div className="absolute flex justify-center items-center w-24 h-24 bg-background rounded-full border-4 border-secondary">
                 <span className="text-3xl font-bold text-primary">{timeLeft}</span>
                 <span className="text-sm text-muted-foreground absolute bottom-5">s</span>
            </div>
        </div>
        
        <div className={cn("transition-opacity duration-300", showContent ? 'opacity-100' : 'opacity-0')}>
          <div className="text-center text-xl sm:text-2xl font-semibold min-h-[9rem] flex items-center justify-center px-4 pt-16">
              {currentQuestion.question}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {currentQuestion.options.map((option) => {
              const isCorrect = option === currentQuestion.answer;
              const isSelected = option === selectedAnswer;

              return (
                <Button
                  key={option}
                  onClick={() => handleAnswerClick(option)}
                  disabled={isAnswered}
                  className={cn(
                    'h-auto py-4 text-wrap font-semibold text-base transition-all duration-300 transform',
                    'border-2 border-primary/20 bg-background/70',
                    isAnswered && isCorrect && 'bg-green-500 hover:bg-green-500 text-white border-green-600 scale-105',
                    isAnswered && isSelected && !isCorrect && 'bg-red-500 hover:bg-red-500 text-white border-red-600 scale-105',
                    !isAnswered && 'hover:bg-primary/20 hover:scale-105'
                  )}
                  variant="outline"
                  size="lg"
                >
                  {option}
                </Button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
