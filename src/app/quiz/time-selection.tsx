"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timer } from "lucide-react";

interface TimeSelectionProps {
    onTimeSelect: (time: number) => void;
}

const timeOptions = [
    { time: 10, label: "10 Segundos", description: "Ritmo rápido e dinâmico." },
    { time: 20, label: "20 Segundos", description: "Tempo padrão para pensar." },
    { time: 30, label: "30 Segundos", description: "Mais tempo para refletir." },
    { time: 0, label: "Sem Tempo", description: "Jogue no seu próprio ritmo." },
];

export function TimeSelection({ onTimeSelect }: TimeSelectionProps) {
    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen p-4">
            <div className="text-center mb-12 flex-grow flex flex-col justify-center">
                <h1 className="text-3xl md:text-4xl font-bold font-headline">Tempo por Pergunta</h1>
                <p className="text-muted-foreground mt-2">Escolha quanto tempo você terá para responder.</p>
            </div>
            <main className="w-full max-w-4xl mb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {timeOptions.map((option) => (
                        <Card
                            key={option.time}
                            onClick={() => onTimeSelect(option.time)}
                            className="bg-card border-border shadow-xl text-center p-6 flex flex-col items-center rounded-2xl cursor-pointer transition-transform hover:scale-105"
                        >
                            <CardHeader className="p-0 flex flex-col items-center">
                                <div className="mb-4 bg-background p-4 rounded-full inline-flex items-center justify-center">
                                    <Timer className="w-8 h-8 text-foreground" />
                                </div>
                                <CardTitle className="text-xl font-bold font-headline text-card-foreground mb-2">
                                    {option.label}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <p className="text-muted-foreground text-sm">
                                    {option.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}
