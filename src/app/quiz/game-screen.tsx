
"use client";

import { useState, useMemo, useCallback, useEffect } from 'react';
import type { QuizCategory, Question } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface GameScreenProps {
  category: QuizCategory;
  onQuizComplete: (finalScore: number, answers: string[]) => void;
  onQuit: () => void;
  timePerQuestion: number; // in seconds, 0 for no timer
}

export function GameScreen({ category, onQuizComplete, onQuit, timePerQuestion }: GameScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showContent, setShowContent] = useState(true);
  const [playerAnswers, setPlayerAnswers] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(timePerQuestion);

  const currentQuestion = useMemo(() => category.questions[currentQuestionIndex], [category, currentQuestionIndex]);
  const progress = ((currentQuestionIndex) / category.questions.length) * 100;
  const timeProgress = timePerQuestion > 0 ? (timeLeft / timePerQuestion) * 100 : 0;
  const isRoomMode = timePerQuestion > 0;
  
  const goToNextQuestion = useCallback(() => {
    setShowContent(false);
    setTimeout(() => {
      if (currentQuestionIndex < category.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setTimeLeft(timePerQuestion);
        setShowContent(true);
      } else {
        onQuizComplete(score, [...playerAnswers, selectedAnswer || '']);
      }
    }, 500); // 500ms transition
  }, [currentQuestionIndex, category.questions.length, onQuizComplete, score, playerAnswers, selectedAnswer, timePerQuestion]);
  
  const handleTimeUp = useCallback(() => {
    if (isAnswered) return;
    setIsAnswered(true); // Mark as answered to show the correct answer
    setPlayerAnswers(prev => [...prev, '']); // Record no answer
    setTimeout(() => {
        goToNextQuestion();
    }, 1200); // Wait a bit longer so user can see the correct answer
  }, [isAnswered, goToNextQuestion]);
  
  useEffect(() => {
    if (isRoomMode && !isAnswered && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (isRoomMode && !isAnswered && timeLeft === 0) {
      handleTimeUp();
    }
  }, [currentQuestionIndex, isRoomMode, isAnswered, timeLeft, handleTimeUp]);


  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    const isCorrect = option === currentQuestion.answer;
    setIsAnswered(true);
    setSelectedAnswer(option);
    setPlayerAnswers(prev => [...prev, option]);

    if (isCorrect) {
      setScore(score + 1);
    }

    if (!isRoomMode) {
        setTimeout(() => {
          goToNextQuestion();
        }, 1200); // Auto-advance after 1.2 seconds in family mode
    }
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
        <Progress value={progress} className="h-2 bg-foreground/10" />
      </header>

      <main className={cn("flex-grow flex flex-col justify-center transition-opacity duration-300", showContent ? 'opacity-100' : 'opacity-0')}>
        <div className='relative'>
            <h2 className="text-xl md:text-2xl font-bold text-center mb-4 text-foreground">
              {currentQuestion.question}
            </h2>
            {isRoomMode && (
                <div className="absolute -bottom-2 w-full">
                    <Progress value={timeProgress} className="h-1 bg-foreground/20" indicatorClassName="bg-foreground" />
                </div>
            )}
        </div>


        <div className="space-y-4 mt-8">
          {currentQuestion.options.map((option, index) => {
            const isSelected = option === selectedAnswer;
            const isCorrectAnswer = option === currentQuestion.answer;
            const revealCorrect = isAnswered;
            const optionLetter = String.fromCharCode(65 + index);

            return (
              <button
                key={option}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered || isRoomMode}
                className={cn(
                  'w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between text-base font-semibold',
                  'border-transparent bg-foreground/10 text-foreground',
                   !isAnswered && !isRoomMode && 'hover:bg-foreground/20',
                   isRoomMode && 'cursor-default', // Make it clear it's not clickable in room mode
                   revealCorrect && isCorrectAnswer && 'border-green-500 bg-green-500/20 text-white',
                   revealCorrect && !isCorrectAnswer && isSelected && 'border-red-500 bg-red-500/20 text-white',
                )}
              >
                <span><span className='font-bold'>{optionLetter}.</span> {option}</span>
                {revealCorrect && isCorrectAnswer && !isRoomMode && (
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-white bg-green-500",
                  )}>
                    <Check className="w-4 h-4" />
                  </div>
                )}
                 {revealCorrect && !isCorrectAnswer && isSelected && !isRoomMode &&(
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
