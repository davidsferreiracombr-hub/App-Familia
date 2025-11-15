"use client";

import { Button } from '@/components/ui/button';
import { Award, Share2 } from 'lucide-react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

export function ResultsScreen({ score, totalQuestions, onPlayAgain }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="w-full text-center flex flex-col items-center justify-center p-6">
      <header className='mb-8'>
         <h1 className="text-2xl font-bold text-gray-300">Quiz Result</h1>
      </header>

      <main className='flex flex-col items-center'>
        <div className="mb-6 relative">
          <Award className="w-48 h-48 text-yellow-400" strokeWidth={1}/>
          <span className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-sm bg-yellow-500 text-white px-2 py-0.5 rounded'>WINNER</span>
        </div>
        
        <h2 className="text-3xl font-bold text-white">Congratulations!</h2>
        <p className="text-gray-400 mt-2 mb-6 max-w-xs">
          You have successfully completed the quiz.
        </p>

        <div className='bg-dark-card/50 p-4 rounded-lg w-full max-w-xs'>
          <p className='text-sm text-gray-400'>YOUR SCORE</p>
          <p className='text-4xl font-bold text-white'>
            <span className='text-green-400'>{score}</span> / {totalQuestions}
          </p>
        </div>
      </main>

      <footer className="mt-10 w-full max-w-xs flex flex-col gap-4">
        <Button variant="outline" className="bg-transparent border-dark-primary text-dark-primary hover:bg-dark-primary/10">
          <Share2 className="mr-2 h-4 w-4" />
          Share Results
        </Button>
        <Button onClick={onPlayAgain} className="bg-dark-primary text-dark-primary-foreground hover:bg-dark-primary/90" size="lg">
          Take New Quiz
        </Button>
      </footer>
    </div>
  );
}
