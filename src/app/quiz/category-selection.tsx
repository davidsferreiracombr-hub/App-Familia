"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizCategory } from '@/types';
import * as LucideIcons from 'lucide-react';

interface CategorySelectionProps {
  categories: QuizCategory[];
  onSelectCategory: (category: QuizCategory) => void;
}

// Mapeamento de nomes de ícones para componentes
const iconComponents: { [key: string]: React.ElementType } = {
  Atom: LucideIcons.Atom,
  Scroll: LucideIcons.Scroll,
  Trophy: LucideIcons.Trophy,
  Popcorn: LucideIcons.Popcorn,
  Globe: LucideIcons.Globe,
  BrainCircuit: LucideIcons.BrainCircuit,
};


export function CategorySelection({ categories, onSelectCategory }: CategorySelectionProps) {

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Prepare-se para Jogar!</CardTitle>
        <CardDescription>
          Escolha uma categoria para testar seus conhecimentos. Cada categoria tem 5 perguntas com um temporizador. O objetivo é acertar o máximo que puder!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-semibold">Escolha uma categoria:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
            return (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category)}
                    className="flex flex-col items-center justify-center gap-2 p-4 border rounded-lg hover:bg-accent hover:shadow-md transition-all text-center"
                >
                    <Icon className="w-8 h-8 text-primary" />
                    <span className="font-medium">{category.title}</span>
                </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
