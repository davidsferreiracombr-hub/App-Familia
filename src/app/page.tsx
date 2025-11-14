"use client";

import { ArrowRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from 'next/link';

export default function Home() {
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
            <Card className="h-full transform transition-transform hover:scale-105 hover:shadow-xl flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Brincadeiras em Família</CardTitle>
                <CardDescription>+100 ideias para se divertir e criar memórias.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">Explore uma vasta coleção de atividades para todas as idades, desde jogos de movimento a desafios criativos.</p>
              </CardContent>
              <div className="p-6 pt-0 flex justify-end items-center">
                  <span className="text-primary font-semibold mr-2 group-hover:mr-3 transition-all">Começar</span>
                  <ArrowRight className="w-5 h-5 text-primary" />
              </div>
            </Card>
          </Link>
          
          <Link href="/quiz" className="group">
            <Card className="h-full transform transition-transform hover:scale-105 hover:shadow-xl flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Quiz Interativo</CardTitle>
                <CardDescription>Desafie a família e veja quem sabe mais!</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">Jogue sozinho ou em uma sala com até 6 pessoas, cada um no seu dispositivo. Quem será o grande campeão?</p>
              </CardContent>
               <div className="p-6 pt-0 flex justify-end items-center">
                  <span className="text-primary font-semibold mr-2 group-hover:mr-3 transition-all">Jogar Agora</span>
                  <ArrowRight className="w-5 h-5 text-primary" />
              </div>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
}
