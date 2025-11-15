"use client";

import type { QuizCategory } from '@/types';
import * as LucideIcons from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CategorySelectionProps {
  categories: QuizCategory[];
  onSelectCategory: (category: QuizCategory) => void;
}

const iconComponents: { [key: string]: React.ElementType } = {
  Atom: LucideIcons.Atom,
  ScrollText: LucideIcons.ScrollText,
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
  Palette: LucideIcons.Palette,
  BookOpen: LucideIcons.BookOpen,
  Languages: LucideIcons.Languages,
};


export function CategorySelection({ categories, onSelectCategory }: CategorySelectionProps) {

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className='flex justify-between items-center mb-6 px-2'>
        <h2 className="text-2xl font-bold text-foreground">Top Quiz Categories</h2>
        <button className='text-sm font-semibold text-muted-foreground hover:underline'>Ver Todos</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((category) => {
          const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
          return (
              <button
                  key={category.id}
                  onClick={() => onSelectCategory(category)}
                  className="bg-card/80 p-4 rounded-2xl shadow-md hover:bg-card hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-3 text-center border"
              >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-background flex items-center justify-center">
                    <Icon className="w-8 h-8 md:w-10 md:h-10 text-foreground" />
                  </div>
                  <span className="font-semibold text-md text-foreground">{category.title}</span>
              </button>
          );
        })}
      </div>
    </div>
  );
}
