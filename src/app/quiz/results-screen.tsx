"use client";

import { Button } from '@/components/ui/button';
import { Award, CheckCircle, XCircle } from 'lucide-react';
import type { Question } from '@/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
  mode: 'family' | 'room' | null;
  questions: Question[];
  playerAnswers: string[];
}

export function ResultsScreen({ score, totalQuestions, onPlayAgain, onGoHome, mode, questions, playerAnswers }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  if (mode === 'room') {
    return (
        <div className="w-full text-center flex flex-col items-center justify-center p-2 sm:p-6">
            <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-xl w-full">
                <header className='mb-6'>
                    <h1 className="text-2xl font-bold text-card-foreground">Gabarito do Quiz</h1>
                    <p className="text-muted-foreground mt-2">Confira as respostas e veja sua pontuação!</p>
                </header>

                <Accordion type="single" collapsible className="w-full text-left">
                    {questions.map((q, index) => {
                        const playerAnswer = playerAnswers[index];
                        const isCorrect = playerAnswer === q.answer;
                        return (
                            <AccordionItem value={`item-${index}`} key={q.id}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-3">
                                        {isCorrect ? (
                                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                        ) : (
                                            <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                                        )}
                                        <span className="flex-1">{index + 1}. {q.question}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pl-8">
                                    <p>Sua resposta: <span className={cn(isCorrect ? "text-green-500" : "text-red-500", "font-semibold")}>{playerAnswer || "Não respondida"}</span></p>
                                    <p>Resposta correta: <span className="text-blue-500 font-semibold">{q.answer}</span></p>
                                </AccordionContent>
                            </AccordionItem>
                        );
                    })}
                </Accordion>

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


  return (
    <div className="w-full text-center flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-xl w-full max-w-md">
        <header className='mb-6'>
          <h1 className="text-2xl font-bold text-card-foreground">Resultados</h1>
        </header>

        <main className='flex flex-col items-center'>
            <>
                <Award className="w-24 h-24 md:w-32 md:h-32 text-yellow-400" strokeWidth={1.5}/>
                <h2 className="text-3xl font-bold text-card-foreground mt-4">Parabéns!</h2>
                <p className="text-muted-foreground mt-4 mb-2">Sua Pontuação:</p>
                <p className='text-5xl font-bold text-foreground'>
                    {score} <span className='text-xl text-muted-foreground'>/ {totalQuestions}</span>
                </p>
            </>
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
