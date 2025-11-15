"use client";

import { Brain, Gamepad2, ArrowLeft } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export default function HomePage() {
  return (
    <div className={cn(
        "min-h-screen text-foreground font-body flex flex-col items-center justify-center p-4 relative",
        "quiz-dark bg-background"
      )}>
        <Link href="/" passHref>
          <Button variant="ghost" className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white">
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Button>
        </Link>
        <div className="absolute top-8 right-8">
            <ThemeToggle />
        </div>

      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold font-headline text-dark-card-foreground tracking-tight">
          Momentos em Família
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          Fortalecendo laços com diversão e aprendizado.
        </p>
      </header>

      <main className="w-full max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link href="/brincadeiras" className="group">
            <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-dark-card border-none shadow-xl text-center p-6 items-center rounded-2xl">
              <CardHeader className="p-0">
                 <div className="mb-6">
                    <Gamepad2 className='w-16 h-16 text-dark-primary mx-auto'/>
                </div>
                <CardTitle className="text-2xl font-bold font-headline text-dark-card-foreground">Brincadeiras em Família</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow mt-2">
                <p className="text-gray-400">Explore +100 atividades para todas as idades, da criatividade ao movimento.</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/quiz" className="group">
            <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-dark-card border-none shadow-xl text-center p-6 items-center rounded-2xl">
              <CardHeader className="p-0">
                <div className="mb-6">
                    <Brain className='w-16 h-16 text-dark-primary mx-auto'/>
                </div>
                <CardTitle className="text-2xl font-bold font-headline text-dark-card-foreground">Quiz Interativo</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow mt-2">
                <p className="text-gray-400">Desafie seu conhecimento em 12 categorias diferentes e veja quem sabe mais!</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>

      <footer className="text-center mt-16 text-gray-500 text-sm">
        <p>Desenvolvido com ❤️ para criar momentos inesquecíveis.</p>
      </footer>
    </div>
  );
}
