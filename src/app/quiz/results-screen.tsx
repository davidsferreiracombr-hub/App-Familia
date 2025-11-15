"use client";

import { Button } from '@/components/ui/button';
import { Award } from 'lucide-react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function ResultsScreen({ score, totalQuestions, onPlayAgain, onGoHome }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="w-full text-center flex flex-col items-center justify-center p-6">
      <div className="bg-card rounded-2xl p-8 shadow-xl w-full max-w-md">
        <header className='mb-6'>
          <h1 className="text-2xl font-bold text-card-foreground">Resultados</h1>
        </header>

        <main className='flex flex-col items-center'>
          <Award className="w-32 h-32 text-yellow-400" strokeWidth={1.5}/>
          
          <h2 className="text-3xl font-bold text-card-foreground mt-4">Você venceu!</h2>
          
          <p className="text-muted-foreground mt-4 mb-2">Sua Pontuação:</p>
          <p className='text-5xl font-bold text-foreground'>
            {score} <span className='text-xl text-muted-foreground'>/ {totalQuestions}</span>
          </p>
        </main>

        <footer className="mt-10 w-full flex flex-col gap-4">
          <Button onClick={onPlayAgain} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
            Jogar Novamente
          </Button>
          <Button onClick={onGoHome} variant="ghost" className="w-full">
            Página Inicial
          </Button>
        </footer>
      </div>
    </div>
  );
}
