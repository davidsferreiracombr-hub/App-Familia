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
  ScrollText: LucideIcons.ScrollText, // Changed from Scroll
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
  Palette: LucideIcons.Palette, // for Art & Craft
  BookOpen: LucideIcons.BookOpen, // for Knowledge
  Languages: LucideIcons.Languages // for Language
};


export function CategorySelection({ categories, onSelectCategory }: CategorySelectionProps) {

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className='p-6 bg-gray-900 rounded-2xl mb-8 shadow-lg'>
        <h1 className='text-3xl font-bold text-white'>Play & Win</h1>
        <p className='text-gray-400'>Test your knowledge and challenge your family!</p>
      </div>

      <div className='flex justify-between items-center mb-4'>
        <h2 className="text-xl font-bold text-gray-800">Top Quiz Categories</h2>
        <button className='text-sm font-semibold text-primary hover:underline'>View All</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((category, index) => {
          // Use more generic icons to match the reference style
          const Icon = iconComponents[category.icon] || LucideIcons.HelpCircle;
          return (
              <button
                  key={category.id}
                  onClick={() => onSelectCategory(category)}
                  className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-2 text-center"
              >
                  <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-secondary" />
                  </div>
                  <span className="font-semibold text-sm text-gray-700">{category.title}</span>
              </button>
          );
        })}
      </div>
    </div>
  );
}
