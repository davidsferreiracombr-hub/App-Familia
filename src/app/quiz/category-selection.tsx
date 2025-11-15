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
      <div className='p-6 bg-dark-card rounded-2xl mb-8 shadow-lg text-center'>
        <h1 className='text-3xl font-bold text-white'>QUIZZ</h1>
        <p className='text-gray-400 mt-2'>Desafie seus amigos e família!</p>
        <Button className='mt-4 bg-white text-black hover:bg-gray-200'>Começar Agora</Button>
      </div>

      <div className='flex justify-between items-center mb-4 px-2'>
        <h2 className="text-xl font-bold text-white">Explore Quizzes</h2>
        <button className='text-sm font-semibold text-gray-300 hover:underline'>Ver Todos</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((category) => {
          const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
          return (
              <button
                  key={category.id}
                  onClick={() => onSelectCategory(category)}
                  className="bg-dark-card p-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-2 text-center"
              >
                  <div className="w-16 h-16 rounded-full bg-dark-background flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="font-semibold text-sm text-gray-200">{category.title}</span>
              </button>
          );
        })}
      </div>
    </div>
  );
}
