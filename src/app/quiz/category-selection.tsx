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
        <CardTitle className="text-3xl font-headline text-center">Prepare-se para Jogar!</CardTitle>
        <CardDescription className="text-center text-base pt-2">
          Escolha uma categoria e teste seus conhecimentos. Cada partida tem 30 perguntas com tempo. O objetivo é acertar o máximo que puder!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in-up">
          {categories.map((category, index) => {
            const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
            return (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category)}
                    className="flex flex-col items-center justify-center gap-2 p-4 border rounded-lg bg-background/70 hover:bg-accent/50 hover:shadow-md hover:scale-105 transition-all text-center h-28"
                    style={{ animationDelay: `${index * 50}ms` }}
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
