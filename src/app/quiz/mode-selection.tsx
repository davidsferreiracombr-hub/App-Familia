'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Wifi, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

interface ModeSelectionProps {
    onSelect: (mode: 'family' | 'room') => void;
    onBack: () => void;
}

export function ModeSelection({ onSelect, onBack }: ModeSelectionProps) {
    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen p-4">
             <header className="relative flex justify-center items-center my-8 h-10 px-4 w-full">
                <Button variant="ghost" onClick={onBack} className="absolute left-4 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                </Button>
                <div className="absolute top-8 right-8">
                    <ThemeToggle />
                </div>
            </header>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline">Escolha um Modo de Jogo</h1>
                <p className="text-muted-foreground mt-2">Jogue com amigos no mesmo lugar ou online.</p>
            </div>
            <main className="w-full max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card
                        onClick={() => onSelect('family')}
                        className="bg-dark-card border-none shadow-xl text-center p-8 flex flex-col items-center rounded-2xl cursor-pointer transition-transform hover:scale-105"
                    >
                        <CardHeader className="p-0 flex flex-col items-center">
                            <div className="mb-6 bg-dark-background p-5 rounded-full inline-flex items-center justify-center">
                                <Users className="w-12 h-12 text-white" />
                            </div>
                            <CardTitle className="text-2xl font-bold font-headline text-dark-card-foreground mb-2">
                                Modo Família
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <p className="text-gray-400">
                                Joguem juntos no mesmo dispositivo. Perfeito para diversão local!
                            </p>
                        </CardContent>
                    </Card>
                    <Card
                        onClick={() => onSelect('room')}
                        className="bg-dark-card border-none shadow-xl text-center p-8 flex flex-col items-center rounded-2xl cursor-pointer transition-transform hover:scale-105"
                    >
                        <CardHeader className="p-0 flex flex-col items-center">
                            <div className="mb-6 bg-dark-background p-5 rounded-full inline-flex items-center justify-center">
                                <Wifi className="w-12 h-12 text-white" />
                            </div>
                             <CardTitle className="text-2xl font-bold font-headline text-dark-card-foreground mb-2">
                                Modo Sala
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <p className="text-gray-400">
                                Crie ou entre em uma sala para jogar com amigos de qualquer lugar.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
