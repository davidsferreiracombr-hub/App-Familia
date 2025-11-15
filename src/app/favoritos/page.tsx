"use client";

import { useState, useMemo } from 'react';
import brincadeirasData from '@/data/brincadeiras.json';
import type { Brincadeira } from '@/types';
import { ActivityCard } from '@/components/activity-card';
import { ActivityModal } from '@/components/activity-modal';
import Link from 'next/link';
import { ArrowLeft, Heart } from 'lucide-react';
import { BackToTopButton } from '@/components/back-to-top-button';
import { Button } from '@/components/ui/button';
import { ThemeToggle, useTheme } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const todasBrincadeiras: Brincadeira[] = brincadeirasData;

export default function FavoritosPage() {
  const [selectedActivity, setSelectedActivity] = useState<Brincadeira | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(() => {
    if (typeof window === 'undefined') return new Set();
    const saved = localStorage.getItem('favorite_brincadeiras');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const { theme, getThemeClass } = useTheme();

  const favoriteActivities = useMemo(() => {
    return todasBrincadeiras.filter(b => favoriteIds.has(b.id));
  }, [favoriteIds]);

  const handleOpenModal = (brincadeira: Brincadeira) => {
    setSelectedActivity(brincadeira);
  };

  const handleCloseModal = () => {
    setSelectedActivity(null);
  };
  
  const toggleFavorite = (id: number) => {
    setFavoriteIds(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('favorite_brincadeiras', JSON.stringify(Array.from(newFavorites)));
      }
      return newFavorites;
    });
  };

  return (
    <>
      <div className={cn(
        "min-h-screen font-body transition-colors duration-500",
        getThemeClass(),
        "bg-background text-foreground"
      )}>
        <div className="container mx-auto px-4 py-8">
          <header className="relative flex justify-between items-center mb-8">
            <Link href="/brincadeiras" passHref>
                <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                </Button>
            </Link>
            <div className="text-center absolute left-1/2 -translate-x-1/2">
              <h1 className="text-4xl font-bold font-headline text-primary">
                Minhas Favoritas
              </h1>
            </div>
            <ThemeToggle />
          </header>

          <main>
            {favoriteActivities.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
                {favoriteActivities.map((b, index) => (
                  <ActivityCard 
                    key={b.id} 
                    brincadeira={b} 
                    onOpen={handleOpenModal} 
                    isFavorited={favoriteIds.has(b.id)}
                    toggleFavorite={toggleFavorite}
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 flex flex-col items-center">
                 <div className="bg-primary/10 p-6 rounded-full mb-6">
                    <Heart className="w-20 h-20 mx-auto text-primary/40" />
                 </div>
                <h2 className="text-2xl font-semibold font-headline text-foreground">Sua lista está vazia</h2>
                <p className="text-muted-foreground text-md max-w-xs mt-2">Clique no coração de uma atividade para salvá-la aqui!</p>
                <Link href="/brincadeiras" passHref className="mt-6">
                  <Button>Explorar Brincadeiras</Button>
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
      <ActivityModal 
        activity={selectedActivity} 
        onClose={handleCloseModal} 
        isFavorited={selectedActivity ? favoriteIds.has(selectedActivity.id) : false}
        toggleFavorite={toggleFavorite}
      />
      <BackToTopButton />
    </>
  );
}
