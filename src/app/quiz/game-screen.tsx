"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { QuizCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, X } from 'lucide-react';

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

  const goToNextQuestion = useCallback(() => {
    setShowContent(false);
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        onQuizComplete(score);
      }
    }, 500); // Meio segundo para a transição
  }, [currentQuestionIndex, category.questions.length, onQuizComplete, score]);
  

  useEffect(() => {
    if (isAnswered) {
      const timer = setTimeout(() => {
        goToNextQuestion();
      }, 1500); // Avança automaticamente após 1.5 segundos
      return () => clearTimeout(timer);
    }
  }, [isAnswered, goToNextQuestion]);


  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowContent(true);
  }, [currentQuestion]);

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  return (
    <div className="w-full h-full flex flex-col p-6 text-white">
      <header className="mb-6">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-300">{category.title}</h2>
            <Button variant="ghost" onClick={onQuit} className="text-gray-400 hover:text-white h-auto p-0">
                <X className="w-6 h-6" />
            </Button>
        </div>
        <p className="text-sm font-semibold text-dark-primary mt-1">
          Questão {String(currentQuestionIndex + 1).padStart(2, '0')} / {category.questions.length}
        </p>
      </header>

      <main className={cn("flex-grow flex flex-col justify-center transition-opacity duration-500", showContent ? 'opacity-100' : 'opacity-0')}>
        <p className="text-xl md:text-2xl font-semibold text-center mb-10">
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
                  'w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between text-lg',
                  'border-dark-border bg-dark-card/50',
                   !isAnswered && 'hover:bg-dark-primary/20 hover:border-dark-primary',
                   isAnswered && isCorrect && (isSelected || !isSelected) && 'border-green-500 bg-green-500/10',
                   isAnswered && isSelected && !isCorrect && 'border-red-500 bg-red-500/10',
                )}
              >
                <span className="font-medium">{option}</span>
                {isAnswered && isCorrect && isSelected && (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                )}
                {isAnswered && isCorrect && !isSelected && (
                  <div/>
                )}
                {isAnswered && !isCorrect && isSelected && (
                  <XCircle className="w-6 h-6 text-red-500" />
                )}
              </button>
            );
          })}
        </div>
      </main>

      <footer className="h-10 mt-8">
        {/* Footer pode ser usado para espaçamento ou outros elementos futuros */}
      </footer>
    </div>
  );
}
