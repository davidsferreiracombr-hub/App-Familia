"use client";

import { useState, useMemo, useCallback } from 'react';
import type { QuizCategory, Question } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface GameScreenProps {
  category: QuizCategory;
  onQuizComplete: (finalScore: number, answers: string[]) => void;
  onQuit: () => void;
}

export function GameScreen({ category, onQuizComplete, onQuit }: GameScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showContent, setShowContent] = useState(true);
  const [playerAnswers, setPlayerAnswers] = useState<string[]>([]);

  const currentQuestion = useMemo(() => category.questions[currentQuestionIndex], [category, currentQuestionIndex]);
  const progress = ((currentQuestionIndex) / category.questions.length) * 100;

  const goToNextQuestion = useCallback(() => {
    setShowContent(false);
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        onQuizComplete(score, [...playerAnswers, selectedAnswer || '']);
      }
      setShowContent(true);
      setIsAnswered(false);
      setSelectedAnswer(null);
    }, 500); // Increased delay to allow seeing the result
  }, [currentQuestionIndex, category.questions.length, onQuizComplete, score, playerAnswers, selectedAnswer]);
  

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    const isCorrect = option === currentQuestion.answer;
    setIsAnswered(true);
    setSelectedAnswer(option);
    setPlayerAnswers(prev => [...prev, option]);

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      goToNextQuestion();
    }, 1200); // Auto-advance after 1.2 seconds
  };

  return (
    <div className="w-full h-full flex flex-col p-6">
      <header className="mb-6">
        <div className="flex justify-between items-center text-muted-foreground text-sm mb-2">
          <p>Questão {currentQuestionIndex + 1} de {category.questions.length}</p>
          <Button variant="ghost" size="icon" onClick={onQuit} className="h-8 w-8">
            <X className="w-5 h-5 text-gray-400" />
          </Button>
        </div>
        <Progress value={progress} className="h-2 bg-white/10" />
      </header>

      <main className={cn("flex-grow flex flex-col justify-center transition-opacity duration-300", showContent ? 'opacity-100' : 'opacity-0')}>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-8 text-white">
          {currentQuestion.question}
        </h2>

        <div className="space-y-4">
          {currentQuestion.options.map((option) => {
            const isSelected = option === selectedAnswer;
            const isCorrectAnswer = option === currentQuestion.answer;

            return (
              <button
                key={option}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered}
                className={cn(
                  'w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between text-base font-semibold',
                  'border-transparent bg-white/10 text-white',
                   !isAnswered && 'hover:bg-white/20',
                   isAnswered && isCorrectAnswer && 'border-green-500 bg-green-500/20 text-white',
                   isAnswered && !isCorrectAnswer && isSelected && 'border-red-500 bg-red-500/20 text-white',
                )}
              >
                <span>{option}</span>
                {isAnswered && isCorrectAnswer && (
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-white bg-green-500",
                  )}>
                    <Check className="w-4 h-4" />
                  </div>
                )}
                 {isAnswered && !isCorrectAnswer && isSelected && (
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-white bg-red-500",
                  )}>
                    <X className="w-4 h-4" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </main>

      <footer className="mt-8 h-12">
        {/* Footer is empty as per new design */}
      </footer>
    </div>
  );
}
