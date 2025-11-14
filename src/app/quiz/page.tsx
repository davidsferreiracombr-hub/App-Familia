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
      <div className="w-full max-w-4xl mx-auto">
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
              <CardTitle>Crie ou entre em uma sala</CardTitle>
              <CardDescription>
                Chame a família e os amigos! Jogue com até 6 pessoas na mesma sala, cada um no seu dispositivo.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nickname">Seu Nome</Label>
                <Input id="nickname" placeholder="Como devemos te chamar?" />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="w-full">Criar uma Sala</Button>
                <div className="flex items-center gap-2">
                   <div className="flex-grow border-t border-muted-foreground"></div>
                    <span className="text-muted-foreground text-xs">OU</span>
                    <div className="flex-grow border-t border-muted-foreground"></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Input placeholder="Código da Sala" className="flex-grow"/>
                    <Button variant="secondary" className="w-full sm:w-auto">Entrar na Sala</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
