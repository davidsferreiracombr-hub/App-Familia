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
import { ThemeToggle, useTheme } from '@/components/theme-toggle';

export default function HomePage() {
  const { getThemeClass } = useTheme();

  return (
    <div className={cn(
        "min-h-screen font-body flex flex-col items-center justify-center p-4 transition-colors duration-500",
        getThemeClass(),
        "bg-background text-foreground"
      )}>
        <header className="w-full max-w-4xl flex justify-between items-center py-4 px-2">
          <Link href="/" passHref>
            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Voltar</span>
            </Button>
          </Link>
          <ThemeToggle />
        </header>

      <div className="flex-grow flex flex-col items-center justify-center w-full">
        <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
            Momentos em Família
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
            Fortalecendo laços com diversão e aprendizado.
            </p>
        </header>

        <main className="w-full max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/brincadeiras" className="group">
                <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-card border-none shadow-xl text-center p-6 items-center rounded-2xl">
                <CardHeader className="p-0">
                    <div className="mb-6">
                        <Gamepad2 className='w-16 h-16 text-primary mx-auto'/>
                    </div>
                    <CardTitle className="text-2xl font-bold font-headline text-card-foreground">Brincadeiras em Família</CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-grow mt-2">
                    <p className="text-muted-foreground">Explore +100 atividades para todas as idades, da criatividade ao movimento.</p>
                </CardContent>
                </Card>
            </Link>
            
            <Link href="/quiz" className="group">
                <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-card border-none shadow-xl text-center p-6 items-center rounded-2xl">
                <CardHeader className="p-0">
                    <div className="mb-6">
                        <Brain className='w-16 h-16 text-primary mx-auto'/>
                    </div>
                    <CardTitle className="text-2xl font-bold font-headline text-card-foreground">Quiz Interativo</CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-grow mt-2">
                    <p className="text-muted-foreground">Desafie seu conhecimento em 12 categorias diferentes e veja quem sabe mais!</p>
                </CardContent>
                </Card>
            </Link>
            </div>
        </main>

        <footer className="text-center mt-16 text-muted-foreground text-sm">
            <p>Desenvolvido com ❤️ para criar momentos inesquecíveis.</p>
        </footer>
      </div>
    </div>
  );
}
