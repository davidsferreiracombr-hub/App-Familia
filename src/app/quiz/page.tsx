"use client";

import { useState, useEffect } from 'react';
import type { QuizCategory, QuizRoom } from '@/types';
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
import { RoomLobby } from './room-lobby';
import { useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase/provider';
import { doc, setDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { ThemeToggle, useTheme } from '@/components/theme-toggle';

const categories: QuizCategory[] = quizData.categories;

type GameState = 'intro' | 'mode_selection' | 'room_lobby' | 'category_selection' | 'playing' | 'results';

export default function QuizPage() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [score, setScore] = useState(0);
  const [quizMode, setQuizMode] = useState<'family' | 'room' | null>(null);
  const [room, setRoom] = useState<QuizRoom | null>(null);
  const [playerName, setPlayerName] = useState('');
  const { theme, getThemeClass } = useTheme();

  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const handleModeSelect = (mode: 'family' | 'room') => {
    setQuizMode(mode);
    if (mode === 'family') {
      setGameState('category_selection');
    } else {
      setGameState('room_lobby');
    }
  };

  const handleCategorySelect = (category: QuizCategory) => {
    const shuffledQuestions = [...category.questions].sort(() => 0.5 - Math.random());
    const quizQuestions = shuffledQuestions.slice(0, 30);

    if (quizMode === 'room' && room && user) {
        const roomDocRef = doc(firestore, "quiz_rooms", room.id);
        setDoc(roomDocRef, {
            categoryId: category.id,
            questions: quizQuestions,
            status: 'playing'
        }, { merge: true });
    }
    
    setSelectedCategory({ ...category, questions: quizQuestions });
    setGameState('playing');
    setScore(0);
  };
  
  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    if (quizMode === 'room' && room && user) {
      const roomDocRef = doc(firestore, "quiz_rooms", room.id);
      const newScores = { ...room.playerScores, [user.uid]: finalScore };
       setDoc(roomDocRef, {
        playerScores: newScores
      }, { merge: true });
    }
    setGameState('results');
  };
  
  const handlePlayAgain = () => {
    if (quizMode === 'family') {
        setGameState('category_selection');
    } else {
        setGameState('room_lobby')
    }
    setSelectedCategory(null);
    setScore(0);
  };
  
  const handleQuit = () => {
    setGameState('intro');
    setSelectedCategory(null);
    setScore(0);
    setQuizMode(null);
    setRoom(null);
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
      
      case 'room_lobby':
         return <RoomLobby 
                    onRoomJoined={(joinedRoom, name) => {
                        setRoom(joinedRoom);
                        setPlayerName(name);
                        if (joinedRoom.status === 'playing' && joinedRoom.categoryId) {
                            const category = categories.find(c => c.id === joinedRoom.categoryId);
                            if (category) {
                                setSelectedCategory({
                                    ...category,
                                    questions: joinedRoom.questions,
                                })
                                setGameState('playing');
                            }
                        }
                    }} 
                    onStartGame={handleCategorySelect}
                    onBack={() => setGameState('mode_selection')}
                />;

      case 'category_selection':
        return (
            <div className="w-full max-w-4xl mx-auto">
                 <header className="w-full flex justify-between items-center py-4 px-2">
                    <Button variant="ghost" onClick={handleQuit} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="hidden sm:inline">Voltar</span>
                    </Button>
                    <ThemeToggle />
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
                        room={room}
                        mode={quizMode}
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
        getThemeClass(),
        "bg-background text-foreground"
      )}>
        {renderContent()}
    </div>
  )
}
