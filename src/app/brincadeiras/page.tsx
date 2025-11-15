"use client";

import { useState, useMemo } from 'react';
import brincadeirasData from '@/data/brincadeiras.json';
import type { Brincadeira } from '@/types';
import { ActivityCard } from '@/components/activity-card';
import { ActivityModal } from '@/components/activity-modal';
import { Input } from '@/components/ui/input';
import { Search, Heart, SlidersHorizontal, ArrowLeft, Gamepad2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BackToTopButton } from '@/components/back-to-top-button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { IntroCard } from '@/components/intro-card';
import { cn } from '@/lib/utils';
import { ThemeToggle, useTheme } from '@/components/theme-toggle';

const brincadeiras: Brincadeira[] = brincadeirasData;

export default function BrincadeirasPage() {
  const [view, setView] = useState<'intro' | 'list'>('intro');
  const [selectedActivity, setSelectedActivity] = useState<Brincadeira | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAge, setSelectedAge] = useState('All');
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    if (typeof window === 'undefined') return new Set();
    const saved = localStorage.getItem('favorite_brincadeiras');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const { theme, getThemeClass } = useTheme();

  const activities = useMemo(() => {
    return brincadeiras
      .filter(activity => {
        const matchesCategory = selectedCategory === 'All' || activity.category === selectedCategory;
        const matchesAge = selectedAge === 'All' || activity.ageRange === selectedAge;
        const matchesSearch = searchTerm === '' || 
                              activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              activity.materials.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesAge && matchesSearch;
      })
      .slice(0, 100);
  }, [searchTerm, selectedCategory, selectedAge]);

  const categories = useMemo(() => ['All', ...Array.from(new Set(brincadeiras.map(b => b.category)))], []);
  const ageRanges = useMemo(() => ['All', ...Array.from(new Set(brincadeiras.map(b => b.ageRange)))], []);


  const handleOpenModal = (brincadeira: Brincadeira) => {
    setSelectedActivity(brincadeira);
  };

  const handleCloseModal = () => {
    setSelectedActivity(null);
  };
  
  const toggleFavorite = (id: number) => {
    setFavorites(prev => {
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

  if (view === 'intro') {
    return (
        <div className={cn(
            "min-h-screen font-body flex flex-col items-center transition-colors duration-500",
            getThemeClass(),
            "bg-background text-foreground"
        )}>
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen">
                 <header className="relative flex justify-center items-center my-8 h-10 px-4 w-full">
                    <Link href="/home" passHref>
                        <Button variant="ghost" className="absolute left-4 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                            Voltar
                        </Button>
                    </Link>
                    <div className="absolute top-8 right-8">
                        <ThemeToggle />
                    </div>
                </header>
                <div className='flex-grow flex items-center justify-center w-full'>
                    <IntroCard
                        icon={Gamepad2}
                        title="Brincadeiras em Família"
                        description="Explore +100 atividades para todas as idades, da criatividade ao movimento, e fortaleça os laços familiares."
                        buttonText="Explorar Brincadeiras"
                        onButtonClick={() => setView('list')}
                    />
                </div>
            </div>
        </div>
    )
  }

  return (
    <>
      <div className={cn(
        "min-h-screen font-body transition-colors duration-500",
        getThemeClass(),
        "bg-background text-foreground"
      )}>
        <div className="container mx-auto px-4 py-8">
          <header className="relative flex justify-between items-center mb-8">
             <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-primary" onClick={() => setView('intro')}>
                <ArrowLeft className="w-5 h-5" />
                Voltar
            </Button>
            <div className="text-center absolute left-1/2 -translate-x-1/2">
              <h1 className="text-2xl font-bold font-headline text-foreground">
                Brincadeiras
              </h1>
            </div>
             <div className="flex items-center gap-4">
                <Link href="/favoritos" passHref>
                <Button variant="ghost" size="icon">
                    <Heart className="w-6 h-6 text-muted-foreground" />
                    <span className="sr-only">Favoritos</span>
                </Button>
                </Link>
                <ThemeToggle />
             </div>
          </header>

          <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen} className="mb-8">
            <CollapsibleTrigger asChild>
                <Button variant="outline" className='w-full'>
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filtros
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4 p-4 bg-card/50 border rounded-lg shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                    placeholder="Buscar por nome ou material..." 
                    className="pl-10 bg-background"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Filtrar por categoria" />
                    </SelectTrigger>
                    <SelectContent>
                    {categories.map(category => (
                        <SelectItem key={category} value={category}>{category === 'All' ? 'Todas as Categorias' : category}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <Select value={selectedAge} onValueChange={setSelectedAge}>
                    <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Filtrar por idade" />
                    </SelectTrigger>
                    <SelectContent>
                    {ageRanges.map(age => (
                        <SelectItem key={age} value={age}>{age === 'All' ? 'Todas as Idades' : age}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                </div>
            </CollapsibleContent>
          </Collapsible>


          <main>
            {activities.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 animate-fade-in-up">
                {activities.map((b, index) => (
                  <ActivityCard 
                    key={b.id} 
                    brincadeira={b} 
                    onOpen={handleOpenModal}
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">Nenhuma brincadeira encontrada com os filtros selecionados.</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <ActivityModal 
        activity={selectedActivity} 
        onClose={handleCloseModal} 
        isFavorited={selectedActivity ? favorites.has(selectedActivity.id) : false}
        toggleFavorite={toggleFavorite}
      />
      <BackToTopButton />
    </>
  );
}
