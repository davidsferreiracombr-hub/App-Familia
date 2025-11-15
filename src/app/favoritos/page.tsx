"use client";

import { useState, useEffect, useMemo } from 'react';
import brincadeirasData from '@/data/brincadeiras.json';
import type { Brincadeira } from '@/types';
import { ActivityCard } from '@/components/activity-card';
import { ActivityModal } from '@/components/activity-modal';
import Link from 'next/link';
import { ArrowLeft, Heart } from 'lucide-react';
import { BackToTopButton } from '@/components/back-to-top-button';

const todasBrincadeiras: Brincadeira[] = brincadeirasData;

export default function FavoritosPage() {
  const [selectedActivity, setSelectedActivity] = useState<Brincadeira | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(() => {
    if (typeof window === 'undefined') return new Set();
    const saved = localStorage.getItem('favorite_brincadeiras');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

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
      <div className="min-h-screen bg-background text-foreground font-body">
        <div className="container mx-auto px-4 py-8">
          <header className="relative flex justify-center items-center mb-8">
            <Link href="/brincadeiras" className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-primary hover:underline">
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </Link>
            <div className="text-center">
              <h1 className="text-4xl font-bold font-headline text-primary">
                Minhas Brincadeiras Favoritas
              </h1>
            </div>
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
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                 <Heart className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground text-lg">Você ainda não favoritou nenhuma brincadeira.</p>
                <p className="text-sm text-muted-foreground mt-1">Clique no coração de uma atividade para salvá-la aqui!</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <ActivityModal 
        activity={selectedActivity} 
        onClose={handleCloseModal} 셔
        isFavorited={selectedActivity ? favoriteIds.has(selectedActivity.id) : false}
        toggleFavorite={toggleFavorite}
      />
      <BackToTopButton />
    </>
  );
}
