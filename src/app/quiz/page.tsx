"use client";

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl mx-auto">
        <header className="relative flex justify-center items-center mb-10">
          <Link href="/" className="absolute left-0 flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
          <div className="text-center">
            <h1 className="text-4xl font-bold font-headline text-primary">Quiz Interativo</h1>
            <p className="text-muted-foreground">Está pronto para o desafio?</p>
          </div>
        </header>

        <main>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Prepare-se para Jogar!</CardTitle>
              <CardDescription>
                Escolha uma categoria e teste seus conhecimentos. São 6 categorias com 5 perguntas cada.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nickname">Seu Nome</Label>
                <Input id="nickname" placeholder="Como podemos te chamar?" />
              </div>
              <Button className="w-full" size="lg">Começar o Quiz</Button>
               <p className="text-xs text-center text-muted-foreground pt-4">
                Em breve, você poderá escolher entre as categorias: Ciências, História, Esportes, Cultura Pop, Geografia e Variedades.
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
