"use client";

import { Button } from '@/components/ui/button';
import { Award, Trophy } from 'lucide-react';
import type { QuizRoom } from '@/types';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
  mode: 'family' | 'room' | null;
  room: QuizRoom | null;
}

export function ResultsScreen({ score, totalQuestions, onPlayAgain, onGoHome, mode, room }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  const sortedScores = room ? Object.entries(room.playerScores).sort(([, a], [, b]) => b - a) : [];
  const winnerScore = sortedScores.length > 0 ? sortedScores[0][1] : 0;

  return (
    <div className="w-full text-center flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-xl w-full max-w-md">
        <header className='mb-6'>
          <h1 className="text-2xl font-bold text-card-foreground">Resultados</h1>
        </header>

        <main className='flex flex-col items-center'>
          {mode === 'family' ? (
             <>
                <Award className="w-24 h-24 md:w-32 md:h-32 text-yellow-400" strokeWidth={1.5}/>
                <h2 className="text-3xl font-bold text-card-foreground mt-4">Parabéns!</h2>
                <p className="text-muted-foreground mt-4 mb-2">Sua Pontuação:</p>
                <p className='text-5xl font-bold text-foreground'>
                  {score} <span className='text-xl text-muted-foreground'>/ {totalQuestions}</span>
                </p>
             </>
          ) : (
            <>
                <Trophy className="w-24 h-24 md:w-32 md:h-32 text-yellow-400" strokeWidth={1.5}/>
                <h2 className="text-3xl font-bold text-card-foreground mt-4">
                  {sortedScores.length > 0 ? `${room?.playerNames[sortedScores[0][0]]} Venceu!` : 'Fim de Jogo!'}
                </h2>
                <div className='w-full mt-6 text-left'>
                    <h3 className='font-bold text-lg mb-2'>Placar Final:</h3>
                    <ul className='space-y-2'>
                        {sortedScores.map(([uid, scr]) => (
                            <li key={uid} className='flex justify-between items-center bg-background/50 p-3 rounded-lg'>
                                <span className='font-semibold'>{room?.playerNames[uid]}</span>
                                <span className='font-bold text-primary'>{scr} / {totalQuestions}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </>
          )}
        </main>

        <footer className="mt-10 w-full flex flex-col gap-4">
          <Button onClick={onPlayAgain} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
            {mode === 'family' ? 'Jogar Novamente' : 'Nova Sala'}
          </Button>
          <Button onClick={onGoHome} variant="ghost" className="w-full">
            Página Inicial
          </Button>
        </footer>
      </div>
    </div>
  );
}
