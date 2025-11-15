"use client";

import { ArrowRight, Brain, Gamepad2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col items-center justify-center p-4">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold font-headline text-primary tracking-tight">
          Momentos em Família
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Fortalecendo laços com diversão e aprendizado.
        </p>
      </header>

      <main className="w-full max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link href="/brincadeiras" className="group">
            <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-card/50 border-none shadow-xl text-center p-6 items-center">
              <CardHeader className="p-0">
                 <div className="mb-6">
                    <Gamepad2 className='w-16 h-16 text-primary mx-auto'/>
                </div>
                <CardTitle className="text-2xl font-bold font-headline text-foreground">Brincadeiras em Família</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow mt-2">
                <p className="text-muted-foreground">Explore +100 atividades para todas as idades, da criatividade ao movimento.</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/quiz" className="group">
            <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-primary/50 bg-card/50 border-none shadow-xl text-center p-6 items-center">
              <CardHeader className="p-0">
                <div className="mb-6">
                    <Brain className='w-16 h-16 text-primary mx-auto'/>
                </div>
                <CardTitle className="text-2xl font-bold font-headline text-foreground">Quiz Interativo</CardTitle>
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
  );
}
