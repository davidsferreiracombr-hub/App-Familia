"use client";

import { useState } from 'react';
import type { QuizCategory } from '@/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import quizData from '@/data/quiz.json';
import { CategorySelection } from './category-selection';
import { GameScreen } from './game-screen';
import { ResultsScreen } from './results-screen';
import { cn } from '@/lib/utils';

const categories: QuizCategory[] = quizData.categories;

export default function QuizPage() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'results'>('intro');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [score, setScore] = useState(0);

  const handleCategorySelect = (category: QuizCategory) => {
    const shuffledQuestions = [...category.questions].sort(() => 0.5 - Math.random());
    const gameQuestions = shuffledQuestions.slice(0, 10); // 10 questions per quiz
    
    setSelectedCategory({ ...category, questions: gameQuestions });
    setGameState('playing');
    setScore(0);
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setGameState('results');
  };

  const handlePlayAgain = () => {
    setGameState('intro');
    setSelectedCategory(null);
    setScore(0);
  };
  
  const handleQuit = () => {
    setGameState('intro');
    setSelectedCategory(null);
    setScore(0);
  }

  return (
    <div className={cn(
        "min-h-screen font-body flex flex-col items-center transition-colors duration-500",
        gameState === 'intro' ? 'quiz-dark bg-background text-foreground' : 
        gameState === 'playing' ? 'quiz-light bg-background text-foreground' :
        'quiz-dark bg-background text-foreground' 
      )}>
        {gameState === 'intro' ? (
           <div className="w-full max-w-4xl mx-auto">
             <header className="relative flex justify-center items-center my-8 h-10 px-4">
               <Link href="/home" className="absolute left-4 flex items-center gap-2 text-primary hover:underline">
                 <ArrowLeft className="w-5 h-5" />
                 Voltar
               </Link>
             </header>
              <CategorySelection categories={categories} onSelectCategory={handleCategorySelect} />
           </div>
        ) : (
          <div className="w-full max-w-md mx-auto flex-grow flex flex-col justify-center p-4">
            {gameState === 'playing' && selectedCategory && (
              <GameScreen 
                category={selectedCategory} 
                onQuizComplete={handleQuizComplete} 
                onQuit={handleQuit}
              />
            )}
            {gameState === 'results' && selectedCategory && (
              <ResultsScreen 
                score={score}
                totalQuestions={selectedCategory.questions.length}
                onPlayAgain={handlePlayAgain}
                onGoHome={handleQuit}
              />
            )}
          </div>
        )}
    </div>
  )
}
