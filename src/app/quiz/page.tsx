"use client";

import { useState } from 'react';
import type { QuizCategory } from '@/types';
import Link from 'next/link';
import { ArrowLeft, Brain } from 'lucide-react';
import quizData from '@/data/quiz.json';
import { CategorySelection } from './category-selection';
import { GameScreen } from './game-screen';
import { ResultsScreen } from './results-screen';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { IntroCard } from '@/components/intro-card';

const categories: QuizCategory[] = quizData.categories;

type GameState = 'intro' | 'category_selection' | 'playing' | 'results';

export default function QuizPage() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [score, setScore] = useState(0);

  const handleCategorySelect = (category: QuizCategory) => {
    const shuffledQuestions = [...category.questions].sort(() => 0.5 - Math.random());
    setSelectedCategory({ ...category, questions: shuffledQuestions.slice(0, 30) });
    setGameState('playing');
    setScore(0);
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setGameState('results');
  };

  const handlePlayAgain = () => {
    setGameState('category_selection');
    setSelectedCategory(null);
    setScore(0);
  };
  
  const handleQuit = () => {
    setGameState('intro');
    setSelectedCategory(null);
    setScore(0);
  }

  const renderContent = () => {
    switch (gameState) {
      case 'intro':
        return (
            <div className="w-full max-w-4xl mx-auto">
                <header className="relative flex justify-center items-center my-8 h-10 px-4">
                    <Link href="/home" passHref>
                        <Button variant="ghost" className="absolute left-4 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                            Voltar
                        </Button>
                    </Link>
                </header>
                <div className='flex-grow flex items-center justify-center w-full'>
                    <IntroCard 
                        icon={Brain}
                        title="Quiz Interativo"
                        description="Desafie seu conhecimento em 12 categorias diferentes e veja quem sabe mais!"
                        buttonText="Começar Agora"
                        onButtonClick={() => setGameState('category_selection')}
                    />
                </div>
            </div>
        );
      case 'category_selection':
        return (
            <div className="w-full max-w-4xl mx-auto">
                <header className="relative flex justify-center items-center my-8 h-10 px-4">
                    <Button variant="ghost" onClick={handleQuit} className="absolute left-4 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        Voltar
                    </Button>
                </header>
                <CategorySelection categories={categories} onSelectCategory={handleCategorySelect} />
            </div>
        );
      case 'playing':
        return (
          <div className="w-full max-w-md mx-auto flex-grow flex flex-col justify-center p-4">
            {selectedCategory && (
              <GameScreen 
                category={selectedCategory} 
                onQuizComplete={handleQuizComplete} 
                onQuit={handlePlayAgain}
              />
            )}
          </div>
        );
      case 'results':
        return (
            <div className="w-full max-w-md mx-auto flex-grow flex flex-col justify-center p-4">
                {selectedCategory && (
                    <ResultsScreen 
                        score={score}
                        totalQuestions={selectedCategory.questions.length}
                        onPlayAgain={handlePlayAgain}
                        onGoHome={handleQuit}
                    />
                )}
            </div>
        );
      default:
        return null;
    }
  }

  return (
    <div className={cn(
        "min-h-screen font-body flex flex-col items-center transition-colors duration-500",
        "quiz-dark bg-background text-foreground"
      )}>
        {renderContent()}
    </div>
  )
}
