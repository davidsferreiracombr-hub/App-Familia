"use client";

import { useState } from 'react';
import type { QuizCategory } from '@/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import quizData from '@/data/quiz.json';
import { CategorySelection } from './category-selection';
import { GameScreen } from './game-screen';
import { ResultsScreen } from './results-screen';

const categories: QuizCategory[] = quizData.categories;

export default function QuizPage() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'results'>('intro');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [score, setScore] = useState(0);

  const handleCategorySelect = (category: QuizCategory) => {
    // Shuffle questions and select the first 30
    const shuffledQuestions = [...category.questions].sort(() => 0.5 - Math.random());
    const gameQuestions = shuffledQuestions.slice(0, 30);
    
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

  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <header className="relative flex justify-center items-center mb-10 h-10">
          <Link href="/home" className="absolute left-0 flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
          <div className="text-center">
            <h1 className="text-4xl font-bold font-headline text-primary">Quiz Interativo</h1>
          </div>
        </header>

        <main className="transition-all duration-300">
          {gameState === 'intro' && (
            <CategorySelection categories={categories} onSelectCategory={handleCategorySelect} />
          )}
          {gameState === 'playing' && selectedCategory && (
            <GameScreen 
              category={selectedCategory} 
              onQuizComplete={handleQuizComplete} 
            />
          )}
          {gameState === 'results' && selectedCategory && (
            <ResultsScreen 
              score={score}
              totalQuestions={selectedCategory.questions.length}
              onPlayAgain={handlePlayAgain}
            />
          )}
        </main>
      </div>
    </div>
  )
}
