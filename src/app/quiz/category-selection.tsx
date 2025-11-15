"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizCategory } from '@/types';
import * as LucideIcons from 'lucide-react';

interface CategorySelectionProps {
  categories: QuizCategory[];
  onSelectCategory: (category: QuizCategory) => void;
}

const iconComponents: { [key: string]: React.ElementType } = {
  Atom: LucideIcons.Atom,
  Scroll: LucideIcons.Scroll,
  Trophy: LucideIcons.Trophy,
  Popcorn: LucideIcons.Popcorn,
  Globe: LucideIcons.Globe,
  BrainCircuit: LucideIcons.BrainCircuit,
  Music: LucideIcons.Music,
  Clapperboard: LucideIcons.Clapperboard,
  Dog: LucideIcons.Dog,
  HeartPulse: LucideIcons.HeartPulse,
  Laptop: LucideIcons.Laptop,
  ChefHat: LucideIcons.ChefHat,
};


export function CategorySelection({ categories, onSelectCategory }: CategorySelectionProps) {

  return (
    <Card className="w-full bg-card/80 border-secondary shadow-lg">
      <CardHeader>
        <CardTitle>Prepare-se para Jogar!</CardTitle>
        <CardDescription>
          Escolha uma categoria para testar seus conhecimentos. Cada partida tem 30 perguntas com um temporizador baseado na dificuldade. O objetivo é acertar o máximo que puder!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-semibold text-center">Escolha uma categoria:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
            return (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category)}
                    className="flex flex-col items-center justify-center gap-2 p-4 border rounded-lg bg-background hover:bg-accent/50 hover:shadow-md transition-all text-center h-28"
                >
                    <Icon className="w-8 h-8 text-primary" />
                    <span className="font-medium text-sm">{category.title}</span>
                </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
