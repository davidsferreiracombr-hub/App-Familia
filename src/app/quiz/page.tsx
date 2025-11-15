"use client";

import { useState } from 'react';
import type { QuizCategory, Question } from '@/types';
import Link from 'next/link';
import { ArrowLeft, Brain } from 'lucide-react';
import quizData from '@/data/quiz.json';
import { CategorySelection } from './category-selection';
import { GameScreen } from './game-screen';
import { ResultsScreen } from './results-screen';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { IntroCard } from '@/components/intro-card';
import { ModeSelection } from './mode-selection';
import { ThemeToggle, useTheme } from '@/components/theme-toggle';
import { TimeSelection } from './time-selection';
import { RoomInstructions } from './room-instructions';

const categories: QuizCategory[] = quizData.categories;

type GameState = 'intro' | 'mode_selection' | 'room_instructions' | 'category_selection' | 'time_selection' | 'playing' | 'results';

export default function QuizPage() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [score, setScore] = useState(0);
  const [quizMode, setQuizMode] = useState<'family' | 'room' | null>(null);
  const [playerAnswers, setPlayerAnswers] = useState<string[]>([]);
  const [timePerQuestion, setTimePerQuestion] = useState(0); // 0 for no timer
  const { theme, getThemeClass } = useTheme();

  const handleModeSelect = (mode: 'family' | 'room') => {
    setQuizMode(mode);
    if (mode === 'room') {
      setGameState('room_instructions');
    } else {
      setGameState('category_selection');
    }
  };

  const handleCategorySelect = (category: QuizCategory) => {
    const shuffledQuestions = [...category.questions].sort(() => 0.5 - Math.random());
    const quizQuestions = shuffledQuestions.slice(0, 30);
    
    setSelectedCategory({ ...category, questions: quizQuestions });
    
    if (quizMode === 'room') {
      setGameState('time_selection');
    } else {
      setTimePerQuestion(0);
      setGameState('playing');
    }

    setScore(0);
    setPlayerAnswers([]);
  };

  const handleTimeSelect = (time: number) => {
    setTimePerQuestion(time);
    setGameState('playing');
  }
  
  const handleQuizComplete = (finalScore: number, answers: string[]) => {
    setScore(finalScore);
    setPlayerAnswers(answers);
    setGameState('results');
  };
  
  const handlePlayAgain = () => {
    setGameState('mode_selection');
    setSelectedCategory(null);
    setScore(0);
    setPlayerAnswers([]);
  };
  
  const handleQuit = () => {
    setGameState('intro');
    setSelectedCategory(null);
    setScore(0);
    setQuizMode(null);
    setPlayerAnswers([]);
    setTimePerQuestion(0);
  }
  
  const renderContent = () => {
    switch (gameState) {
      case 'intro':
        return (
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen p-4">
                 <header className="w-full flex justify-between items-center py-4 px-2">
                    <Link href="/home" passHref>
                        <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                            <span className="hidden sm:inline">Voltar</span>
                        </Button>
                    </Link>
                    <ThemeToggle />
                </header>
                <div className='flex-grow flex items-center justify-center w-full'>
                    <IntroCard 
                        icon={Brain}
                        title="Quiz Interativo"
                        description="Desafie seu conhecimento em 12 categorias diferentes e veja quem sabe mais!"
                        buttonText="Começar Agora"
                        onButtonClick={() => setGameState('mode_selection')}
                    />
                </div>
            </div>
        );
      case 'mode_selection':
        return <ModeSelection onSelect={handleModeSelect} onBack={() => setGameState('intro')} />;
      
      case 'room_instructions':
        return <RoomInstructions onContinue={() => setGameState('category_selection')} onBack={() => setGameState('mode_selection')} />;
      
      case 'category_selection':
        const backState = quizMode === 'room' ? 'room_instructions' : 'mode_selection';
        return (
            <div className="w-full max-w-4xl mx-auto">
                 <header className="w-full flex justify-between items-center py-4 px-2">
                    <Button variant="ghost" onClick={() => setGameState(backState)} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="hidden sm:inline">Voltar</span>
                    </Button>
                    <ThemeToggle />
                </header>
                <CategorySelection categories={categories} onSelectCategory={handleCategorySelect} />
            </div>
        );
      case 'time_selection':
        return (
          <div className="w-full max-w-4xl mx-auto">
            <header className="w-full flex justify-between items-center py-4 px-2">
                <Button variant="ghost" onClick={() => setGameState('category_selection')} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    <span className="hidden sm:inline">Voltar</span>
                </Button>
                <ThemeToggle />
            </header>
            <TimeSelection onTimeSelect={handleTimeSelect} />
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
                timePerQuestion={timePerQuestion}
              />
            )}
          </div>
        );
      case 'results':
        return (
            <div className="w-full max-w-2xl mx-auto flex-grow flex flex-col justify-center p-4">
                {selectedCategory && (
                    <ResultsScreen 
                        score={score}
                        totalQuestions={selectedCategory.questions.length}
                        onPlayAgain={handlePlayAgain}
                        onGoHome={handleQuit}
                        mode={quizMode}
                        questions={selectedCategory.questions}
                        playerAnswers={playerAnswers}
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
        theme === 'light' ? '' : 'dark', // Apply dark class for shadcn dark mode
        getThemeClass()
      )}>
        {renderContent()}
    </div>
  )
}
