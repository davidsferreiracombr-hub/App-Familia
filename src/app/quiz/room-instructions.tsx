"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Edit, CheckSquare, Trophy } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface RoomInstructionsProps {
  onContinue: () => void;
  onBack: () => void;
}

const steps = [
    {
        icon: Edit,
        title: "1. Prepare-se",
        description: "Cada jogador precisa de um papel e caneta para anotar o nome e as respostas."
    },
    {
        icon: CheckSquare,
        title: "2. Anote as Respostas",
        description: "Para cada pergunta, anote a letra da opção que você acha que está correta (A, B, C ou D)."
    },
    {
        icon: Trophy,
        title: "3. Corrija e Pontue",
        description: "No final, o gabarito aparecerá na tela. Corrija suas respostas e some seus pontos. Quem acertar mais, vence!"
    }
]

export function RoomInstructions({ onContinue, onBack }: RoomInstructionsProps) {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen p-4">
      <header className="w-full flex justify-between items-center py-4 px-2">
        <Button
          variant="ghost"
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Voltar</span>
        </Button>
        <ThemeToggle />
      </header>
      <div className="flex-grow flex flex-col justify-center text-center w-full">
        <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Como Jogar o Modo Sala
        </h1>
        <p className="text-muted-foreground text-lg mb-12">Uma disputa com papel e caneta!</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {steps.map(step => {
                const Icon = step.icon;
                return (
                    <Card key={step.title} className="bg-card border-border shadow-lg text-center p-6 flex flex-col items-center rounded-2xl">
                        <CardHeader className="p-0 mb-4">
                             <div className="mb-4 bg-background p-4 rounded-full inline-flex items-center justify-center">
                                <Icon className="w-8 h-8 text-foreground" />
                            </div>
                            <CardTitle className="text-xl font-bold font-headline text-card-foreground">
                                {step.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <CardDescription>
                                {step.description}
                            </CardDescription>
                        </CardContent>
                    </Card>
                )
            })}
        </div>

        <Button size="lg" className="w-full max-w-sm mx-auto" onClick={onContinue}>
          Entendido, vamos jogar!
        </Button>
      </div>
    </div>
  );
}
