"use client";

import { useState, useEffect, useMemo } from 'react';
import type { QuizCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CheckCircle2, X } from 'lucide-react';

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

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowContent(true);
  }, [currentQuestion]);

  const goToNextQuestion = () => {
    setShowContent(false);
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        onQuizComplete(score);
      }
    }, 300);
  };

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / category.questions.length) * 100;

  return (
    <div className="w-full h-full flex flex-col p-6 text-white">
      <header className="mb-6">
        <h2 className="text-xl font-bold text-gray-300">{category.title}</h2>
        <p className="text-2xl font-bold">
          Question {String(currentQuestionIndex + 1).padStart(2, '0')}/{category.questions.length}
        </p>
        <div className="flex gap-1 mt-2">
          {Array.from({ length: category.questions.length }).map((_, i) => (
            <div key={i} className="h-1 flex-1 rounded-full bg-white/20">
              <div
                className="h-1 rounded-full bg-dark-primary"
                style={{ width: `${i < currentQuestionIndex + 1 ? 100 : 0}%`, transition: 'width 0.3s ease-in-out' }}
              />
            </div>
          ))}
        </div>
      </header>

      <main className={cn("flex-grow flex flex-col justify-center transition-opacity duration-300", showContent ? 'opacity-100' : 'opacity-0')}>
        <p className="text-lg md:text-xl font-medium mb-8">
          {currentQuestion.question}
        </p>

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
                  'w-full text-left p-4 rounded-lg border-2 transition-all flex items-center justify-between',
                  'border-dark-border bg-dark-card/50',
                   !isAnswered && 'hover:bg-dark-primary/20 hover:border-dark-primary',
                   isAnswered && isCorrect && 'border-green-500 bg-green-500/20 text-white',
                   isAnswered && isSelected && !isCorrect && 'border-red-500 bg-red-500/20 text-white',
                )}
              >
                <span className="font-medium">{option}</span>
                {isAnswered && isSelected && (
                  <CheckCircle2 className={cn("w-6 h-6", isCorrect ? 'text-green-500' : 'text-red-500')} />
                )}
                {!isAnswered && (
                   <div className="w-6 h-6 rounded-full border-2 border-gray-500"/>
                )}
              </button>
            );
          })}
        </div>
      </main>

      <footer className="mt-8 flex justify-between items-center">
        <Button variant="ghost" onClick={onQuit} className="text-gray-400 hover:text-white">
          <X className="w-4 h-4 mr-2" />
          Quit Quiz
        </Button>
        {isAnswered && (
          <Button onClick={goToNextQuestion} className="bg-dark-primary text-dark-primary-foreground hover:bg-dark-primary/90">
            Next
          </Button>
        )}
      </footer>
    </div>
  );
}
