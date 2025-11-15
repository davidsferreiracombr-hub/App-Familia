"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { QuizCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface GameScreenProps {
  category: QuizCategory;
  onQuizComplete: (finalScore: number) => void;
  onQuit: () => void;
}

export function GameScreen({ category, onQuizComplete, onQuit }: GameScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showContent, setShowContent] = useState(true);

  const currentQuestion = useMemo(() => category.questions[currentQuestionIndex], [category, currentQuestionIndex]);
  const progress = ((currentQuestionIndex + 1) / category.questions.length) * 100;

  const goToNextQuestion = useCallback(() => {
    setShowContent(false);
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        onQuizComplete(score);
      }
      setShowContent(true);
      setIsAnswered(false);
      setSelectedAnswer(null);
    }, 300);
  }, [currentQuestionIndex, category.questions.length, onQuizComplete, score]);
  

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  return (
    <div className="w-full h-full flex flex-col p-6 bg-card rounded-2xl shadow-xl">
      <header className="mb-6">
        <div className="flex justify-between items-center text-muted-foreground text-sm">
          <p>Questão {currentQuestionIndex + 1} de {category.questions.length}</p>
          <Button variant="ghost" size="icon" onClick={onQuit} className="h-8 w-8">
            <X className="w-5 h-5" />
          </Button>
        </div>
        <Progress value={progress} className="mt-2 h-2" />
      </header>

      <main className={cn("flex-grow flex flex-col justify-center transition-opacity duration-300", showContent ? 'opacity-100' : 'opacity-0')}>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
          {currentQuestion.question}
        </h2>

        <div className="space-y-4">
          {currentQuestion.options.map((option) => {
            const isSelected = option === selectedAnswer;
            const isCorrect = option === currentQuestion.answer;

            return (
              <button
                key={option}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered}
                className={cn(
                  'w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between text-base font-semibold',
                  'border-border bg-background',
                   !isAnswered && 'hover:bg-accent',
                   isAnswered && isCorrect && isSelected && 'border-green-500 bg-green-500/10 text-green-700',
                   isAnswered && !isCorrect && isSelected && 'border-red-500 bg-red-500/10 text-red-700',
                   isAnswered && isCorrect && !isSelected && 'border-green-500 text-green-700'
                )}
              >
                <span>{option}</span>
                {isAnswered && isSelected && (
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-white",
                    isCorrect ? 'bg-green-500' : 'bg-red-500'
                  )}>
                    {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </main>

      <footer className="mt-8">
        {isAnswered && (
            <Button onClick={goToNextQuestion} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                Avançar
            </Button>
        )}
      </footer>
    </div>
  );
}
